const PREFIX = '/web-push'
const MAX_BODY_BYTES = 8 * 1024
const MAX_ENDPOINT_LEN = 2048
const MAX_KEY_LEN = 256
const MAX_SLUG_LEN = 200
const MAX_TITLE_LEN = 300
const ALLOWED_LANGS = new Set(['vi', 'en', 'all'])
const ALLOWED_ORIGINS = new Set(['https://tuquet.com', 'http://localhost:3333', 'http://127.0.0.1:3333'])

const ALLOWED_PUSH_HOSTS = new Set([
  'android.googleapis.com',
  'fcm.googleapis.com',
  'jmt17.google.com',
  'updates.push.services.mozilla.com',
  'updates-autopush.stage.mozaws.net',
  'updates-autopush.dev.mozaws.net',
  'web.push.apple.com',
])
const ALLOWED_PUSH_SUFFIXES = ['.push.apple.com', '.notify.windows.com']

function parseEndpoint(raw: string): URL | null {
  if (!raw || raw.length > MAX_ENDPOINT_LEN)
    return null
  try {
    return new URL(raw)
  }
  catch {
    return null
  }
}

function endpointHost(raw: string): string {
  return parseEndpoint(raw)?.hostname.toLowerCase() || '(invalid)'
}

function isAllowedPushEndpoint(raw: string): boolean {
  const parsed = parseEndpoint(raw)
  if (!parsed || parsed.protocol !== 'https:')
    return false
  if (parsed.port && parsed.port !== '443')
    return false
  if (parsed.username || parsed.password)
    return false
  const host = parsed.hostname.toLowerCase()
  return ALLOWED_PUSH_HOSTS.has(host)
    || ALLOWED_PUSH_SUFFIXES.some(suffix => host.endsWith(suffix))
}

function corsHeaders(request: Request): Headers {
  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'x-content-type-options': 'nosniff',
  })
  const origin = request.headers.get('origin') || ''
  if (ALLOWED_ORIGINS.has(origin)) {
    headers.set('access-control-allow-origin', origin)
    headers.set('access-control-allow-methods', 'GET, POST, DELETE, OPTIONS')
    headers.set('access-control-allow-headers', 'content-type, authorization')
    headers.set('vary', 'Origin')
  }
  return headers
}

function json(request: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders(request),
  })
}

async function verifyAdminToken(request: Request, expected: string | undefined): Promise<boolean> {
  if (!expected)
    return false
  const header = request.headers.get('authorization') || ''
  if (!header.startsWith('Bearer '))
    return false
  const provided = header.slice(7).trim()
  if (!provided)
    return false
  const encoder = new TextEncoder()
  const [providedHash, expectedHash] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(provided)),
    crypto.subtle.digest('SHA-256', encoder.encode(expected)),
  ])
  return crypto.subtle.timingSafeEqual(providedHash, expectedHash)
}

async function readBoundedJson(request: Request): Promise<Record<string, unknown> | null> {
  const len = Number(request.headers.get('content-length') || 0)
  if (len > MAX_BODY_BYTES)
    return null
  const text = await request.text()
  if (text.length > MAX_BODY_BYTES)
    return null
  try {
    const parsed: unknown = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
      return null
    return parsed as Record<string, unknown>
  }
  catch {
    return null
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const rawPath = url.pathname.replace(/\/+$/, '') || '/'
    const path = rawPath.startsWith(PREFIX) ? (rawPath.slice(PREFIX.length) || '/') : rawPath

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) })
    }

    try {
      if (path === '/health' && request.method === 'GET') {
        return json(request, { ok: true, service: 'tuquet-web-push' })
      }

      if (path === '/subscribe' && request.method === 'POST') {
        const body = await readBoundedJson(request)
        if (!body) {
          console.warn(JSON.stringify({ event: 'web_push_subscribe_rejected', reason: 'invalid_json' }))
          return json(request, { error: 'Invalid JSON payload' }, 400)
        }

        const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : ''
        const keys = body.keys && typeof body.keys === 'object' ? (body.keys as Record<string, unknown>) : null
        const p256dh = typeof keys?.p256dh === 'string' ? keys.p256dh.trim() : ''
        const auth = typeof keys?.auth === 'string' ? keys.auth.trim() : ''
        const rawLang = typeof body.lang === 'string' ? body.lang.trim().toLowerCase() : 'all'
        const lang = ALLOWED_LANGS.has(rawLang) ? rawLang : 'all'

        if (!isAllowedPushEndpoint(endpoint)) {
          console.warn(JSON.stringify({ event: 'web_push_subscribe_rejected', reason: 'unsupported_endpoint', host: endpointHost(endpoint) }))
          return json(request, { error: 'Unsupported or invalid push endpoint' }, 400)
        }
        if (!p256dh || p256dh.length > MAX_KEY_LEN || !auth || auth.length > MAX_KEY_LEN) {
          console.warn(JSON.stringify({ event: 'web_push_subscribe_rejected', reason: 'invalid_keys', host: endpointHost(endpoint) }))
          return json(request, { error: 'Invalid subscription keys' }, 400)
        }

        await env.DB.prepare(
          `INSERT INTO push_subscriptions (endpoint, p256dh, auth, lang, updated_at)
           VALUES (?1, ?2, ?3, ?4, datetime('now'))
           ON CONFLICT(endpoint) DO UPDATE SET
             p256dh = excluded.p256dh,
             auth = excluded.auth,
             lang = excluded.lang,
             updated_at = datetime('now')`,
        ).bind(endpoint, p256dh, auth, lang).run()

        console.log(JSON.stringify({ event: 'web_push_subscribed', lang }))
        return json(request, { ok: true }, 201)
      }

      if (path === '/unsubscribe' && request.method === 'POST') {
        const body = await readBoundedJson(request)
        const endpoint = typeof body?.endpoint === 'string' ? body.endpoint.trim() : ''
        if (!endpoint || endpoint.length > MAX_ENDPOINT_LEN)
          return json(request, { error: 'Invalid endpoint' }, 400)

        await env.DB.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?1').bind(endpoint).run()
        console.log(JSON.stringify({ event: 'web_push_unsubscribed' }))
        return json(request, { ok: true })
      }

      if (path.startsWith('/admin/')) {
        const authorized = await verifyAdminToken(request, env.PUSH_ADMIN_TOKEN)
        if (!authorized)
          return json(request, { error: 'Unauthorized' }, 401)

        if (path === '/admin/subscriptions' && request.method === 'GET') {
          const { results } = await env.DB.prepare(
            'SELECT endpoint, p256dh, auth, lang FROM push_subscriptions ORDER BY id ASC',
          ).all<{ endpoint: string, p256dh: string, auth: string, lang: string }>()
          return json(request, { subscriptions: results })
        }

        if (path === '/admin/subscriptions' && request.method === 'DELETE') {
          const body = await readBoundedJson(request)
          const rawEndpoints = Array.isArray(body?.endpoints) ? body.endpoints : []
          const endpoints = rawEndpoints
            .filter((e): e is string => typeof e === 'string' && e.length > 0 && e.length <= MAX_ENDPOINT_LEN)
            .slice(0, 100)
          if (!endpoints.length)
            return json(request, { deleted: 0 })

          const stmt = env.DB.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?1')
          await env.DB.batch(endpoints.map(ep => stmt.bind(ep)))
          console.log(JSON.stringify({ event: 'web_push_pruned', count: endpoints.length }))
          return json(request, { deleted: endpoints.length })
        }

        if (path.startsWith('/admin/sent/') && request.method === 'GET') {
          const slug = decodeURIComponent(path.slice('/admin/sent/'.length)).trim()
          if (!slug || slug.length > MAX_SLUG_LEN)
            return json(request, { error: 'Invalid slug' }, 400)
          const row = await env.DB.prepare('SELECT slug, sent_count, sent_at FROM sent_posts WHERE slug = ?1')
            .bind(slug)
            .first<{ slug: string, sent_count: number, sent_at: string }>()
          return json(request, { sent: Boolean(row), record: row || null })
        }

        if (path === '/admin/sent' && request.method === 'POST') {
          const body = await readBoundedJson(request)
          const slug = typeof body?.slug === 'string' ? body.slug.trim() : ''
          const title = typeof body?.title === 'string' ? body.title.trim() : slug
          const sentCount = typeof body?.sentCount === 'number' && Number.isFinite(body.sentCount)
            ? Math.max(0, Math.floor(body.sentCount))
            : 0
          if (!slug || slug.length > MAX_SLUG_LEN || title.length > MAX_TITLE_LEN)
            return json(request, { error: 'Invalid sent record' }, 400)

          await env.DB.prepare(
            `INSERT INTO sent_posts (slug, title, sent_count, sent_at)
             VALUES (?1, ?2, ?3, datetime('now'))
             ON CONFLICT(slug) DO UPDATE SET
               sent_count = excluded.sent_count,
               sent_at = datetime('now')`,
          ).bind(slug, title, sentCount).run()
          console.log(JSON.stringify({ event: 'web_push_post_recorded', slug, sentCount }))
          return json(request, { ok: true }, 201)
        }
      }

      return json(request, { error: 'Not found' }, 404)
    }
    catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      console.error(JSON.stringify({ event: 'web_push_error', path, message }))
      return json(request, { error: 'Internal server error' }, 500)
    }
  },
} satisfies ExportedHandler<Env>
