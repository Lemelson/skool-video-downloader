// Shared helpers for turning remote (untrusted) text into safe file names and URLs.

function safeName(n, fallback = 'Untitled', max = 120) {
  let s = String(n || fallback)
    .replace(/[\\/:\x00]/g, '-')
    .replace(/[?*"<>|]/g, '')
    .replace(/[\x00-\x1f\x7f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/, '');
  if (!s || /^\.+$/.test(s)) s = fallback;
  return s.slice(0, max).replace(/[. ]+$/, '') || fallback;
}

function slugName(name) {
  return String(name || 'post')
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '') || 'post';
}

function safeHref(u) {
  return /^https?:\/\//i.test(String(u || '')) ? u : '#';
}

function isPublicHttpUrl(u) {
  let url;
  try {
    url = new URL(String(u || ''));
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  const host = url.hostname.toLowerCase();
  if (!host) return false;
  if (host === 'localhost' || host.endsWith('.localhost')) return false;
  if (host.startsWith('[')) return false;
  const m = host.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (a === 127 || a === 10 || a === 0) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    if (a === 169 && b === 254) return false;
  }
  return true;
}

module.exports = { safeName, slugName, safeHref, isPublicHttpUrl };
