import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { sendNotification, setVapidDetails } from 'web-push'

const BASE_URL = 'https://tuquet.com'
const POSTS_DIR = path.resolve(import.meta.dirname, '..', 'pages', 'posts')
const CONCURRENCY = 20

interface PushSubscriptionRow {
  endpoint: string
  p256dh: string
  auth: string
  lang: string
}

interface PostPayload {
  slug: string
  title: string
  description: string
  lang: string
  url: string
}

function parseArgs(argv: string[]) {
  const dryRun = argv.includes('--dry-run')
  const slugIdx = argv.indexOf('--slug')
  const forcedSlug = slugIdx !== -1 ? (argv[slugIdx + 1] || '').trim() : ''
  const beforeIdx = argv.indexOf('--before')
  const beforeSha = (beforeIdx !== -1 ? argv[beforeIdx + 1] : process.env.BEFORE_SHA) || ''
  return { dryRun, forcedSlug, beforeSha: beforeSha.trim() }
}

function isEligibleBlogPost(filePath: string): PostPayload | null {
  if (!fs.existsSync(filePath))
    return null
  const file = path.basename(filePath)
  if (!file.endsWith('.md') || file === 'index.md')
    return null
  const slug = file.replace(/\.md$/, '')
  const { data } = matter(fs.readFileSync(filePath, 'utf-8'))

  if (data.draft)
    return null

  const types = String(data.type || 'blog')
    .split('+')
    .map(t => t.trim().toLowerCase())
  if (!types.includes('blog'))
    return null

  if (!data.date)
    return null
  const publishedAt = new Date(data.date).getTime()
  if (Number.isNaN(publishedAt) || publishedAt > Date.now() + 60_000)
    return null

  return {
    slug,
    title: String(data.title || slug).trim(),
    description: String(data.description || '').trim(),
    lang: String(data.lang || 'vi').trim().toLowerCase(),
    url: `${BASE_URL}/posts/${slug}`,
  }
}

export function detectNewPosts(forcedSlug: string, beforeSha: string): PostPayload[] {
  if (forcedSlug) {
    const clean = forcedSlug.replace(/\.md$/, '')
    const post = isEligibleBlogPost(path.join(POSTS_DIR, `${clean}.md`))
    return post ? [post] : []
  }

  if (!beforeSha || /^0+$/.test(beforeSha))
    return []

  const output = execFileSync(
    'git',
    ['diff', '--name-only', '--diff-filter=A', `${beforeSha}..HEAD`, '--', 'pages/posts/*.md'],
    { encoding: 'utf-8', cwd: path.resolve(import.meta.dirname, '..') },
  )

  const posts: PostPayload[] = []
  for (const rel of output.split(/\r?\n/).map(s => s.trim()).filter(Boolean)) {
    const post = isEligibleBlogPost(path.resolve(import.meta.dirname, '..', rel))
    if (post)
      posts.push(post)
  }
  return posts
}

async function apiFetch<T>(apiUrl: string, token: string, subPath: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${apiUrl}${subPath}`, {
    ...init,
    headers: {
      'authorization': `Bearer ${token}`,
      'content-type': 'application/json',
      ...(init.headers || {}),
    },
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Push API ${init.method || 'GET'} ${subPath} failed (${res.status}): ${body.slice(0, 200)}`)
  }
  return res.json() as Promise<T>
}

async function runPool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
  let cursor = 0
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++
      await worker(items[idx])
    }
  })
  await Promise.all(runners)
}

async function main() {
  const { dryRun, forcedSlug, beforeSha } = parseArgs(process.argv.slice(2))
  const candidates = detectNewPosts(forcedSlug, beforeSha)

  if (!candidates.length) {
    console.log('[web-push] No new eligible blog posts detected.')
    return
  }

  console.log(`[web-push] Eligible posts (${candidates.length}): ${candidates.map(p => p.slug).join(', ')}`)
  if (dryRun) {
    console.log(JSON.stringify({ dryRun: true, posts: candidates }, null, 2))
    return
  }

  const apiUrl = (process.env.PUSH_API_URL || 'https://hooks.tuquet.com/web-push').replace(/\/+$/, '')
  const adminToken = process.env.PUSH_ADMIN_TOKEN || ''
  const publicKey = process.env.VAPID_PUBLIC_KEY || ''
  const privateKey = process.env.VAPID_PRIVATE_KEY || ''
  const subject = process.env.VAPID_SUBJECT || 'mailto:tunyk.93@gmail.com'

  if (!adminToken || !publicKey || !privateKey) {
    throw new Error('Missing required env vars: PUSH_ADMIN_TOKEN, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY')
  }

  setVapidDetails(subject, publicKey, privateKey)

  const { subscriptions } = await apiFetch<{ subscriptions: PushSubscriptionRow[] }>(
    apiUrl,
    adminToken,
    '/admin/subscriptions',
  )

  if (!subscriptions.length) {
    console.log('[web-push] Zero active subscriptions; recording posts as skipped.')
    for (const post of candidates) {
      await apiFetch(apiUrl, adminToken, '/admin/sent', {
        method: 'POST',
        body: JSON.stringify({ slug: post.slug, title: post.title, sentCount: 0 }),
      })
    }
    return
  }

  for (const post of candidates) {
    if (!forcedSlug) {
      const check = await apiFetch<{ sent: boolean }>(
        apiUrl,
        adminToken,
        `/admin/sent/${encodeURIComponent(post.slug)}`,
      )
      if (check.sent) {
        console.log(`[web-push] Skipping already-sent post: ${post.slug}`)
        continue
      }
    }

    const targets = subscriptions.filter(s => s.lang === 'all' || s.lang === post.lang)
    const payload = JSON.stringify({
      title: post.title,
      body: post.description || (post.lang === 'vi' ? 'Bài viết mới trên tuquet.com' : 'New article on tuquet.com'),
      url: post.url,
      tag: `post-${post.slug}`,
    })

    let sentCount = 0
    const deadEndpoints: string[] = []

    await runPool(targets, CONCURRENCY, async (sub) => {
      try {
        await sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          payload,
          { TTL: 86_400 },
        )
        sentCount++
      }
      catch (err: any) {
        const statusCode = err?.statusCode
        if (statusCode === 404 || statusCode === 410) {
          deadEndpoints.push(sub.endpoint)
        }
        else {
          console.warn(`[web-push] Delivery failed (${statusCode || 'unknown'}) for ${post.slug}`)
        }
      }
    })

    if (deadEndpoints.length) {
      for (let i = 0; i < deadEndpoints.length; i += 100) {
        await apiFetch(apiUrl, adminToken, '/admin/subscriptions', {
          method: 'DELETE',
          body: JSON.stringify({ endpoints: deadEndpoints.slice(i, i + 100) }),
        })
      }
      console.log(`[web-push] Pruned ${deadEndpoints.length} expired subscription(s).`)
    }

    await apiFetch(apiUrl, adminToken, '/admin/sent', {
      method: 'POST',
      body: JSON.stringify({ slug: post.slug, title: post.title, sentCount }),
    })

    console.log(`[web-push] Sent ${post.slug} to ${sentCount}/${targets.length} subscriber(s).`)
  }
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('notify-web-push.ts')) {
  main().catch((err) => {
    console.error('[web-push] Error:', err instanceof Error ? err.message : err)
    process.exit(1)
  })
}
