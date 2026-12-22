'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  host, port, nowIso, run, get, all, transaction, toUserTeamShape, dbPath, DEFAULT_WORKSPACE_ID
} = require('./db');
const auth = require('./auth');

const APP_ORIGIN = process.env.APP_ORIGIN || 'http://127.0.0.1:4173';
const MAX_BODY = 35 * 1024 * 1024;
const SERVER_STARTED_AT = new Date().toISOString();
const metrics = { requests: 0, apiRequests: 0, apiMs: 0, errors: 0 };
const UPLOADS_DIR = path.resolve(path.dirname(dbPath), 'uploads');
try { fs.mkdirSync(UPLOADS_DIR, { recursive: true }); } catch (e) { /* noop */ }

const GD_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GD_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GD_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || `http://127.0.0.1:${port}/api/oauth/google-drive/callback`;
const GD_DEFAULT_FOLDER = process.env.GOOGLE_DRIVE_FOLDER_ID || '';

const GL_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GL_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GL_REDIRECT_URI = process.env.GOOGLE_LOGIN_REDIRECT_URI || `http://127.0.0.1:${port}/api/oauth/google/callback`;
function glConfigured() { return Boolean(GL_CLIENT_ID && GL_CLIENT_SECRET); }
const glStates = new Map();
function gdConfigured() { return Boolean(GD_CLIENT_ID && GD_CLIENT_SECRET); }

const OPS_KEYS = ['clients', 'projects', 'tasks', 'events', 'leads', 'offers'];
const FINANCE_KEYS = ['invoices', 'expenses'];
const KEY_LABELS = {
  profile: 'profil studio', reminders: 'pengaturan pengingat', clients: 'klien', projects: 'proyek', tasks: 'tugas',
  events: 'agenda', leads: 'lead', offers: 'penawaran', invoices: 'invoice', expenses: 'pengeluaran'
};

function sendJson(res, status, body, extraHeaders) {
  const payload = JSON.stringify(body);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store'
  }, extraHeaders || {}));
  res.end(payload);
}

function sendText(res, status, text, extraHeaders) {
  res.writeHead(status, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, extraHeaders || {}));
  res.end(text);
}

function todayISO() { return new Date().toISOString().slice(0, 10); }
function addDaysISO(iso, days) {
  const d = new Date(`${iso}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + Number(days || 0));
  return d.toISOString().slice(0, 10);
}

function parseCookies(req) {
  const result = {};
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    try { result[key] = decodeURIComponent(value); } catch (err) { result[key] = value; }
  }
  return result;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) { resolve({}); return; }
      try { resolve(JSON.parse(raw)); }
      catch (err) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function corsHeaders(req) {
  const origin = req.headers.origin;
  if (!origin || origin !== APP_ORIGIN) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };
}

function clientIp(req) {
  return (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
}

function authenticate(req) {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const session = auth.findSessionByAccess(match[1].trim());
  if (!session) return null;
  const info = { session, user: auth.publicUser(session) };
  req._authInfo = info;
  return info;
}

function requireAuth(req, res) {
  const authInfo = authenticate(req);
  if (!authInfo) {
    sendJson(res, 401, { error: 'Login diperlukan.' });
    return null;
  }
  return authInfo;
}

function requireRole(authInfo, res, roles) {
  if (!roles.includes(authInfo.user.systemRole)) {
    sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' });
    return false;
  }
  return true;
}

function requirePermission(authInfo, res, permission) {
  if (!authInfo.user.permissions || !authInfo.user.permissions[permission]) {
    sendJson(res, 403, { error: 'Peran Anda tidak memiliki akses untuk aksi ini.' });
    return false;
  }
  return true;
}

function setRefreshCookie(res, refreshToken) {
  const cookie = [
    `gecreativ_refresh=${encodeURIComponent(refreshToken)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${30 * 24 * 60 * 60}`
  ];
  if (process.env.NODE_ENV === 'production') cookie.push('Secure');
  res.setHeader('Set-Cookie', cookie.join('; '));
}

function clearRefreshCookie(res) {
  res.setHeader('Set-Cookie', 'gecreativ_refresh=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
}

function getWorkspace(wsId) {
  return get('SELECT * FROM workspaces WHERE id = ?', wsId) || null;
}

function workspaceUsers(wsId, includeInactive = false) {
  return all(`SELECT * FROM users WHERE workspace_id = ?${includeInactive ? '' : ' AND active = 1'} ORDER BY name`, wsId);
}

function mapStateWithUsers(wsId, data) {
  const users = workspaceUsers(wsId);
  const next = JSON.parse(JSON.stringify(data || {}));
  next.team = users.map(toUserTeamShape);
  if (!next.reminders || typeof next.reminders !== 'object') next.reminders = { enabled: true, daysBefore: 3 };
  if (Array.isArray(next.projects)) next.projects.forEach(p => { if (p && !Array.isArray(p.attachments)) p.attachments = []; });
  if (!Array.isArray(next.deliverables)) next.deliverables = [];
  return next;
}

function getWorkspaceState(wsId) {
  const row = get('SELECT data, version, updated_at, updated_by FROM workspace_states WHERE workspace_id = ?', wsId);
  if (!row) return null;
  let data = {};
  try { data = JSON.parse(row.data); } catch (err) { data = {}; }
  return { version: row.version, data: mapStateWithUsers(wsId, data), updatedAt: row.updated_at, updatedBy: row.updated_by };
}

function saveWorkspaceState(wsId, data, version, userId) {
  const current = get('SELECT version FROM workspace_states WHERE workspace_id = ?', wsId);
  const currentVersion = current ? current.version : 0;
  if (version !== currentVersion) {
    return { conflict: true, currentVersion };
  }
  const now = nowIso();
  const nextVersion = currentVersion + 1;
  const clean = JSON.parse(JSON.stringify(data || {}));
  delete clean.team;
  clean.team = workspaceUsers(wsId).map(toUserTeamShape);
  const payload = JSON.stringify(clean);
  if (current) {
    run('UPDATE workspace_states SET data = ?, version = ?, updated_at = ?, updated_by = ? WHERE workspace_id = ?', payload, nextVersion, now, userId, wsId);
  } else {
    run('INSERT INTO workspace_states (workspace_id, data, version, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)', wsId, payload, nextVersion, now, userId);
  }
  return { conflict: false, version: nextVersion };
}

/* ---------- shared workspace data helpers ---------- */
function logAudit(wsId, user, action, entity, entityId, summary, req) {
  try {
    run(`INSERT INTO audit_logs (id, workspace_id, user_id, user_name, action, entity, entity_id, summary, ip, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      crypto.randomUUID(), wsId, user ? user.id : null, user ? user.name : 'Sistem', action, entity || '', entityId || '',
      String(summary || '').slice(0, 500), req ? clientIp(req) : '', nowIso());
  } catch (err) { console.error('audit log failed', err.message); }
}

function notifyUser(wsId, userId, opts) {
  try {
    const res = run(`INSERT OR IGNORE INTO notifications (id, workspace_id, user_id, kind, title, body, link, dedupe_key, created_at)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      crypto.randomUUID(), wsId, userId || null, opts.kind || 'info', String(opts.title || '').slice(0, 200),
      String(opts.body || '').slice(0, 600), opts.link || '', opts.dedupeKey, nowIso());
    return Number(res.changes || 0);
  } catch (err) { console.error('notification failed', err.message); return 0; }
}

function notifyWorkspace(wsId, opts) {
  return notifyUser(wsId, opts.userId || null, opts);
}

function logError(opts) {
  try {
    const id = crypto.randomUUID();
    const now = nowIso();
    const message = String(opts.message || 'Kesalahan tidak diketahui').slice(0, 500);
    const stack = String(opts.stack || '').slice(0, 4000);
    run(`INSERT INTO error_logs (id, workspace_id, user_id, source, method, path, status, message, stack, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      id, opts.workspaceId || null, opts.userId || null, opts.source || 'server', opts.method || '', String(opts.path || '').slice(0, 300),
      Number(opts.status) || 500, message, stack, now);
    if (opts.workspaceId) {
      const ceo = get("SELECT id FROM users WHERE workspace_id = ? AND system_role = 'ceo' AND active = 1 LIMIT 1", opts.workspaceId);
      if (ceo) {
        const hour = now.slice(0, 13);
        const hash = crypto.createHash('sha1').update(String(opts.path || '') + message).digest('hex').slice(0, 8);
        notifyUser(opts.workspaceId, ceo.id, {
          kind: 'error', title: opts.source === 'client' ? 'Kesalahan di aplikasi (browser)' : 'Kesalahan server',
          body: `${opts.path || ''} · ${message}`.trim(), link: '/#/monitor',
          dedupeKey: `error:${opts.workspaceId}:${hour}:${hash}`
        });
      }
    }
    return id;
  } catch (err) {
    console.error('error log failed', err.message);
    return null;
  }
}

function emptyWorkspaceData(name, studioName) {
  return {
    version: 2,
    profile: { name, role: 'CEO', studio: studioName || 'Studio Baru', avatarId: 'avatar-1', photo: '' },
    team: [], clients: [], projects: [], tasks: [], invoices: [], expenses: [], events: [], leads: [], offers: [],
    reminders: { enabled: true, daysBefore: 3 }
  };
}

function slugify(text) {
  const base = String(text || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'studio';
  let slug = base;
  let n = 1;
  while (get('SELECT id FROM workspaces WHERE slug = ?', slug)) {
    n += 1;
    slug = `${base}-${n}`;
  }
  return slug;
}

/* ---------- reminders ---------- */
function runRemindersForWorkspace(wsId) {
  const st = getWorkspaceState(wsId);
  if (!st || !st.data) return 0;
  const d = st.data;
  const settings = d.reminders || {};
  if (settings.enabled === false) return 0;
  const daysBefore = Math.max(0, Math.min(30, Number(settings.daysBefore) || 3));
  const today = todayISO();
  const soonLimit = addDaysISO(today, daysBefore);
  let inserted = 0;
  const clientName = id => {
    const c = (d.clients || []).find(x => x.id === id);
    return c ? c.name : 'Tanpa klien';
  };
  for (const inv of (d.invoices || [])) {
    if (!inv || inv.status === 'lunas' || inv.status === 'draft' || !inv.due) continue;
    if (inv.due < today) {
      inserted += notifyWorkspace(wsId, {
        kind: 'invoice', title: `Invoice ${inv.number} jatuh tempo`,
        body: `${clientName(inv.clientId)} · jatuh tempo ${inv.due} · segera tindak lanjuti pembayaran.`,
        link: '/#/keuangan', dedupeKey: `invoice-overdue:${wsId}:${inv.id}:${inv.due}`
      });
    } else if (inv.due <= soonLimit) {
      inserted += notifyWorkspace(wsId, {
        kind: 'invoice', title: `Invoice ${inv.number} akan jatuh tempo`,
        body: `${clientName(inv.clientId)} · jatuh tempo ${inv.due}.`,
        link: '/#/keuangan', dedupeKey: `invoice-soon:${wsId}:${inv.id}:${inv.due}:${daysBefore}`
      });
    }
  }
  for (const t of (d.tasks || [])) {
    if (!t || t.status === 'done' || !t.due) continue;
    if (t.due < today) {
      inserted += notifyWorkspace(wsId, {
        userId: t.assigneeId || null, kind: 'task', title: `Tugas lewat tenggat: ${t.title}`,
        body: `Tenggat ${t.due}. Buka papan tugas untuk memperbarui status.`,
        link: '/#/studio', dedupeKey: `task-overdue:${wsId}:${t.id}:${t.due}`
      });
    } else if (t.due === today) {
      inserted += notifyWorkspace(wsId, {
        userId: t.assigneeId || null, kind: 'task', title: `Tugas jatuh tempo hari ini: ${t.title}`,
        body: `Tenggat ${t.due}.`,
        link: '/#/studio', dedupeKey: `task-today:${wsId}:${t.id}:${t.due}`
      });
    }
  }
  return inserted;
}

function runAllReminders() {
  let total = 0;
  try {
    for (const w of all('SELECT id FROM workspaces')) total += runRemindersForWorkspace(w.id);
    if (total > 0) console.log(`Reminder dibuat: ${total}`);
  } catch (err) { console.error('reminders failed', err.message); }
  return total;
}

/* ---------- health checks ---------- */
function recordHealthCheck() {
  const started = Date.now();
  try {
    get('SELECT 1 AS ok');
    const ms = Date.now() - started;
    run('INSERT INTO health_checks (checked_at, ok, latency_ms, note) VALUES (?, 1, ?, ?)', nowIso(), ms, 'ok');
    run('DELETE FROM health_checks WHERE id NOT IN (SELECT id FROM health_checks ORDER BY id DESC LIMIT 300)');
  } catch (err) {
    try {
      run('INSERT INTO health_checks (checked_at, ok, latency_ms, note) VALUES (?, 0, ?, ?)', nowIso(), Date.now() - started, String(err.message || 'db error').slice(0, 200));
    } catch (e) { /* noop */ }
    logError({ source: 'server', path: 'health-check', status: 503, message: err.message, stack: err.stack });
  }
}

/* ---------- static ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function serveStatic(req, res, pathname) {
  const root = path.resolve(__dirname, '..', 'gecreativ-os');
  const rel = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(root, '.' + rel);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    sendText(res, 403, 'Forbidden');
    return true;
  }
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) return false;
  const ext = path.extname(filePath).toLowerCase();
  const content = fs.readFileSync(filePath);
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': content.length,
    'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=60'
  });
  res.end(content);
  return true;
}

/* ---------- CEO bootstrap ---------- */
function seedCeo() {
  const email = (process.env.CEO_EMAIL || '').trim().toLowerCase();
  const password = process.env.CEO_PASSWORD || '';
  const name = process.env.CEO_NAME || 'CEO';
  if (!email || !password) return;
  const existing = get('SELECT id FROM users WHERE email = ?', email);
  if (existing) return;
  const id = 'u_ceo';
  const now = nowIso();
  run(`
    INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at, workspace_id)
    VALUES (?, ?, ?, ?, 'ceo', 'CEO', ?, 'avatar-1', '', '#111110', '#ffffff', 1, 1, ?, ?, ?)
  `, id, email, auth.hashPassword(password), name, name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), now, now, DEFAULT_WORKSPACE_ID);
}
seedCeo();

function forceWeakPasswordChange() {
  const candidates = new Set([process.env.DEFAULT_MEMBER_PASSWORD || '123456', process.env.CEO_PASSWORD || '', '123456']);
  const users = all('SELECT * FROM users');
  for (const u of users) {
    for (const pw of candidates) {
      if (pw && auth.verifyPassword(pw, u.password_hash)) {
        run('UPDATE users SET must_change_password = 1, updated_at = ? WHERE id = ?', nowIso(), u.id);
        break;
      }
    }
  }
}
forceWeakPasswordChange();

/* ---------- Google Drive helpers ---------- */
const gdTokenCache = new Map();

function gdGetIntegration(wsId) {
  return get('SELECT * FROM workspace_integrations WHERE workspace_id = ? AND provider = ?', wsId, 'google-drive');
}

function gdReadConfig(wsId) {
  const row = gdGetIntegration(wsId);
  if (!row) return { status: 'disconnected', config: {} };
  let config = {};
  try { config = JSON.parse(row.config || '{}'); } catch (err) { config = {}; }
  return { status: row.status, config };
}

function gdWriteConfig(wsId, config, status, userId) {
  const now = nowIso();
  const payload = JSON.stringify(config || {});
  const existing = gdGetIntegration(wsId);
  if (existing) {
    run('UPDATE workspace_integrations SET config = ?, status = ?, updated_at = ?, updated_by = ? WHERE workspace_id = ? AND provider = ?',
      payload, status, now, userId || null, wsId, 'google-drive');
  } else {
    run('INSERT INTO workspace_integrations (workspace_id, provider, config, status, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?)',
      wsId, 'google-drive', payload, status, now, userId || null);
  }
}

async function gdExchangeCode(code) {
  const body = new URLSearchParams({
    code, client_id: GD_CLIENT_ID, client_secret: GD_CLIENT_SECRET,
    redirect_uri: GD_REDIRECT_URI, grant_type: 'authorization_code'
  });
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error_description || json.error || 'Token exchange failed');
  return json;
}

async function glExchangeCode(code) {
  const body = new URLSearchParams({
    code, client_id: GL_CLIENT_ID, client_secret: GL_CLIENT_SECRET,
    redirect_uri: GL_REDIRECT_URI, grant_type: 'authorization_code'
  });
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error_description || json.error || 'Token exchange failed');
  return json;
}

async function gdRefreshAccessToken(wsId, refreshToken) {
  const cached = gdTokenCache.get(wsId);
  if (cached && cached.accessToken && cached.expiresAt > Date.now() + 60000) return cached.accessToken;
  const body = new URLSearchParams({
    refresh_token: refreshToken, client_id: GD_CLIENT_ID, client_secret: GD_CLIENT_SECRET, grant_type: 'refresh_token'
  });
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error_description || json.error || 'Token refresh failed');
  gdTokenCache.set(wsId, { accessToken: json.access_token, expiresAt: Date.now() + (json.expires_in || 3600) * 1000 });
  return json.access_token;
}

async function gdUploadFile(accessToken, filename, mimeType, buffer, folderId) {
  const boundary = 'gecreativ_' + crypto.randomBytes(8).toString('hex');
  const metadata = { name: filename };
  if (folderId) metadata.parents = [folderId];
  const metaPart = Buffer.from(JSON.stringify(metadata));
  const head = Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`);
  const mid = Buffer.from(`\r\n--${boundary}\r\nContent-Type: ${mimeType || 'application/octet-stream'}\r\n\r\n`);
  const tail = Buffer.from(`\r\n--${boundary}--`);
  const body = Buffer.concat([head, metaPart, mid, buffer, tail]);
  const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
      'Content-Length': String(body.length)
    },
    body
  });
  const json = await res.json();
  if (!res.ok) throw new Error((json.error && json.error.message) || 'Upload failed');
  return json;
}

async function gdMakePublic(accessToken, fileId) {
  try {
    await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/permissions`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'reader', type: 'anyone' })
    });
  } catch (err) { /* noop */ }
}

function userWithWorkspace(user, session) {
  const ws = getWorkspace(user.workspace_id);
  return auth.publicUser({
    ...session, ...user, uid: user.id,
    workspace_name: ws ? ws.name : '', workspace_slug: ws ? ws.slug : ''
  });
}

function csvEscape(value) {
  const s = String(value == null ? '' : value);
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/* ---------- HTTP server ---------- */
const server = http.createServer(async (req, res) => {
  const cors = corsHeaders(req);
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    res.end();
    return;
  }
  const reqStarted = Date.now();
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  if (pathname.startsWith('/uploads/') && req.method === 'GET') {
    const name = path.basename(pathname);
    const filePath = path.join(UPLOADS_DIR, name);
    if (filePath.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const content = fs.readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': (MIME && MIME[ext]) || 'application/octet-stream', 'Content-Length': content.length, 'Cache-Control': 'public, max-age=31536000' });
      res.end(content);
      return;
    }
    sendText(res, 404, 'Not found');
    return;
  }
  res.on('finish', () => {
    metrics.requests += 1;
    if (pathname.startsWith('/api/')) {
      metrics.apiRequests += 1;
      metrics.apiMs += Date.now() - reqStarted;
    }
    if (res.statusCode >= 500) metrics.errors += 1;
  });

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      const started = Date.now();
      let dbOk = true;
      try { get('SELECT 1 AS ok'); } catch (err) { dbOk = false; }
      sendJson(res, dbOk ? 200 : 503, {
        ok: dbOk, time: nowIso(), db: dbOk ? 'ok' : 'error',
        latencyMs: Date.now() - started, uptimeSeconds: Math.floor(process.uptime()),
        version: require('../package.json').version
      }, cors);
      return;
    }

    if (pathname === '/api/status' && req.method === 'GET') {
      sendJson(res, 200, { ok: true, time: nowIso(), uptimeSeconds: Math.floor(process.uptime()) }, cors);
      return;
    }

    /* ---------- auth ---------- */
    if (pathname === '/api/auth/register' && req.method === 'POST') {
      const body = await readBody(req);
      const studioName = String(body.studioName || '').trim();
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!studioName || !name || !email) {
        sendJson(res, 400, { error: 'Nama studio, nama lengkap, dan email wajib diisi.' }, cors);
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        sendJson(res, 400, { error: 'Format email tidak valid.' }, cors);
        return;
      }
      if (password.length < 6) {
        sendJson(res, 400, { error: 'Kata sandi minimal 6 karakter.' }, cors);
        return;
      }
      if (get('SELECT id FROM users WHERE email = ?', email)) {
        sendJson(res, 400, { error: 'Email sudah dipakai. Silakan masuk.' }, cors);
        return;
      }
      const now = nowIso();
      const wsId = 'ws_' + crypto.randomBytes(8).toString('hex');
      const userId = crypto.randomUUID();
      const initials = name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
      try {
        transaction(() => {
          run('INSERT INTO workspaces (id, name, slug, created_at) VALUES (?, ?, ?, ?)', wsId, studioName, slugify(studioName), now);
          run(`INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at, workspace_id)
               VALUES (?, ?, ?, ?, 'ceo', 'CEO', ?, 'avatar-1', '', '#111110', '#ffffff', 1, 0, ?, ?, ?)`,
            userId, email, auth.hashPassword(password), name, initials, now, now, wsId);
          run('INSERT INTO workspace_states (workspace_id, data, version, updated_at, updated_by) VALUES (?, ?, 1, ?, ?)',
            wsId, JSON.stringify(emptyWorkspaceData(name, studioName)), now, userId);
          run(`INSERT INTO audit_logs (id, workspace_id, user_id, user_name, action, entity, entity_id, summary, ip, created_at)
               VALUES (?, ?, ?, ?, 'workspace.create', 'workspace', ?, ?, ?, ?)`,
            crypto.randomUUID(), wsId, userId, name, wsId, `Membuat ruang kerja ${studioName}`, clientIp(req), now);
        });
      } catch (err) {
        sendJson(res, 400, { error: 'Gagal membuat ruang kerja. Coba lagi.' }, cors);
        return;
      }
      const user = get('SELECT * FROM users WHERE id = ?', userId);
      const session = auth.createSession(user.id, req.headers['user-agent'], clientIp(req));
      setRefreshCookie(res, session.refreshToken);
      sendJson(res, 201, { accessToken: session.accessToken, user: userWithWorkspace(user, session) }, cors);
      return;
    }

    if (pathname === '/api/auth/login' && req.method === 'POST') {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const user = get('SELECT * FROM users WHERE email = ? AND active = 1', email);
      if (!user || !auth.verifyPassword(password, user.password_hash)) {
        sendJson(res, 401, { error: 'Email atau kata sandi salah.' }, cors);
        return;
      }
      const session = auth.createSession(user.id, req.headers['user-agent'], clientIp(req));
      setRefreshCookie(res, session.refreshToken);
      const payloadUser = userWithWorkspace(user, session);
      logAudit(user.workspace_id, payloadUser, 'auth.login', 'user', user.id, 'Masuk ke aplikasi', req);
      sendJson(res, 200, { accessToken: session.accessToken, user: payloadUser }, cors);
      return;
    }

    if (pathname === '/api/auth/refresh' && req.method === 'POST') {
      const cookies = parseCookies(req);
      const refreshToken = cookies.gecreativ_refresh;
      const session = auth.findSessionByRefresh(refreshToken);
      if (!session) {
        sendJson(res, 401, { error: 'Sesi tidak valid. Silakan login kembali.' }, cors);
        return;
      }
      auth.revokeSession(session.id);
      const next = auth.createSession(session.uid, req.headers['user-agent'], clientIp(req));
      const user = get('SELECT * FROM users WHERE id = ?', session.uid);
      setRefreshCookie(res, next.refreshToken);
      sendJson(res, 200, { accessToken: next.accessToken, user: userWithWorkspace(user, next) }, cors);
      return;
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      const cookies = parseCookies(req);
      const refreshToken = cookies.gecreativ_refresh;
      const session = auth.findSessionByRefresh(refreshToken);
      if (session) {
        auth.revokeSession(session.id);
        const user = get('SELECT * FROM users WHERE id = ?', session.uid);
        if (user) logAudit(user.workspace_id, { id: user.id, name: user.name }, 'auth.logout', 'user', user.id, 'Keluar dari aplikasi', req);
      }
      clearRefreshCookie(res);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/auth/google' && req.method === 'GET') {
      if (!glConfigured()) {
        sendJson(res, 400, { error: 'Login Google belum diaktifkan di aplikasi ini. Hubungi pengelola aplikasi.' }, cors);
        return;
      }
      const state = crypto.randomBytes(16).toString('hex');
      glStates.set(state, Date.now() + 10 * 60 * 1000);
      const params = new URLSearchParams({
        client_id: GL_CLIENT_ID, redirect_uri: GL_REDIRECT_URI, response_type: 'code',
        scope: 'openid email profile', access_type: 'online', state
      });
      sendJson(res, 200, { url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}` }, cors);
      return;
    }

    if (pathname === '/api/oauth/google/callback' && req.method === 'GET') {
      const cbUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const code = cbUrl.searchParams.get('code');
      const state = cbUrl.searchParams.get('state');
      const expiry = state ? glStates.get(state) : null;
      if (!code || !state || !expiry || expiry < Date.now()) {
        res.writeHead(302, { Location: '/?google=error' });
        res.end();
        return;
      }
      glStates.delete(state);
      try {
        const tokens = await glExchangeCode(code);
        const r = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: { Authorization: `Bearer ${tokens.access_token}` } });
        const profile = await r.json();
        const email = String(profile.email || '').trim().toLowerCase();
        if (!email) throw new Error('Email tidak ditemukan dari Google.');
        const user = get('SELECT * FROM users WHERE email = ? AND active = 1', email);
        if (!user) {
          res.writeHead(302, { Location: '/?google=unknown' });
          res.end();
          return;
        }
        const session = auth.createSession(user.id, req.headers['user-agent'], clientIp(req));
        setRefreshCookie(res, session.refreshToken);
        res.writeHead(302, { Location: '/?google=ok' });
        res.end();
      } catch (err) {
        console.error(err);
        res.writeHead(302, { Location: '/?google=error' });
        res.end();
      }
      return;
    }

    if (pathname === '/api/auth/me' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      sendJson(res, 200, { user: authInfo.user }, cors);
      return;
    }

    if (pathname === '/api/auth/sessions' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const sessions = all('SELECT id, user_agent, ip, created_at, refresh_expires_at FROM sessions WHERE user_id = ? AND revoked_at IS NULL ORDER BY created_at DESC', authInfo.user.id);
      const now = new Date();
      const active = sessions.filter(s => new Date(s.refresh_expires_at) > now);
      sendJson(res, 200, { sessions: active.map(s => ({
        id: s.id, userAgent: s.user_agent, ip: s.ip, createdAt: s.created_at, current: s.id === authInfo.session.id
      })) }, cors);
      return;
    }

    if (pathname === '/api/auth/logout-others' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      auth.revokeOtherSessions(authInfo.user.id, authInfo.session.id);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/uploads' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      let body;
      try { body = await readBody(req); }
      catch (err) { sendJson(res, 400, { error: 'Data unggahan tidak valid.' }, cors); return; }
      const rawName = String(body.filename || 'file');
      const ext = path.extname(rawName).toLowerCase().replace(/[^.a-z0-9]/g, '');
      const data = body.data;
      if (typeof data !== 'string' || !data) { sendJson(res, 400, { error: 'File wajib diisi.' }, cors); return; }
      let buffer;
      try { buffer = Buffer.from(data, 'base64'); }
      catch (err) { sendJson(res, 400, { error: 'File tidak valid.' }, cors); return; }
      if (!buffer.length) { sendJson(res, 400, { error: 'File kosong.' }, cors); return; }
      if (buffer.length > 25 * 1024 * 1024) { sendJson(res, 413, { error: 'File maksimal 25 MB.' }, cors); return; }
      const storedName = crypto.randomUUID() + (ext || '');
      try { fs.writeFileSync(path.join(UPLOADS_DIR, storedName), buffer); }
      catch (err) { sendJson(res, 500, { error: 'Gagal menyimpan file.' }, cors); return; }
      sendJson(res, 200, { url: '/uploads/' + storedName, name: path.basename(rawName), size: buffer.length }, cors);
      return;
    }

    if (pathname === '/api/auth/change-password' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const body = await readBody(req);
      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      if (newPassword.length < 6) {
        sendJson(res, 400, { error: 'Kata sandi baru minimal 6 karakter.' }, cors);
        return;
      }
      const user = get('SELECT * FROM users WHERE id = ?', authInfo.user.id);
      if (!auth.verifyPassword(currentPassword, user.password_hash)) {
        sendJson(res, 400, { error: 'Kata sandi saat ini salah.' }, cors);
        return;
      }
      run('UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = ? WHERE id = ?', auth.hashPassword(newPassword), nowIso(), user.id);
      auth.revokeAllUserSessions(user.id);
      const session = auth.createSession(user.id, req.headers['user-agent'], clientIp(req));
      setRefreshCookie(res, session.refreshToken);
      logAudit(user.workspace_id, authInfo.user, 'auth.password', 'user', user.id, 'Mengubah kata sandi', req);
      sendJson(res, 200, { accessToken: session.accessToken, user: userWithWorkspace(get('SELECT * FROM users WHERE id = ?', user.id), session) }, cors);
      return;
    }

    /* ---------- state ---------- */
    if (pathname === '/api/state' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const state = getWorkspaceState(authInfo.user.workspaceId);
      sendJson(res, 200, {
        version: state ? state.version : 0,
        data: state ? state.data : null,
        workspace: { id: authInfo.user.workspaceId, name: authInfo.user.workspaceName, slug: authInfo.user.workspaceSlug }
      }, cors);
      return;
    }

    if (pathname === '/api/state' && req.method === 'PUT') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const body = await readBody(req);
      if (!body || typeof body.data !== 'object' || body.data === null) {
        sendJson(res, 400, { error: 'Data state tidak valid.' }, cors);
        return;
      }
      const isCeo = authInfo.user.systemRole === 'ceo';
      if (body.reset === true && !isCeo) {
        sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors);
        return;
      }
      const current = getWorkspaceState(wsId);
      let changedKeys = [];
      if (current && current.data) {
        const prev = JSON.parse(JSON.stringify(current.data));
        const next = JSON.parse(JSON.stringify(body.data));
        delete prev.team; delete next.team;
        const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);
        for (const key of keys) {
          if (JSON.stringify(prev[key]) === JSON.stringify(next[key])) continue;
          changedKeys.push(key);
          if (FINANCE_KEYS.includes(key) && !authInfo.user.permissions.manageFinance) {
            sendJson(res, 403, { error: 'Peran Anda tidak dapat mengubah data keuangan.' }, cors);
            return;
          }
          if (OPS_KEYS.includes(key) && !authInfo.user.permissions.manageOperations) {
            sendJson(res, 403, { error: 'Peran Anda tidak dapat mengubah data operasional.' }, cors);
            return;
          }
          if (key === 'reminders' && !authInfo.user.permissions.manageReminders) {
            sendJson(res, 403, { error: 'Peran Anda tidak dapat mengubah pengaturan pengingat.' }, cors);
            return;
          }
          if (key === 'profile' && !isCeo) {
            sendJson(res, 403, { error: 'Hanya CEO yang dapat mengubah profil studio.' }, cors);
            return;
          }
        }
        if (!isCeo && changedKeys.length) {
          const d = body.data;
          const p = (d && d.profile) || {};
          const isEmptyReset = p.studio && (p.name === 'Raka Pratama' || p.name === 'Razak Algadrie' || p.name === '') &&
            ['team','clients','projects','tasks','invoices','expenses','events','leads','offers'].every(k => Array.isArray(d[k]) && d[k].length === 0);
          const isSeedReset = Array.isArray(d.clients) && d.clients.some(c => c && c.id === 'c1' && c.name === 'Kopi Senja') &&
            d.clients.length === 7 && d.projects.length === 7 && d.tasks.length === 28 && d.invoices.length === 11 && d.team.length === 5;
          if (isEmptyReset || isSeedReset) {
            sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors);
            return;
          }
        }
      }
      const result = saveWorkspaceState(wsId, body.data, Number(body.version) || 0, authInfo.user.id);
      if (result.conflict) {
        const latest = getWorkspaceState(wsId);
        sendJson(res, 409, {
          error: 'Data di server sudah berubah. Memuat versi terbaru.',
          version: latest.version, data: latest.data
        }, cors);
        return;
      }
      if (changedKeys.length) {
        const labels = changedKeys.map(k => KEY_LABELS[k] || k).join(', ');
        logAudit(wsId, authInfo.user, 'state.update', 'workspace', wsId, `Memperbarui ${labels}`, req);
      }
      const state = getWorkspaceState(wsId);
      sendJson(res, 200, { version: state.version, data: state.data }, cors);
      return;
    }

    if (pathname === '/api/migrate' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'resetData')) return;
      const wsId = authInfo.user.workspaceId;
      const body = await readBody(req);
      const data = body && body.data ? body.data : body;
      if (!data || typeof data !== 'object') {
        sendJson(res, 400, { error: 'File cadangan tidak valid.' }, cors);
        return;
      }
      const now = nowIso();
      const defaultPassword = process.env.DEFAULT_MEMBER_PASSWORD || '123456';
      const team = Array.isArray(data.team) ? data.team : [];
      transaction(() => {
        for (const member of team) {
          if (!member || !member.id) continue;
          const id = String(member.id);
          const existing = get('SELECT * FROM users WHERE id = ?', id);
          if (existing && existing.workspace_id !== wsId) continue;
          const name = String(member.name || 'Anggota tim').trim() || 'Anggota tim';
          const position = String(member.role || '').trim();
          let email = String(member.email || '').trim().toLowerCase() || `${id}@gecreativ.local`;
          const emailOwner = get('SELECT id FROM users WHERE email = ?', email);
          if (emailOwner && emailOwner.id !== id) email = `${id}.${wsId.slice(-6)}@gecreativ.local`;
          const initials = String(member.initials || name.split(' ').map(x => x[0]).join('').slice(0, 2)).toUpperCase();
          const avatarId = String(member.avatarId || 'avatar-1');
          const photo = String(member.photo || '');
          const bg = String(member.bg || '#2c2b27');
          const fg = String(member.fg || '#c8f169');
          if (existing) {
            run('UPDATE users SET name = ?, position = ?, email = ?, initials = ?, avatar_id = ?, photo = ?, bg = ?, fg = ?, updated_at = ? WHERE id = ? AND workspace_id = ?',
              name, position, email, initials, avatarId, photo, bg, fg, now, id, wsId);
          } else {
            const role = auth.ROLES.includes(String(member.systemRole)) && member.systemRole !== 'ceo' ? String(member.systemRole) : 'employee';
            run(`INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at, workspace_id)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?)`,
              id, email, auth.hashPassword(defaultPassword), name, role, position, initials, avatarId, photo, bg, fg, now, now, wsId);
          }
        }
        const clean = JSON.parse(JSON.stringify(data));
        delete clean.team;
        clean.team = workspaceUsers(wsId).map(toUserTeamShape);
        const existingState = get('SELECT version FROM workspace_states WHERE workspace_id = ?', wsId);
        if (existingState) {
          run('UPDATE workspace_states SET data = ?, version = version + 1, updated_at = ?, updated_by = ? WHERE workspace_id = ?',
            JSON.stringify(clean), now, authInfo.user.id, wsId);
        } else {
          run('INSERT INTO workspace_states (workspace_id, data, version, updated_at, updated_by) VALUES (?, ?, 1, ?, ?)',
            wsId, JSON.stringify(clean), now, authInfo.user.id);
        }
      });
      const latest = getWorkspaceState(wsId);
      logAudit(wsId, authInfo.user, 'data.import', 'workspace', wsId, 'Mengimpor data dari file cadangan', req);
      sendJson(res, 200, { ok: true, version: latest ? latest.version : 1, data: latest ? latest.data : null }, cors);
      return;
    }

    /* ---------- users ---------- */
    if (pathname === '/api/users' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const users = all('SELECT id, email, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at FROM users WHERE workspace_id = ? ORDER BY name', authInfo.user.workspaceId);
      sendJson(res, 200, { users: users.map(u => ({
        id: u.id, email: u.email, name: u.name, systemRole: u.system_role, position: u.position,
        initials: u.initials, avatarId: u.avatar_id, photo: u.photo, bg: u.bg, fg: u.fg,
        active: Boolean(u.active), mustChangePassword: Boolean(u.must_change_password), createdAt: u.created_at, updatedAt: u.updated_at
      })) }, cors);
      return;
    }

    if (pathname === '/api/users' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'manageUsers')) return;
      const wsId = authInfo.user.workspaceId;
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const position = String(body.position || body.role || '').trim();
      const systemRole = auth.ROLES.includes(String(body.systemRole)) ? String(body.systemRole) : 'employee';
      const password = String(body.password || process.env.DEFAULT_MEMBER_PASSWORD || '123456');
      if (!email || !name) { sendJson(res, 400, { error: 'Nama dan email wajib diisi.' }, cors); return; }
      if (password.length < 6) { sendJson(res, 400, { error: 'Kata sandi minimal 6 karakter.' }, cors); return; }
      if (get('SELECT id FROM users WHERE email = ?', email)) { sendJson(res, 400, { error: 'Email sudah dipakai.' }, cors); return; }
      const id = body.id ? String(body.id) : crypto.randomUUID();
      const now = nowIso();
      const colorIndex = all('SELECT id FROM users WHERE workspace_id = ?', wsId).length;
      const colors = ['#2c2b27', '#fde7d8', '#e7f0ff', '#e8f5e9'];
      const bg = colors[colorIndex % colors.length];
      run(`INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at, workspace_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', ?, '#ffffff', 1, 1, ?, ?, ?)`,
        id, email, auth.hashPassword(password), name, systemRole, position, name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(),
        body.avatarId || 'avatar-1', bg, now, now, wsId);
      const created = get('SELECT * FROM users WHERE id = ?', id);
      logAudit(wsId, authInfo.user, 'user.create', 'user', id, `Menambah anggota ${name} (${systemRole})`, req);
      sendJson(res, 201, { user: auth.publicUser({ ...created, uid: created.id, workspace_name: authInfo.user.workspaceName }) }, cors);
      return;
    }

    const userMatch = pathname.match(/^\/api\/users\/([^/]+)$/);
    if (userMatch && req.method === 'PATCH') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const targetId = decodeURIComponent(userMatch[1]);
      const target = get('SELECT * FROM users WHERE id = ? AND workspace_id = ?', targetId, wsId);
      if (!target) { sendJson(res, 404, { error: 'Pengguna tidak ditemukan.' }, cors); return; }
      const isSelf = authInfo.user.id === targetId;
      const isCeo = authInfo.user.systemRole === 'ceo';
      if (!isSelf && !isCeo) { sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors); return; }
      const body = await readBody(req);
      const name = body.name !== undefined ? String(body.name).trim() : target.name;
      const position = body.position !== undefined ? String(body.position).trim() : target.position;
      const email = body.email !== undefined ? String(body.email).trim().toLowerCase() : target.email;
      let systemRole = target.system_role;
      if (isCeo && body.systemRole !== undefined) {
        const nextRole = String(body.systemRole);
        if (!auth.ROLES.includes(nextRole)) { sendJson(res, 400, { error: 'Peran tidak dikenal.' }, cors); return; }
        if (isSelf && nextRole !== 'ceo') { sendJson(res, 400, { error: 'CEO tidak dapat menurunkan perannya sendiri.' }, cors); return; }
        systemRole = nextRole;
      }
      let active = target.active;
      if (isCeo && body.active !== undefined) {
        if (isSelf && !body.active) { sendJson(res, 400, { error: 'CEO tidak dapat menonaktifkan akunnya sendiri.' }, cors); return; }
        active = body.active ? 1 : 0;
      }
      const avatarId = body.avatarId !== undefined ? String(body.avatarId) : target.avatar_id;
      const photo = body.photo !== undefined ? String(body.photo) : target.photo;
      if (!name || !email) { sendJson(res, 400, { error: 'Nama dan email wajib diisi.' }, cors); return; }
      if (email !== target.email && get('SELECT id FROM users WHERE email = ? AND id != ?', email, targetId)) {
        sendJson(res, 400, { error: 'Email sudah dipakai.' }, cors); return;
      }
      const now = nowIso();
      run(`UPDATE users SET name = ?, position = ?, email = ?, system_role = ?, active = ?, avatar_id = ?, photo = ?, updated_at = ? WHERE id = ? AND workspace_id = ?`,
        name, position, email, systemRole, active, avatarId, photo, now, targetId, wsId);
      if (body.password && String(body.password).length >= 6) {
        run('UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = ? WHERE id = ?', auth.hashPassword(String(body.password)), now, targetId);
      }
      const changes = [];
      if (name !== target.name) changes.push('nama');
      if (position !== target.position) changes.push('jabatan');
      if (email !== target.email) changes.push('email');
      if (systemRole !== target.system_role) changes.push(`peran → ${systemRole}`);
      if (Boolean(active) !== Boolean(target.active)) changes.push(active ? 'diaktifkan' : 'dinonaktifkan');
      if (body.password && String(body.password).length >= 6) changes.push('kata sandi');
      logAudit(wsId, authInfo.user, isSelf ? 'user.update_self' : 'user.update', 'user', targetId,
        `Mengubah ${target.name}${changes.length ? ': ' + changes.join(', ') : ''}`, req);
      const updated = get('SELECT * FROM users WHERE id = ?', targetId);
      sendJson(res, 200, { user: auth.publicUser({ ...updated, uid: updated.id, workspace_name: authInfo.user.workspaceName }) }, cors);
      return;
    }

    if (userMatch && req.method === 'DELETE') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'manageUsers')) return;
      const wsId = authInfo.user.workspaceId;
      const targetId = decodeURIComponent(userMatch[1]);
      if (targetId === authInfo.user.id) { sendJson(res, 400, { error: 'Anda tidak bisa menghapus akun sendiri.' }, cors); return; }
      const target = get('SELECT id, name FROM users WHERE id = ? AND workspace_id = ?', targetId, wsId);
      if (!target) { sendJson(res, 404, { error: 'Pengguna tidak ditemukan.' }, cors); return; }
      transaction(() => {
        auth.revokeAllUserSessions(targetId);
        const row = get('SELECT data FROM workspace_states WHERE workspace_id = ?', wsId);
        if (row) {
          let data = {};
          try { data = JSON.parse(row.data); } catch (err) { data = {}; }
          if (data && typeof data === 'object') {
            if (Array.isArray(data.tasks)) data.tasks.forEach(t => { if (t && t.assigneeId === targetId) t.assigneeId = ''; });
            if (Array.isArray(data.projects)) data.projects.forEach(p => { if (p && Array.isArray(p.team)) p.team = p.team.filter(x => x !== targetId); });
            if (Array.isArray(data.leads)) data.leads.forEach(l => { if (l && l.ownerId === targetId) l.ownerId = ''; });
            data.team = workspaceUsers(wsId).filter(u => u.id !== targetId).map(toUserTeamShape);
            run('UPDATE workspace_states SET data = ?, version = version + 1, updated_at = ?, updated_by = ? WHERE workspace_id = ?',
              JSON.stringify(data), nowIso(), authInfo.user.id, wsId);
          }
        }
        run('DELETE FROM users WHERE id = ? AND workspace_id = ?', targetId, wsId);
        logAudit(wsId, authInfo.user, 'user.delete', 'user', targetId, `Menghapus anggota ${target.name}`, req);
      });
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    /* ---------- reset data (CEO only) ---------- */
    if (pathname === '/api/reset' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'resetData')) return;
      const wsId = authInfo.user.workspaceId;
      const body = await readBody(req);
      const data = body && typeof body === 'object' && body.data ? body.data : body;
      if (!data || typeof data !== 'object' || Array.isArray(data)) { sendJson(res, 400, { error: 'Data tidak valid.' }, cors); return; }
      const now = nowIso();
      const clean = JSON.parse(JSON.stringify(data));
      clean.team = workspaceUsers(wsId).map(toUserTeamShape);
      transaction(() => {
        const existing = get('SELECT workspace_id FROM workspace_states WHERE workspace_id = ?', wsId);
        if (existing) {
          run('UPDATE workspace_states SET data = ?, version = 1, updated_at = ?, updated_by = ? WHERE workspace_id = ?',
            JSON.stringify(clean), now, authInfo.user.id, wsId);
        } else {
          run('INSERT INTO workspace_states (workspace_id, data, version, updated_at, updated_by) VALUES (?, ?, 1, ?, ?)',
            wsId, JSON.stringify(clean), now, authInfo.user.id);
        }
      });
      logAudit(wsId, authInfo.user, 'data.reset', 'workspace', wsId, body.resetToEmpty ? 'Mengosongkan data ruang kerja' : 'Mengembalikan data contoh', req);
      sendJson(res, 200, { ok: true, version: 1 }, cors);
      return;
    }

    /* ---------- notifications & reminders ---------- */
    if (pathname === '/api/notifications' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const rows = all(`
        SELECT n.id, n.kind, n.title, n.body, n.link, n.created_at, n.user_id,
               CASE WHEN r.read_at IS NOT NULL THEN 1 ELSE 0 END AS is_read
        FROM notifications n
        LEFT JOIN notification_reads r ON r.notification_id = n.id AND r.user_id = ?
        WHERE n.workspace_id = ? AND (n.user_id IS NULL OR n.user_id = ?)
        ORDER BY n.created_at DESC LIMIT 60
      `, authInfo.user.id, wsId, authInfo.user.id);
      const notifications = rows.map(r => ({
        id: r.id, kind: r.kind, title: r.title, body: r.body, link: r.link,
        createdAt: r.created_at, read: Boolean(r.is_read), personal: Boolean(r.user_id)
      }));
      sendJson(res, 200, { notifications, unread: notifications.filter(n => !n.read).length }, cors);
      return;
    }

    if (pathname === '/api/notifications/read-all' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const now = nowIso();
      const rows = all('SELECT id FROM notifications WHERE workspace_id = ? AND (user_id IS NULL OR user_id = ?)', wsId, authInfo.user.id);
      for (const n of rows) {
        run('INSERT OR IGNORE INTO notification_reads (notification_id, user_id, read_at) VALUES (?, ?, ?)', n.id, authInfo.user.id, now);
      }
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    const notifReadMatch = pathname.match(/^\/api\/notifications\/([^/]+)\/read$/);
    if (notifReadMatch && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const nid = decodeURIComponent(notifReadMatch[1]);
      const notif = get('SELECT id FROM notifications WHERE id = ? AND workspace_id = ? AND (user_id IS NULL OR user_id = ?)', nid, wsId, authInfo.user.id);
      if (!notif) { sendJson(res, 404, { error: 'Notifikasi tidak ditemukan.' }, cors); return; }
      run('INSERT OR IGNORE INTO notification_reads (notification_id, user_id, read_at) VALUES (?, ?, ?)', nid, authInfo.user.id, nowIso());
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/notifications/run' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'manageReminders')) return;
      const created = runRemindersForWorkspace(authInfo.user.workspaceId);
      logAudit(authInfo.user.workspaceId, authInfo.user, 'reminders.run', 'notification', '', `Menjalankan pengingat (${created} baru)`, req);
      sendJson(res, 200, { ok: true, created }, cors);
      return;
    }

    /* ---------- audit log ---------- */
    if (pathname === '/api/audit' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'viewAudit')) return;
      const wsId = authInfo.user.workspaceId;
      const limit = Math.max(1, Math.min(500, Number(url.searchParams.get('limit')) || 100));
      const action = String(url.searchParams.get('action') || '').trim();
      const rows = action
        ? all('SELECT * FROM audit_logs WHERE workspace_id = ? AND action LIKE ? ORDER BY created_at DESC LIMIT ?', wsId, `${action}%`, limit)
        : all('SELECT * FROM audit_logs WHERE workspace_id = ? ORDER BY created_at DESC LIMIT ?', wsId, limit);
      sendJson(res, 200, { logs: rows.map(r => ({
        id: r.id, userId: r.user_id, userName: r.user_name, action: r.action,
        entity: r.entity, entityId: r.entity_id, summary: r.summary, ip: r.ip, createdAt: r.created_at
      })) }, cors);
      return;
    }

    if (pathname === '/api/audit/export' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'viewAudit')) return;
      const wsId = authInfo.user.workspaceId;
      const rows = all('SELECT * FROM audit_logs WHERE workspace_id = ? ORDER BY created_at DESC LIMIT 5000', wsId);
      const csv = '\ufeff' + [['Waktu', 'Pengguna', 'Aksi', 'Entitas', 'ID entitas', 'Ringkasan', 'IP']]
        .concat(rows.map(r => [r.created_at, r.user_name, r.action, r.entity, r.entity_id, r.summary, r.ip]))
        .map(row => row.map(csvEscape).join(',')).join('\r\n');
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="audit-log-${todayISO()}.csv"`,
        'Cache-Control': 'no-store'
      });
      res.end(csv);
      return;
    }

    if (pathname === '/api/audit/event' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const body = await readBody(req);
      const action = String(body.action || '').trim();
      const allowed = ['report.export', 'data.export'];
      if (!allowed.includes(action)) { sendJson(res, 400, { error: 'Aksi audit tidak dikenal.' }, cors); return; }
      if (action === 'data.export' && !authInfo.user.permissions.resetData) { sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors); return; }
      if (action === 'report.export' && !authInfo.user.permissions.exportReports) { sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors); return; }
      logAudit(authInfo.user.workspaceId, authInfo.user, action, String(body.entity || 'report'), String(body.entityId || ''),
        String(body.summary || 'Mengekspor laporan'), req);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    /* ---------- owner: daftar semua studio ---------- */
    if (pathname === '/api/owner/workspaces' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!authInfo.user.isOwner) {
        sendJson(res, 403, { error: 'Halaman ini hanya untuk pemilik aplikasi.' }, cors);
        return;
      }
      const ACTIVE_DAYS = 30;
      const now = Date.now();
      const rows = all('SELECT * FROM workspaces ORDER BY created_at DESC');
      const workspaces = rows.map(w => {
        const users = all('SELECT id, name, email, system_role, active FROM users WHERE workspace_id = ?', w.id);
        const ceo = users.find(u => u.system_role === 'ceo') || null;
        const stateRow = get('SELECT data, updated_at FROM workspace_states WHERE workspace_id = ?', w.id);
        let data = {};
        try { data = stateRow ? JSON.parse(stateRow.data) : {}; } catch (err) { data = {}; }
        const lastAudit = get('SELECT created_at, summary, user_name FROM audit_logs WHERE workspace_id = ? ORDER BY created_at DESC LIMIT 1', w.id);
        const loginUsers = get(`SELECT COUNT(*) AS n FROM users u WHERE u.workspace_id = ? AND (
          EXISTS (SELECT 1 FROM audit_logs a WHERE a.workspace_id = u.workspace_id AND a.user_id = u.id AND a.action = 'auth.login')
          OR EXISTS (SELECT 1 FROM sessions s WHERE s.user_id = u.id)
        )`, w.id).n;
        const lastLoginAudit = get("SELECT created_at, user_name FROM audit_logs WHERE workspace_id = ? AND action = 'auth.login' ORDER BY created_at DESC LIMIT 1", w.id);
        const lastLoginSession = get('SELECT s.created_at, u.name AS user_name FROM sessions s JOIN users u ON u.id = s.user_id WHERE u.workspace_id = ? ORDER BY s.created_at DESC LIMIT 1', w.id);
        const lastLogin = [lastLoginAudit, lastLoginSession].filter(x => x && x.created_at)
          .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0] || null;
        const candidates = [
          { at: w.created_at, summary: 'Ruang kerja dibuat', by: ceo ? ceo.name : '' },
          { at: stateRow ? stateRow.updated_at : '', summary: 'Data ruang kerja diperbarui', by: '' },
          lastAudit ? { at: lastAudit.created_at, summary: lastAudit.summary || '', by: lastAudit.user_name || '' } : null
        ].filter(x => x && x.at);
        const latest = candidates.sort((a, b) => String(b.at).localeCompare(String(a.at)))[0];
        const lastActivityAt = latest ? latest.at : w.created_at;
        const active = now - new Date(lastActivityAt).getTime() <= ACTIVE_DAYS * 24 * 60 * 60 * 1000;
        return {
          id: w.id, name: w.name, slug: w.slug, plan: w.plan || 'Gratis', createdAt: w.created_at,
          ownerName: ceo ? ceo.name : '', ownerEmail: ceo ? ceo.email : '',
          memberCount: users.filter(u => u.active).length, totalUsers: users.length,
          projects: Array.isArray(data.projects) ? data.projects.length : 0,
          clients: Array.isArray(data.clients) ? data.clients.length : 0,
          loginUsers, lastLoginAt: lastLogin ? lastLogin.created_at : '', lastLoginBy: lastLogin ? lastLogin.user_name : '',
          lastActivityAt, lastActivitySummary: latest ? latest.summary : '', lastActivityBy: latest ? latest.by : '',
          active
        };
      });
      sendJson(res, 200, {
        now: nowIso(), activeDays: ACTIVE_DAYS,
        summary: {
          totalStudios: workspaces.length,
          activeStudios: workspaces.filter(w => w.active).length,
          totalMembers: workspaces.reduce((n, w) => n + w.memberCount, 0)
        },
        workspaces
      }, cors);
      return;
    }

    const ownerWsMatch = pathname.match(/^\/api\/owner\/workspaces\/([^/]+)$/);
    if (ownerWsMatch && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!authInfo.user.isOwner) {
        sendJson(res, 403, { error: 'Halaman ini hanya untuk pemilik aplikasi.' }, cors);
        return;
      }
      const wsId = decodeURIComponent(ownerWsMatch[1]);
      const w = get('SELECT * FROM workspaces WHERE id = ?', wsId);
      if (!w) { sendJson(res, 404, { error: 'Studio tidak ditemukan.' }, cors); return; }
      const users = all('SELECT * FROM users WHERE workspace_id = ? ORDER BY name', wsId);
      const members = users.map(u => {
        const auditLogin = get("SELECT created_at FROM audit_logs WHERE workspace_id = ? AND user_id = ? AND action = 'auth.login' ORDER BY created_at DESC LIMIT 1", wsId, u.id);
        const sessionLogin = get('SELECT created_at FROM sessions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1', u.id);
        const lastLoginAt = [auditLogin ? auditLogin.created_at : '', sessionLogin ? sessionLogin.created_at : ''].filter(Boolean).sort().pop() || '';
        return {
          id: u.id, name: u.name, email: u.email, systemRole: u.system_role, position: u.position || '',
          active: Boolean(u.active), createdAt: u.created_at, lastLoginAt
        };
      });
      const ceo = users.find(u => u.system_role === 'ceo') || null;
      const stateRow = get('SELECT data, updated_at FROM workspace_states WHERE workspace_id = ?', wsId);
      let data = {};
      try { data = stateRow ? JSON.parse(stateRow.data) : {}; } catch (err) { data = {}; }
      const auditRows = all('SELECT created_at, user_name, action, summary FROM audit_logs WHERE workspace_id = ? ORDER BY created_at DESC LIMIT 20', wsId);
      const latest = auditRows[0] || null;
      const candidates = [
        { at: w.created_at, summary: 'Ruang kerja dibuat', by: ceo ? ceo.name : '' },
        { at: stateRow ? stateRow.updated_at : '', summary: 'Data ruang kerja diperbarui', by: '' },
        latest ? { at: latest.created_at, summary: latest.summary || '', by: latest.user_name || '' } : null
      ].filter(x => x && x.at);
      const latestActivity = candidates.sort((a, b) => String(b.at).localeCompare(String(a.at)))[0];
      const lastActivityAt = latestActivity ? latestActivity.at : w.created_at;
      const ACTIVE_DAYS = 30;
      const active = Date.now() - new Date(lastActivityAt).getTime() <= ACTIVE_DAYS * 24 * 60 * 60 * 1000;
      sendJson(res, 200, {
        workspace: {
          id: w.id, name: w.name, slug: w.slug, plan: w.plan || 'Gratis', createdAt: w.created_at,
          owner: ceo ? { name: ceo.name, email: ceo.email } : null,
          memberCount: members.filter(m => m.active).length,
          projects: Array.isArray(data.projects) ? data.projects.length : 0,
          clients: Array.isArray(data.clients) ? data.clients.length : 0,
          active, activeDays: ACTIVE_DAYS,
          lastActivityAt, lastActivitySummary: latestActivity ? latestActivity.summary : '', lastActivityBy: latestActivity ? latestActivity.by : '',
          members,
          recentActivity: auditRows.map(a => ({ createdAt: a.created_at, userName: a.user_name, action: a.action, summary: a.summary }))
        }
      }, cors);
      return;
    }

    /* ---------- monitoring & errors ---------- */
    if (pathname === '/api/client-errors' && req.method === 'POST') {
      const authInfo = authenticate(req);
      const body = await readBody(req).catch(() => ({}));
      logError({
        workspaceId: authInfo ? authInfo.user.workspaceId : null,
        userId: authInfo ? authInfo.user.id : null,
        source: 'client', method: 'BROWSER', path: String(body.path || '').slice(0, 300), status: 500,
        message: body.message || 'Kesalahan browser', stack: body.stack || ''
      });
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/monitor' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'viewMonitor')) return;
      let dbStatus = 'ok';
      let dbSize = 0;
      try {
        get('SELECT 1 AS ok');
        try { dbSize = fs.statSync(dbPath).size; } catch (err) { dbSize = 0; }
      } catch (err) { dbStatus = 'error'; }
      const checks = all('SELECT checked_at, ok, latency_ms, note FROM health_checks ORDER BY id DESC LIMIT 40').map(c => ({
        checkedAt: c.checked_at, ok: Boolean(c.ok), latencyMs: c.latency_ms, note: c.note
      }));
      const errors = all('SELECT id, workspace_id, source, method, path, status, message, created_at FROM error_logs ORDER BY created_at DESC LIMIT 40').map(e => ({
        id: e.id, workspaceId: e.workspace_id, source: e.source, method: e.method, path: e.path,
        status: e.status, message: e.message, createdAt: e.created_at
      }));
      const mem = process.memoryUsage();
      sendJson(res, 200, {
        status: dbStatus === 'ok' ? 'online' : 'degraded',
        startedAt: SERVER_STARTED_AT,
        uptimeSeconds: Math.floor(process.uptime()),
        now: nowIso(),
        healthUrl: `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host || 'localhost'}/api/health`,
        db: { status: dbStatus, sizeBytes: dbSize },
        memory: { rssBytes: mem.rss, heapUsedBytes: mem.heapUsed },
        metrics: {
          requests: metrics.requests, apiRequests: metrics.apiRequests, errors: metrics.errors,
          avgApiMs: metrics.apiRequests ? Math.round((metrics.apiMs / metrics.apiRequests) * 10) / 10 : 0
        },
        healthChecks: checks,
        errors
      }, cors);
      return;
    }

    /* ---------- integrations: Google Drive ---------- */
    if (pathname === '/api/integrations' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const { status, config } = gdReadConfig(authInfo.user.workspaceId);
      sendJson(res, 200, {
        configured: gdConfigured(),
        redirectUri: GD_REDIRECT_URI,
        integrations: [{
          provider: 'google-drive', status, configured: gdConfigured(), connected: status === 'connected',
          folderId: config.folderId || GD_DEFAULT_FOLDER || '', accountEmail: config.accountEmail || '',
          connectedAt: config.connectedAt || null
        }]
      }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/config' && req.method === 'PUT') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'integrations')) return;
      const wsId = authInfo.user.workspaceId;
      const body = await readBody(req);
      const { config } = gdReadConfig(wsId);
      const next = Object.assign({}, config);
      if (body.folderId !== undefined) next.folderId = String(body.folderId || '').trim();
      const status = next.refreshToken ? 'connected' : gdReadConfig(wsId).status;
      gdWriteConfig(wsId, next, status, authInfo.user.id);
      logAudit(wsId, authInfo.user, 'integration.config', 'google-drive', '', 'Mengubah pengaturan folder Google Drive', req);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/auth-url' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'integrations')) return;
      if (!gdConfigured()) { sendJson(res, 400, { error: 'Google Drive belum diaktifkan di aplikasi ini. Hubungi pengelola aplikasi.' }, cors); return; }
      const wsId = authInfo.user.workspaceId;
      const state = crypto.randomBytes(16).toString('hex');
      const { config } = gdReadConfig(wsId);
      gdWriteConfig(wsId, Object.assign({}, config, { pendingState: state }), config.refreshToken ? 'connected' : 'disconnected', authInfo.user.id);
      const params = new URLSearchParams({
        client_id: GD_CLIENT_ID, redirect_uri: GD_REDIRECT_URI, response_type: 'code',
        scope: 'https://www.googleapis.com/auth/drive.file', access_type: 'offline', prompt: 'consent', state
      });
      sendJson(res, 200, { url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}` }, cors);
      return;
    }

    if (pathname === '/api/oauth/google-drive/callback' && req.method === 'GET') {
      const authInfo = authenticate(req);
      if (!authInfo || authInfo.user.systemRole !== 'ceo') {
        res.writeHead(302, { Location: '/?gd=forbidden' });
        res.end();
        return;
      }
      const wsId = authInfo.user.workspaceId;
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const code = urlObj.searchParams.get('code');
      const state = urlObj.searchParams.get('state');
      const { config } = gdReadConfig(wsId);
      if (!code || !state || state !== config.pendingState) {
        res.writeHead(302, { Location: '/?gd=error' });
        res.end();
        return;
      }
      try {
        const tokens = await gdExchangeCode(code);
        const next = Object.assign({}, config);
        delete next.pendingState;
        if (tokens.refresh_token) next.refreshToken = tokens.refresh_token;
        next.connectedAt = nowIso();
        try {
          const r = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: { Authorization: `Bearer ${tokens.access_token}` } });
          const u = await r.json();
          if (u && u.email) next.accountEmail = u.email;
        } catch (err) { /* noop */ }
        if (!next.folderId) next.folderId = GD_DEFAULT_FOLDER || '';
        gdWriteConfig(wsId, next, 'connected', authInfo.user.id);
        gdTokenCache.set(wsId, { accessToken: tokens.access_token || '', expiresAt: Date.now() + (tokens.expires_in || 3600) * 1000 });
        logAudit(wsId, authInfo.user, 'integration.connect', 'google-drive', '', 'Menghubungkan Google Drive', req);
        res.writeHead(302, { Location: '/pengaturan?gd=connected' });
        res.end();
      } catch (err) {
        console.error(err);
        res.writeHead(302, { Location: '/pengaturan?gd=error' });
        res.end();
      }
      return;
    }

    if (pathname === '/api/integrations/google-drive/disconnect' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requirePermission(authInfo, res, 'integrations')) return;
      gdWriteConfig(authInfo.user.workspaceId, {}, 'disconnected', authInfo.user.id);
      gdTokenCache.delete(authInfo.user.workspaceId);
      logAudit(authInfo.user.workspaceId, authInfo.user, 'integration.disconnect', 'google-drive', '', 'Memutus Google Drive', req);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/upload' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const wsId = authInfo.user.workspaceId;
      const { status, config } = gdReadConfig(wsId);
      if (status !== 'connected' || !config.refreshToken) { sendJson(res, 400, { error: 'Google Drive belum terhubung.' }, cors); return; }
      const body = await readBody(req);
      const filename = String(body.filename || 'file').trim() || 'file';
      const mimeType = String(body.mimeType || 'application/octet-stream');
      const base64 = String(body.data || '');
      if (!base64) { sendJson(res, 400, { error: 'Data file kosong.' }, cors); return; }
      let buffer;
      try { buffer = Buffer.from(base64, 'base64'); } catch (err) { sendJson(res, 400, { error: 'Data file tidak valid.' }, cors); return; }
      if (buffer.length > 20 * 1024 * 1024) { sendJson(res, 413, { error: 'File terlalu besar (maks 20 MB).' }, cors); return; }
      try {
        const accessToken = await gdRefreshAccessToken(wsId, config.refreshToken);
        const folderId = String(body.folderId || config.folderId || GD_DEFAULT_FOLDER || '').trim();
        const uploaded = await gdUploadFile(accessToken, filename, mimeType, buffer, folderId || null);
        await gdMakePublic(accessToken, uploaded.id);
        sendJson(res, 200, {
          ok: true,
          file: {
            id: uploaded.id, name: uploaded.name,
            url: uploaded.webViewLink || `https://drive.google.com/file/d/${uploaded.id}/view`,
            downloadUrl: uploaded.webContentLink || ''
          }
        }, cors);
      } catch (err) {
        console.error(err);
        sendJson(res, 500, { error: 'Gagal mengunggah ke Google Drive: ' + (err.message || '') }, cors);
      }
      return;
    }

    if (req.method === 'GET' && !pathname.startsWith('/api/')) {
      if (serveStatic(req, res, pathname)) return;
      if (serveStatic(req, res, '/index.html')) return;
    }

    sendJson(res, 404, { error: 'Endpoint tidak ditemukan.' }, cors);
  } catch (err) {
    console.error(err);
    const info = req._authInfo;
    logError({
      workspaceId: info ? info.user.workspaceId : null,
      userId: info ? info.user.id : null,
      source: 'server', method: req.method, path: pathname, status: 500,
      message: err && err.message ? err.message : 'Kesalahan server', stack: err && err.stack ? err.stack : ''
    });
    if (!res.headersSent) sendJson(res, 500, { error: 'Terjadi kesalahan server.' }, cors);
  }
});

/* ---------- background jobs ---------- */
function startBackgroundJobs() {
  setTimeout(() => {
    runAllReminders();
    recordHealthCheck();
  }, 2500);
  const reminderTimer = setInterval(runAllReminders, 30 * 60 * 1000);
  const healthTimer = setInterval(recordHealthCheck, 60 * 1000);
  if (reminderTimer.unref) reminderTimer.unref();
  if (healthTimer.unref) healthTimer.unref();
}

process.on('unhandledRejection', err => {
  console.error('unhandledRejection', err);
  logError({ source: 'server', method: 'ASYNC', path: 'unhandledRejection', status: 500, message: err && err.message ? err.message : String(err), stack: err && err.stack ? err.stack : '' });
});
process.on('uncaughtException', err => {
  console.error('uncaughtException', err);
  logError({ source: 'server', method: 'PROCESS', path: 'uncaughtException', status: 500, message: err && err.message ? err.message : String(err), stack: err && err.stack ? err.stack : '' });
});

server.listen(port, host, () => {
  console.log(`GECREATIV Studio OS server listening on http://${host}:${port}`);
  console.log(`Database: ${path.resolve(dbPath)}`);
  startBackgroundJobs();
});
