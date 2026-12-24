/* eslint-disable no-restricted-globals */
// Minimal Web Push Service Worker for tuquet.com.
// Intentionally does NOT cache assets so Vite-SSG deploys never serve stale bundles.

const SITE_ORIGIN = 'https://tuquet.com'

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('push', (event) => {
  let payload = {
    title: 'Bài viết mới trên tuquet.com',
    body: 'Mở để đọc bài viết mới nhất.',
    url: `${SITE_ORIGIN}/posts`,
    tag: 'tuquet-new-post',
  }

  if (event.data) {
    try {
      const parsed = event.data.json()
      if (parsed && typeof parsed === 'object') {
        payload = {
          title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : payload.title,
          body: typeof parsed.body === 'string' ? parsed.body.trim() : payload.body,
          url: typeof parsed.url === 'string' ? parsed.url.trim() : payload.url,
          tag: typeof parsed.tag === 'string' && parsed.tag.trim() ? parsed.tag.trim() : payload.tag,
        }
      }
    }
    catch {
      const text = event.data.text()
      if (text)
        payload.body = text.slice(0, 200)
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/pwa-192x192.png?v=2',
      badge: '/favicon-32x32.png?v=2',
      tag: payload.tag,
      renotify: false,
      data: { url: payload.url },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const rawUrl = event.notification.data?.url
  let targetUrl = `${SITE_ORIGIN}/posts`

  if (typeof rawUrl === 'string' && rawUrl) {
    try {
      const parsed = new URL(rawUrl, SITE_ORIGIN)
      if (parsed.origin === SITE_ORIGIN || parsed.origin === self.location.origin)
        targetUrl = parsed.href
    }
    catch {
      // keep safe default
    }
  }

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client && client.url.startsWith(self.location.origin)) {
          return client.navigate(targetUrl).then(() => client.focus())
        }
      }
      return self.clients.openWindow(targetUrl)
    }),
  )
})
