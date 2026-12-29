import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { ADMIN_PATH, adminBackendOrigin, adminBackendUrl, adminRewrites, adminHeaders } from '../lib/admin-routing.mjs'
import { adminApiUrl, escapeHtml, httpErrorText } from '../public/sb-console-7k4m/lib.js'
import nextConfig from '../next.config.mjs'

test('console assets resolve under the private path without changing the landing page', async () => {
  const html = await readFile(new URL(`../public${ADMIN_PATH}/index.html`, import.meta.url), 'utf8')
  for (const name of ['favicon.svg', 'styles.css', 'app.js']) {
    assert.ok(html.includes(`${ADMIN_PATH}/${name}`))
  }
  assert.match(html, /noindex,nofollow,noarchive/)
  const css = await readFile(new URL(`../public${ADMIN_PATH}/styles.css`, import.meta.url), 'utf8')
  assert.ok(css.includes("url('./tokens.css')"))
  assert.ok(!css.includes("url('/tokens.css')"))
  const routes = adminRewrites()
  assert.deepEqual(routes[0], { source: ADMIN_PATH, destination: `${ADMIN_PATH}/index.html` })
  assert.ok(routes.every(route => !['/', '/privacy', '/terms', '/delete-account'].includes(route.source)))
})

test('API paths preserve query strings and supply Django trailing slashes at the proxy', () => {
  assert.equal(adminApiUrl('session/'), '/api/admin/session')
  assert.equal(adminApiUrl('users/?page=2&q=member'), '/api/admin/users?page=2&q=member')
  assert.equal(adminApiUrl('users/42/action/'), '/api/admin/users/42/action')
  const url = adminBackendUrl(['users', '42', 'action'], '?page=2')
  assert.equal(url.pathname, '/dashboard-api/users/42/action/')
  assert.equal(url.search, '?page=2')
  assert.throws(() => adminBackendUrl(['..', 'admin']))
  assert.throws(() => adminBackendUrl(['https://other.example']))
})

test('security headers are scoped to console and API, including no-store and noindex', async () => {
  const config = nextConfig('phase-production-build')
  const routes = await config.rewrites()
  assert.deepEqual(routes.beforeFiles, adminRewrites())
  assert.equal(config.distDir, '.next')
  for (const entry of await config.headers()) {
    assert.ok(entry.source.startsWith(ADMIN_PATH) || entry.source.startsWith('/api/admin/'))
    const headers = Object.fromEntries(entry.headers.map(h => [h.key, h.value]))
    assert.equal(headers['X-Frame-Options'], 'DENY')
    assert.match(headers['X-Robots-Tag'], /noindex/)
    assert.match(headers['Cache-Control'], /no-store/)
    assert.match(headers['Content-Security-Policy'], /frame-ancestors 'none'/)
  }
  assert.equal(adminHeaders().length, 2)
})

test('backend configuration rejects credentials and unexpected paths', () => {
  assert.equal(adminBackendOrigin('https://backend.example/'), 'https://backend.example')
  for (const value of ['https://user:password@backend.example', 'https://backend.example/path', 'https://backend.example/?token=x', 'http://remote.example']) {
    assert.throws(() => adminBackendOrigin(value))
  }
})

test('untrusted API data is escaped and security failures stay explicit', () => {
  assert.equal(escapeHtml('<img src=x>'), '&lt;img src=x&gt;')
  assert.match(httpErrorText(403, null), /HTTPS dashboard/)
  assert.equal(httpErrorText(403, { detail: 'Administrator sign-in required.' }), 'Administrator sign-in required.')
})
