export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
export const number = (value) => Number(value || 0).toLocaleString();
export function date(value, time = false) {
  if (!value) return '—';
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return '—';
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric',
    ...(time ? { hour: 'numeric', minute: '2-digit' } : {}) }).format(parsed);
}
export const label = value => String(value || 'none').replaceAll('_', ' ');
export function userStatus(user) {
  return user.deletion_due_at ? 'deletion pending' : user.is_active ? 'active' : 'suspended';
}
export function errorText(payload, fallback = 'Something went wrong. Please try again.') {
  if (!payload || typeof payload !== 'object') return fallback;
  for (const key of ['detail', 'message', ...Object.keys(payload)]) {
    const value = payload[key];
    if (typeof value === 'string') return value;
    if (Array.isArray(value) && typeof value[0] === 'string') return `${label(key)}: ${value[0]}`;
  }
  return fallback;
}

export function httpErrorText(status, payload) {
  const fallback = status === 403
    ? 'Security check failed (403). Open the HTTPS dashboard address configured for this backend, then reload and sign in again. The dashboard origin or security cookie may be missing.'
    : `Request failed (${status}). Refresh the page and try again.`;
  return errorText(payload, fallback);
}

// Match Next.js canonical API paths; the backend rewrite restores Django's slash.
export const adminApiUrl = path => `/api/admin/${path.replace(/\/(?=\?|$)/, "")}`;
