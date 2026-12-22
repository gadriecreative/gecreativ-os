'use strict';

const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnv();

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT) || 3000;
const dbPath = path.resolve(__dirname, process.env.DATABASE_PATH || './data/gecreativ.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON');
db.exec('PRAGMA journal_mode = WAL');

function nowIso() {
  return new Date().toISOString();
}

function run(sql, ...params) {
  return db.prepare(sql).run(...params);
}

function get(sql, ...params) {
  return db.prepare(sql).get(...params);
}

function all(sql, ...params) {
  return db.prepare(sql).all(...params);
}

function transaction(fn) {
  db.exec('BEGIN');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

/* ---------- base schema (single-workspace legacy tables kept for migration) ---------- */
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  system_role TEXT NOT NULL DEFAULT 'employee',
  position TEXT NOT NULL DEFAULT '',
  initials TEXT NOT NULL DEFAULT '',
  avatar_id TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',
  bg TEXT NOT NULL DEFAULT '#2c2b27',
  fg TEXT NOT NULL DEFAULT '#c8f169',
  active INTEGER NOT NULL DEFAULT 1,
  must_change_password INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  access_token_hash TEXT NOT NULL UNIQUE,
  refresh_token_hash TEXT NOT NULL UNIQUE,
  access_expires_at TEXT NOT NULL,
  refresh_expires_at TEXT NOT NULL,
  revoked_at TEXT,
  user_agent TEXT NOT NULL DEFAULT '',
  ip TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS workspace_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  data TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS integrations (
  provider TEXT PRIMARY KEY,
  config TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'disconnected',
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS invitations (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  system_role TEXT NOT NULL DEFAULT 'employee',
  position TEXT NOT NULL DEFAULT '',
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  accepted_at TEXT,
  invited_by TEXT,
  created_at TEXT NOT NULL
);
`);

/* ---------- multi-tenant schema ---------- */
db.exec(`
CREATE TABLE IF NOT EXISTS workspaces (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS workspace_states (
  workspace_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  updated_by TEXT,
  FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS workspace_integrations (
  workspace_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  config TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'disconnected',
  updated_at TEXT NOT NULL,
  updated_by TEXT,
  PRIMARY KEY (workspace_id, provider),
  FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  user_id TEXT,
  kind TEXT NOT NULL DEFAULT 'info',
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  link TEXT NOT NULL DEFAULT '',
  dedupe_key TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS notification_reads (
  notification_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  read_at TEXT NOT NULL,
  PRIMARY KEY (notification_id, user_id),
  FOREIGN KEY (notification_id) REFERENCES notifications(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  user_id TEXT,
  user_name TEXT NOT NULL DEFAULT '',
  action TEXT NOT NULL,
  entity TEXT NOT NULL DEFAULT '',
  entity_id TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  ip TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS error_logs (
  id TEXT PRIMARY KEY,
  workspace_id TEXT,
  user_id TEXT,
  source TEXT NOT NULL DEFAULT 'server',
  method TEXT NOT NULL DEFAULT '',
  path TEXT NOT NULL DEFAULT '',
  status INTEGER NOT NULL DEFAULT 500,
  message TEXT NOT NULL DEFAULT '',
  stack TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS health_checks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  checked_at TEXT NOT NULL,
  ok INTEGER NOT NULL DEFAULT 1,
  latency_ms REAL NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_audit_workspace ON audit_logs(workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_errors_workspace ON error_logs(workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_workspace ON notifications(workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
`);

function hasColumn(table, column) {
  return all(`PRAGMA table_info(${table})`).some(c => c.name === column);
}

if (!hasColumn('users', 'workspace_id')) {
  db.exec("ALTER TABLE users ADD COLUMN workspace_id TEXT NOT NULL DEFAULT ''");
}
if (!hasColumn('workspaces', 'plan')) {
  db.exec("ALTER TABLE workspaces ADD COLUMN plan TEXT NOT NULL DEFAULT 'Gratis'");
}

/* ---------- workspace bootstrap & migration from legacy singleton tables ---------- */
let defaultWorkspace = get('SELECT * FROM workspaces ORDER BY created_at ASC LIMIT 1');
if (!defaultWorkspace) {
  const legacyState = get('SELECT data FROM workspace_state WHERE id = 1');
  let studio = 'GECREATIV';
  if (legacyState) {
    try {
      const parsed = JSON.parse(legacyState.data);
      studio = (parsed && parsed.profile && parsed.profile.studio) || studio;
    } catch (err) { /* noop */ }
  }
  const wsId = 'ws_default';
  const createdAt = nowIso();
  run('INSERT INTO workspaces (id, name, slug, created_at) VALUES (?, ?, ?, ?)',
    wsId, String(studio || 'GECREATIV'), 'gecreativ', createdAt);
  defaultWorkspace = get('SELECT * FROM workspaces WHERE id = ?', wsId);
}

const DEFAULT_WORKSPACE_ID = defaultWorkspace.id;
run("UPDATE users SET workspace_id = ? WHERE workspace_id IS NULL OR workspace_id = ''", DEFAULT_WORKSPACE_ID);

const hasNewState = get('SELECT 1 AS x FROM workspace_states LIMIT 1');
if (!hasNewState) {
  const legacyState = get('SELECT data, version, updated_at, updated_by FROM workspace_state WHERE id = 1');
  if (legacyState) {
    run('INSERT INTO workspace_states (workspace_id, data, version, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)',
      DEFAULT_WORKSPACE_ID, legacyState.data, legacyState.version || 1, legacyState.updated_at || nowIso(), legacyState.updated_by || null);
  }
}

const hasNewIntegrations = get('SELECT 1 AS x FROM workspace_integrations LIMIT 1');
if (!hasNewIntegrations) {
  const legacyInt = get('SELECT provider, config, status, updated_at, updated_by FROM integrations WHERE provider = ?', 'google-drive');
  if (legacyInt) {
    run('INSERT OR REPLACE INTO workspace_integrations (workspace_id, provider, config, status, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?)',
      DEFAULT_WORKSPACE_ID, legacyInt.provider, legacyInt.config, legacyInt.status, legacyInt.updated_at || nowIso(), legacyInt.updated_by || null);
  }
}

function toUserTeamShape(user) {
  return {
    id: user.id,
    name: user.name,
    role: user.position || user.system_role,
    email: user.email,
    initials: user.initials,
    bg: user.bg,
    fg: user.fg,
    avatarId: user.avatar_id,
    photo: user.photo,
    systemRole: user.system_role
  };
}

module.exports = {
  db,
  host,
  port,
  dbPath,
  nowIso,
  run,
  get,
  all,
  transaction,
  toUserTeamShape,
  DEFAULT_WORKSPACE_ID
};
