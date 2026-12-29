// The public landing page and the private console share one Next.js deployment.
// The unusual path is a bookmark, not an authentication control.
export const ADMIN_PATH = '/sb-console-7k4m'

export function adminBackendOrigin(value = process.env.ADMIN_BACKEND_ORIGIN || 'https://securabox-backend-1.onrender.com') {
  const parsed = new URL(value)
  const localDevelopment = process.env.NODE_ENV !== 'production' && parsed.protocol === 'http:' &&
    ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname)
  if ((parsed.protocol !== 'https:' && !localDevelopment) || parsed.username || parsed.password ||
      (parsed.pathname !== '/' && parsed.pathname !== '') || parsed.search || parsed.hash) {
    throw new Error('ADMIN_BACKEND_ORIGIN must be an HTTPS origin without credentials or a path.')
  }
  return parsed.origin
}

export function adminRewrites() {
  return [
    { source: ADMIN_PATH, destination: `${ADMIN_PATH}/index.html` },
  ]
}

export function adminBackendUrl(segments, search = '') {
  if (!segments.length || segments.some(segment => !/^[a-z0-9_-]+$/i.test(segment))) {
    throw new Error('Invalid administrator API path.')
  }
  return new URL(`/dashboard-api/${segments.join('/')}/${search}`, adminBackendOrigin())
}

export function adminHeaders() {
  const headers = [
    { key: 'Cache-Control', value: 'private, no-store' },
    { key: 'CDN-Cache-Control', value: 'no-store' },
    { key: 'Vercel-CDN-Cache-Control', value: 'no-store' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'same-origin' },
    { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" },
  ]
  return [{ source: `${ADMIN_PATH}/:path*`, headers }, { source: '/api/admin/:path*', headers }]
}
