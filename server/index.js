'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  host, port, nowIso, run, get, all, transaction, toUserTeamShape
} = require('./db');
const auth = require('./auth');

const APP_ORIGIN = process.env.APP_ORIGIN || 'http://127.0.0.1:4173';
const MAX_BODY = 10 * 1024 * 1024;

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

function sendJson(res, status, body, extraHeaders) {
  const payload = JSON.stringify(body);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store'
  }, extraHeaders || {}));
  res.end(payload);
}

function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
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
  return { session, user: auth.publicUser(session) };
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

function mapStateWithUsers(data) {
  const users = all('SELECT * FROM users WHERE active = 1 ORDER BY name');
  const next = JSON.parse(JSON.stringify(data || {}));
  next.team = users.map(toUserTeamShape);
  return next;
}

function getWorkspaceState() {
  const row = get('SELECT data, version, updated_at, updated_by FROM workspace_state WHERE id = 1');
  if (!row) return null;
  let data = {};
  try { data = JSON.parse(row.data); } catch (err) { data = {}; }
  return { version: row.version, data: mapStateWithUsers(data), updatedAt: row.updated_at, updatedBy: row.updated_by };
}

function saveWorkspaceState(data, version, userId) {
  const current = get('SELECT version FROM workspace_state WHERE id = 1');
  const currentVersion = current ? current.version : 0;
  if (version !== currentVersion) {
    return { conflict: true, currentVersion };
  }
  const now = nowIso();
  const nextVersion = currentVersion + 1;
  const clean = JSON.parse(JSON.stringify(data || {}));
  delete clean.team;
  const users = all('SELECT * FROM users WHERE active = 1 ORDER BY name');
  clean.team = users.map(toUserTeamShape);
  const payload = JSON.stringify(clean);
  if (current) {
    run('UPDATE workspace_state SET data = ?, version = ?, updated_at = ?, updated_by = ? WHERE id = 1', payload, nextVersion, now, userId);
  } else {
    run('INSERT INTO workspace_state (id, data, version, updated_at, updated_by) VALUES (1, ?, ?, ?, ?)', payload, nextVersion, now, userId);
  }
  return { conflict: false, version: nextVersion };
}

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
    INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at)
    VALUES (?, ?, ?, ?, 'ceo', 'CEO', ?, 'avatar-1', '', '#111110', '#ffffff', 1, 1, ?, ?)
  `, id, email, auth.hashPassword(password), name, name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), now, now);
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

/* ---------- Google Drive integration helpers ---------- */
const gdTokenCache = { accessToken: '', expiresAt: 0 };

function gdGetIntegration() {
  return get('SELECT * FROM integrations WHERE provider = ?', 'google-drive');
}

function gdReadConfig() {
  const row = gdGetIntegration();
  if (!row) return { status: 'disconnected', config: {} };
  let config = {};
  try { config = JSON.parse(row.config || '{}'); } catch (err) { config = {}; }
  return { status: row.status, config };
}

function gdWriteConfig(config, status, userId) {
  const now = nowIso();
  const payload = JSON.stringify(config || {});
  const existing = get('SELECT provider FROM integrations WHERE provider = ?', 'google-drive');
  if (existing) {
    run('UPDATE integrations SET config = ?, status = ?, updated_at = ?, updated_by = ? WHERE provider = ?', payload, status, now, userId || null, 'google-drive');
  } else {
    run('INSERT INTO integrations (provider, config, status, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)', 'google-drive', payload, status, now, userId || null);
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

async function gdRefreshAccessToken(refreshToken) {
  if (gdTokenCache.accessToken && gdTokenCache.expiresAt > Date.now() + 60000) {
    return gdTokenCache.accessToken;
  }
  const body = new URLSearchParams({
    refresh_token: refreshToken, client_id: GD_CLIENT_ID, client_secret: GD_CLIENT_SECRET, grant_type: 'refresh_token'
  });
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error_description || json.error || 'Token refresh failed');
  gdTokenCache.accessToken = json.access_token;
  gdTokenCache.expiresAt = Date.now() + (json.expires_in || 3600) * 1000;
  return json.access_token;
}

async function gdUploadFile(accessToken, filename, mimeType, buffer, folderId) {
  const boundary = 'gecreativ_' + crypto.randomBytes(8).toString('hex');
  const metadata = { name: filename };
  if (folderId) metadata.parents = [folderId];
  const metaPart = Buffer.from(JSON.stringify(metadata));
  const head = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`
  );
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

const server = http.createServer(async (req, res) => {
  const cors = corsHeaders(req);
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    res.end();
    return;
  }
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      sendJson(res, 200, { ok: true, time: nowIso() }, cors);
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
      sendJson(res, 200, {
        accessToken: session.accessToken,
        user: auth.publicUser({ ...session, ...user, uid: user.id })
      }, cors);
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
      sendJson(res, 200, {
        accessToken: next.accessToken,
        user: auth.publicUser({ ...next, ...user, uid: user.id })
      }, cors);
      return;
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      const cookies = parseCookies(req);
      const refreshToken = cookies.gecreativ_refresh;
      const session = auth.findSessionByRefresh(refreshToken);
      if (session) auth.revokeSession(session.id);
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
        client_id: GL_CLIENT_ID,
        redirect_uri: GL_REDIRECT_URI,
        response_type: 'code',
        scope: 'openid email profile',
        access_type: 'online',
        state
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
        let user = get('SELECT * FROM users WHERE email = ? AND active = 1', email);
        if (!user) {
          const id = crypto.randomUUID();
          const name = String(profile.name || email.split('@')[0]).trim() || 'Pengguna Google';
          const now = nowIso();
          const initials = name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
          run(`
            INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'employee', '', ?, 'avatar-1', ?, '#2c2b27', '#ffffff', 1, 0, ?, ?)
          `, id, email, auth.hashPassword(crypto.randomBytes(24).toString('hex')), name, initials, String(profile.picture || ''), now, now);
          user = get('SELECT * FROM users WHERE id = ?', id);
        }
        const session = auth.createSession(user.id, req.headers['user-agent'], clientIp(req));
        setRefreshCookie(res, session.refreshToken);
        res.writeHead(302, { Location: '/' });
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
      sendJson(res, 200, { accessToken: session.accessToken, user: auth.publicUser({ ...session, ...get('SELECT * FROM users WHERE id = ?', user.id), uid: user.id }) }, cors);
      return;
    }

    if (pathname === '/api/state' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const state = getWorkspaceState();
      sendJson(res, 200, {
        version: state ? state.version : 0,
        data: state ? state.data : null
      }, cors);
      return;
    }

    if (pathname === '/api/state' && req.method === 'PUT') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const body = await readBody(req);
      if (!body || typeof body.data !== 'object' || body.data === null) {
        sendJson(res, 400, { error: 'Data state tidak valid.' }, cors);
        return;
      }
      const isCeo = authInfo.user.systemRole === 'ceo';
      if (!isCeo) {
        if (body.reset === true) {
          sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors);
          return;
        }
        const current = getWorkspaceState();
        const sameAsCurrent = current && current.data && JSON.stringify(current.data) === JSON.stringify(body.data);
        if (!sameAsCurrent) {
          const d = body.data;
          const p = (d && d.profile) || {};
          const isEmptyReset = p.name === 'Raka Pratama' && p.studio === 'GECREATIV' &&
            ['team','clients','projects','tasks','invoices','expenses','events','leads','offers'].every(k => Array.isArray(d[k]) && d[k].length === 0);
          const isSeedReset = p.name === 'Raka Pratama' && p.studio === 'GECREATIV' &&
            Array.isArray(d.clients) && d.clients.some(c => c && c.id === 'c1' && c.name === 'Kopi Senja') &&
            Array.isArray(d.projects) && d.projects.some(pr => pr && pr.id === 'p1' && pr.name === 'Rebranding Kopi Senja') &&
            Array.isArray(d.tasks) && d.tasks.some(t => t && t.id === 't1') &&
            Array.isArray(d.invoices) && d.invoices.some(i => i && i.id === 'i1') &&
            d.clients.length === 7 && d.projects.length === 7 && d.tasks.length === 28 &&
            d.invoices.length === 11 && d.expenses.length === 10 && d.events.length === 7 &&
            d.leads.length === 6 && d.offers.length === 5 && d.team.length === 5;
          if (isEmptyReset || isSeedReset) {
            sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors);
            return;
          }
        }
      }
      const result = saveWorkspaceState(body.data, Number(body.version) || 0, authInfo.user.id);
      if (result.conflict) {
        const current = getWorkspaceState();
        sendJson(res, 409, {
          error: 'Data di server sudah berubah. Memuat versi terbaru.',
          version: current.version,
          data: current.data
        }, cors);
        return;
      }
      const state = getWorkspaceState();
      sendJson(res, 200, { version: state.version, data: state.data }, cors);
      return;
    }

    if (pathname === '/api/migrate' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requireRole(authInfo, res, ['ceo'])) return;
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
          const name = String(member.name || 'Anggota tim').trim() || 'Anggota tim';
          const position = String(member.role || '').trim();
          let email = String(member.email || '').trim().toLowerCase() || `${id}@gecreativ.local`;
          const existing = get('SELECT id FROM users WHERE id = ?', id);
          const emailOwner = get('SELECT id FROM users WHERE email = ?', email);
          if (emailOwner && emailOwner.id !== id) email = `${id}@gecreativ.local`;
          const initials = String(member.initials || name.split(' ').map(x => x[0]).join('').slice(0, 2)).toUpperCase();
          const avatarId = String(member.avatarId || 'avatar-1');
          const photo = String(member.photo || '');
          const bg = String(member.bg || '#2c2b27');
          const fg = String(member.fg || '#c8f169');
          if (existing) {
            run('UPDATE users SET name = ?, position = ?, email = ?, initials = ?, avatar_id = ?, photo = ?, bg = ?, fg = ?, updated_at = ? WHERE id = ?', name, position, email, initials, avatarId, photo, bg, fg, now, id);
          } else {
            run(`
              INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at)
              VALUES (?, ?, ?, ?, 'employee', ?, ?, ?, ?, ?, ?, 1, 1, ?, ?)
            `, id, email, auth.hashPassword(defaultPassword), name, position, initials, avatarId, photo, bg, fg, now, now);
          }
        }
        run('DELETE FROM workspace_state WHERE id = 1');
        const clean = JSON.parse(JSON.stringify(data));
        delete clean.team;
        const users = all('SELECT * FROM users WHERE active = 1 ORDER BY name');
        clean.team = users.map(toUserTeamShape);
        run('INSERT INTO workspace_state (id, data, version, updated_at, updated_by) VALUES (1, ?, 1, ?, ?)', JSON.stringify(clean), now, authInfo.user.id);
      });
      sendJson(res, 200, { ok: true, version: 1 }, cors);
      return;
    }

    if (pathname === '/api/users' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const users = all('SELECT id, email, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at FROM users ORDER BY name');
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
      if (!requireRole(authInfo, res, ['ceo'])) return;
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const position = String(body.position || body.role || '').trim();
      const password = String(body.password || process.env.DEFAULT_MEMBER_PASSWORD || '123456');
      if (!email || !name) {
        sendJson(res, 400, { error: 'Nama dan email wajib diisi.' }, cors);
        return;
      }
      if (password.length < 6) {
        sendJson(res, 400, { error: 'Kata sandi minimal 6 karakter.' }, cors);
        return;
      }
      if (get('SELECT id FROM users WHERE email = ?', email)) {
        sendJson(res, 400, { error: 'Email sudah dipakai.' }, cors);
        return;
      }
      const id = body.id ? String(body.id) : crypto.randomUUID();
      const now = nowIso();
      const colorIndex = all('SELECT id FROM users').length;
      const colors = ['#2c2b27', '#fde7d8', '#e7f0ff', '#e8f5e9'];
      const bg = colors[colorIndex % colors.length];
      run(`
        INSERT INTO users (id, email, password_hash, name, system_role, position, initials, avatar_id, photo, bg, fg, active, must_change_password, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', ?, '#ffffff', 1, 1, ?, ?)
      `, id, email, auth.hashPassword(password), name, body.systemRole || 'employee', position, name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), body.avatarId || 'avatar-1', bg, now, now);
      sendJson(res, 201, { user: auth.publicUser(get('SELECT * FROM users WHERE id = ?', id)) }, cors);
      return;
    }

    const userMatch = pathname.match(/^\/api\/users\/([^/]+)$/);
    if (userMatch && req.method === 'PATCH') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const targetId = decodeURIComponent(userMatch[1]);
      const target = get('SELECT * FROM users WHERE id = ?', targetId);
      if (!target) {
        sendJson(res, 404, { error: 'Pengguna tidak ditemukan.' }, cors);
        return;
      }
      const isSelf = authInfo.user.id === targetId;
      const isCeo = authInfo.user.systemRole === 'ceo';
      if (!isSelf && !isCeo) {
        sendJson(res, 403, { error: 'Anda tidak memiliki akses untuk aksi ini.' }, cors);
        return;
      }
      const body = await readBody(req);
      const name = body.name !== undefined ? String(body.name).trim() : target.name;
      const position = body.position !== undefined ? String(body.position).trim() : target.position;
      const email = body.email !== undefined ? String(body.email).trim().toLowerCase() : target.email;
      const systemRole = isCeo && body.systemRole !== undefined ? String(body.systemRole) : target.system_role;
      const active = isCeo && body.active !== undefined ? (body.active ? 1 : 0) : target.active;
      const avatarId = body.avatarId !== undefined ? String(body.avatarId) : target.avatar_id;
      const photo = body.photo !== undefined ? String(body.photo) : target.photo;
      if (!name || !email) {
        sendJson(res, 400, { error: 'Nama dan email wajib diisi.' }, cors);
        return;
      }
      if (email !== target.email && get('SELECT id FROM users WHERE email = ? AND id != ?', email, targetId)) {
        sendJson(res, 400, { error: 'Email sudah dipakai.' }, cors);
        return;
      }
      const now = nowIso();
      run(`
        UPDATE users SET name = ?, position = ?, email = ?, system_role = ?, active = ?, avatar_id = ?, photo = ?, updated_at = ? WHERE id = ?
      `, name, position, email, systemRole, active, avatarId, photo, now, targetId);
      if (body.password && String(body.password).length >= 6) {
        run('UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = ? WHERE id = ?', auth.hashPassword(String(body.password)), now, targetId);
      }
      sendJson(res, 200, { user: auth.publicUser(get('SELECT * FROM users WHERE id = ?', targetId)) }, cors);
      return;
    }

    if (userMatch && req.method === 'DELETE') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requireRole(authInfo, res, ['ceo'])) return;
      const targetId = decodeURIComponent(userMatch[1]);
      if (targetId === authInfo.user.id) {
        sendJson(res, 400, { error: 'Anda tidak bisa menghapus akun sendiri.' }, cors);
        return;
      }
      const target = get('SELECT id FROM users WHERE id = ?', targetId);
      if (!target) {
        sendJson(res, 404, { error: 'Pengguna tidak ditemukan.' }, cors);
        return;
      }
      transaction(() => {
        auth.revokeAllUserSessions(targetId);
        const row = get('SELECT data, version FROM workspace_state WHERE id = 1');
        if (row) {
          let data = {};
          try { data = JSON.parse(row.data); } catch (err) { data = {}; }
          if (data && typeof data === 'object') {
            if (Array.isArray(data.tasks)) data.tasks.forEach(t => { if (t && t.assigneeId === targetId) t.assigneeId = ''; });
            if (Array.isArray(data.projects)) data.projects.forEach(p => { if (p && Array.isArray(p.team)) p.team = p.team.filter(x => x !== targetId); });
            if (Array.isArray(data.leads)) data.leads.forEach(l => { if (l && l.ownerId === targetId) l.ownerId = ''; });
            delete data.team;
            const users = all('SELECT * FROM users WHERE id != ? AND active = 1 ORDER BY name', targetId);
            data.team = users.map(toUserTeamShape);
            run('UPDATE workspace_state SET data = ?, version = version + 1, updated_at = ?, updated_by = ? WHERE id = 1', JSON.stringify(data), nowIso(), authInfo.user.id);
          }
        }
        run('DELETE FROM users WHERE id = ?', targetId);
      });
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    /* ---------- reset data (CEO only) ---------- */
    if (pathname === '/api/reset' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requireRole(authInfo, res, ['ceo'])) return;
      const body = await readBody(req);
      const data = body && typeof body === 'object' && body.data ? body.data : body;
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        sendJson(res, 400, { error: 'Data tidak valid.' }, cors);
        return;
      }
      const now = nowIso();
      transaction(() => {
        run('DELETE FROM workspace_state WHERE id = 1');
        run('INSERT INTO workspace_state (id, data, version, updated_at, updated_by) VALUES (1, ?, 1, ?, ?)', JSON.stringify(data), now, authInfo.user.id);
      });
      sendJson(res, 200, { ok: true, version: 1 }, cors);
      return;
    }

    /* ---------- integrations: Google Drive ---------- */
    if (pathname === '/api/integrations' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const { status, config } = gdReadConfig();
      sendJson(res, 200, {
        configured: gdConfigured(),
        redirectUri: GD_REDIRECT_URI,
        integrations: [
          {
            provider: 'google-drive',
            status,
            configured: gdConfigured(),
            connected: status === 'connected',
            folderId: config.folderId || GD_DEFAULT_FOLDER || '',
            accountEmail: config.accountEmail || '',
            connectedAt: config.connectedAt || null
          }
        ]
      }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/config' && req.method === 'PUT') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requireRole(authInfo, res, ['ceo'])) return;
      const body = await readBody(req);
      const { config } = gdReadConfig();
      const next = Object.assign({}, config);
      if (body.folderId !== undefined) next.folderId = String(body.folderId || '').trim();
      const status = next.refreshToken ? 'connected' : (gdReadConfig().status);
      gdWriteConfig(next, status, authInfo.user.id);
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/auth-url' && req.method === 'GET') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      if (!requireRole(authInfo, res, ['ceo'])) return;
      if (!gdConfigured()) {
        sendJson(res, 400, { error: 'Google Drive belum diaktifkan di aplikasi ini. Hubungi pengelola aplikasi.' }, cors);
        return;
      }
      const state = crypto.randomBytes(16).toString('hex');
      const { config } = gdReadConfig();
      gdWriteConfig(Object.assign({}, config, { pendingState: state }), config.refreshToken ? 'connected' : 'disconnected', authInfo.user.id);
      const params = new URLSearchParams({
        client_id: GD_CLIENT_ID,
        redirect_uri: GD_REDIRECT_URI,
        response_type: 'code',
        scope: 'https://www.googleapis.com/auth/drive.file',
        access_type: 'offline',
        prompt: 'consent',
        state
      });
      sendJson(res, 200, { url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}` }, cors);
      return;
    }

    if (pathname === '/api/oauth/google-drive/callback' && req.method === 'GET') {
      const authInfo = authenticate(req);
      if (!authInfo || authInfo.user.systemRole !== 'ceo') {
        // redirect to app with error
        res.writeHead(302, { Location: '/?gd=forbidden' });
        res.end();
        return;
      }
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');
      const { config } = gdReadConfig();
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
        // fetch account email
        try {
          const r = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: { Authorization: `Bearer ${tokens.access_token}` } });
          const u = await r.json();
          if (u && u.email) next.accountEmail = u.email;
        } catch (err) { /* noop */ }
        if (!next.folderId) next.folderId = GD_DEFAULT_FOLDER || '';
        gdWriteConfig(next, 'connected', authInfo.user.id);
        gdTokenCache.accessToken = tokens.access_token || '';
        gdTokenCache.expiresAt = Date.now() + (tokens.expires_in || 3600) * 1000;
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
      if (!requireRole(authInfo, res, ['ceo'])) return;
      gdWriteConfig({}, 'disconnected', authInfo.user.id);
      gdTokenCache.accessToken = '';
      gdTokenCache.expiresAt = 0;
      sendJson(res, 200, { ok: true }, cors);
      return;
    }

    if (pathname === '/api/integrations/google-drive/upload' && req.method === 'POST') {
      const authInfo = requireAuth(req, res);
      if (!authInfo) return;
      const { status, config } = gdReadConfig();
      if (status !== 'connected' || !config.refreshToken) {
        sendJson(res, 400, { error: 'Google Drive belum terhubung.' }, cors);
        return;
      }
      const body = await readBody(req);
      const filename = String(body.filename || 'file').trim() || 'file';
      const mimeType = String(body.mimeType || 'application/octet-stream');
      const base64 = String(body.data || '');
      if (!base64) { sendJson(res, 400, { error: 'Data file kosong.' }, cors); return; }
      let buffer;
      try { buffer = Buffer.from(base64, 'base64'); } catch (err) { sendJson(res, 400, { error: 'Data file tidak valid.' }, cors); return; }
      if (buffer.length > 20 * 1024 * 1024) { sendJson(res, 413, { error: 'File terlalu besar (maks 20 MB).' }, cors); return; }
      try {
        const accessToken = await gdRefreshAccessToken(config.refreshToken);
        const folderId = String(body.folderId || config.folderId || GD_DEFAULT_FOLDER || '').trim();
        const uploaded = await gdUploadFile(accessToken, filename, mimeType, buffer, folderId || null);
        await gdMakePublic(accessToken, uploaded.id);
        sendJson(res, 200, {
          ok: true,
          file: {
            id: uploaded.id,
            name: uploaded.name,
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
    sendJson(res, 500, { error: 'Terjadi kesalahan server.' }, cors);
  }
});

server.listen(port, host, () => {
  console.log(`GECREATIV Studio OS server listening on http://${host}:${port}`);
  console.log(`Database: ${path.resolve(__dirname, process.env.DATABASE_PATH || './data/gecreativ.sqlite')}`);
});
