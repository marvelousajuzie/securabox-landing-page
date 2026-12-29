import { adminBackendUrl, adminHeaders } from '../../../../lib/admin-routing.mjs'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ path: string[] }> }

function privateHeaders() {
  return new Headers(adminHeaders()[0].headers.map(({ key, value }: { key: string; value: string }) => [key, value]))
}

function failure(detail: string, status: number) {
  const headers = privateHeaders()
  headers.set('Content-Type', 'application/json')
  return new Response(JSON.stringify({ detail }), { status, headers })
}

async function proxy(request: Request, context: Context) {
  const { path } = await context.params
  let target: URL
  try {
    target = adminBackendUrl(path, new URL(request.url).search)
  } catch {
    return failure('Administrator API configuration or path is invalid.', 400)
  }

  // Forward only the headers needed for the existing cookie/CSRF login flow.
  // Preserve the real browser Origin; never forge a trusted backend Origin.
  const outgoing = new Headers({ Accept: 'application/json' })
  for (const name of ['content-type', 'cookie', 'x-csrftoken', 'origin', 'referer']) {
    const value = request.headers.get(name)
    if (value) outgoing.set(name, value)
  }

  let body: Uint8Array | undefined
  if (request.method === 'POST' && request.body) {
    const reader = request.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        size += value.length
        if (size > 1024 * 1024) {
          await reader.cancel()
          return failure('Request is too large.', 413)
        }
        chunks.push(value)
      }
    } catch {
      return failure('Could not read the request.', 400)
    }
    body = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.length }
  }

  try {
    const response = await fetch(target, {
      method: request.method, headers: outgoing, body,
      cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(30000),
    })
    if (response.status >= 300 && response.status < 400) {
      await response.body?.cancel()
      return failure('The backend redirected this request. Check its configured HTTPS address.', 502)
    }
    const headers = privateHeaders()
    headers.set('Content-Type', response.headers.get('content-type') || 'application/json')
    if (response.headers.has('retry-after')) headers.set('Retry-After', response.headers.get('retry-after')!)
    for (const cookie of response.headers.getSetCookie()) headers.append('Set-Cookie', cookie)
    return new Response(response.body, { status: response.status, headers })
  } catch {
    return failure('The SecuraBox backend is temporarily unavailable. Please try again shortly.', 502)
  }
}

export const GET = proxy
export const POST = proxy
