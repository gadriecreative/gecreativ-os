'use strict';

const crypto = require('crypto');
const { run, get, nowIso } = require('./db');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  if (typeof stored !== 'string' || !stored.startsWith('scrypt$')) return false;
  const parts = stored.split('$');
  if (parts.length !== 3) return false;
  const salt = parts[1];
  const expected = Buffer.from(parts[2], 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function newToken() {
  return crypto.randomBytes(32).toString('hex');
}

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function createSession(userId, userAgent, ip) {
  const id = crypto.randomUUID();
  const accessToken = newToken();
  const refreshToken = newToken();
  const now = nowIso();
  const accessExpires = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  const refreshExpires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  run(`
    INSERT INTO sessions (id, user_id, access_token_hash, refresh_token_hash, access_expires_at, refresh_expires_at, user_agent, ip, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, id, userId, sha256(accessToken), sha256(refreshToken), accessExpires, refreshExpires, userAgent || '', ip || '', now);
  return { sessionId: id, accessToken, refreshToken, accessExpires, refreshExpires };
}

const SESSION_SELECT = `
  SELECT s.*, u.id AS uid, u.email, u.name, u.system_role, u.position, u.initials, u.avatar_id, u.photo, u.bg, u.fg,
         u.active, u.must_change_password, u.workspace_id, w.name AS workspace_name, w.slug AS workspace_slug
  FROM sessions s
  JOIN users u ON u.id = s.user_id
  LEFT JOIN workspaces w ON w.id = u.workspace_id
`;

function findSessionByAccess(accessToken) {
  if (!accessToken) return null;
  const row = get(`${SESSION_SELECT} WHERE s.access_token_hash = ? AND s.revoked_at IS NULL`, sha256(accessToken));
  if (!row) return null;
  if (new Date(row.access_expires_at) <= new Date()) return null;
  if (!row.active) return null;
  return row;
}

function findSessionByRefresh(refreshToken) {
  if (!refreshToken) return null;
  const row = get(`${SESSION_SELECT} WHERE s.refresh_token_hash = ? AND s.revoked_at IS NULL`, sha256(refreshToken));
  if (!row) return null;
  if (new Date(row.refresh_expires_at) <= new Date()) return null;
  if (!row.active) return null;
  return row;
}

function revokeSession(sessionId) {
  run('UPDATE sessions SET revoked_at = ? WHERE id = ?', nowIso(), sessionId);
}

function revokeAllUserSessions(userId) {
  run('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL', nowIso(), userId);
}
function revokeOtherSessions(userId, currentSessionId) {
  run('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND id <> ? AND revoked_at IS NULL', nowIso(), userId, currentSessionId);
}

const ROLES = ['ceo', 'manager', 'finance', 'employee'];

function ownerEmail() {
  return String(process.env.OWNER_EMAIL || 'gadriecreative@gmail.com').trim().toLowerCase();
}
function isOwnerEmail(email) {
  const value = String(email || '').trim().toLowerCase();
  return Boolean(value) && value === ownerEmail();
}

function permissionsFor(role) {
  const isCeo = role === 'ceo';
  return {
    manageUsers: isCeo,
    manageOperations: isCeo || role === 'manager' || role === 'employee',
    manageFinance: isCeo || role === 'manager' || role === 'finance',
    exportReports: isCeo || role === 'manager' || role === 'finance',
    viewAudit: isCeo || role === 'manager',
    viewMonitor: isCeo,
    resetData: isCeo,
    integrations: isCeo,
    manageReminders: isCeo || role === 'manager' || role === 'finance'
  };
}

function publicUser(row) {
  const systemRole = row.system_role || 'employee';
  return {
    id: row.uid || row.id,
    email: row.email,
    name: row.name,
    systemRole,
    position: row.position,
    initials: row.initials,
    avatarId: row.avatar_id,
    photo: row.photo,
    bg: row.bg,
    fg: row.fg,
    active: Boolean(row.active),
    mustChangePassword: Boolean(row.must_change_password || row.mustChangePassword),
    workspaceId: row.workspace_id || '',
    workspaceName: row.workspace_name || '',
    workspaceSlug: row.workspace_slug || '',
    isOwner: isOwnerEmail(row.email),
    permissions: permissionsFor(systemRole)
  };
}

module.exports = {
  hashPassword,
  verifyPassword,
  newToken,
  sha256,
  createSession,
  findSessionByAccess,
  findSessionByRefresh,
  revokeSession,
  revokeAllUserSessions,
  revokeOtherSessions,
  publicUser,
  permissionsFor,
  isOwnerEmail,
  ROLES
};
