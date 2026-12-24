import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { chromium } from 'playwright'

const ROOT_DIR = path.resolve(import.meta.dirname, '..')
const POSTS_DIR = path.join(ROOT_DIR, 'pages', 'posts')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

const avatarB64 = fs.readFileSync(path.join(PUBLIC_DIR, 'avatar.jpg')).toString('base64')
const avatarSrc = `data:image/jpeg;base64,${avatarB64}`

const COMMON_CSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    background: #fafafa;
    color: #18181b;
    font-family: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
    padding: 58px 72px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .frame {
    position: absolute;
    inset: 22px;
    border: 1px solid #e4e4e7;
    border-radius: 16px;
    background: #ffffff;
    pointer-events: none;
  }
  .grid {
    position: absolute;
    inset: 22px;
    border-radius: 16px;
    background-image:
      linear-gradient(to right, rgba(24, 24, 27, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(24, 24, 27, 0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }
  .wrap {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .kicker {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid #e4e4e7;
    background: #fafafa;
    color: #52525b;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .kicker-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #18181b;
  }
  .domain {
    font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
    font-size: 18px;
    color: #71717a;
  }
  .middle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 48px;
  }
  .text-col { flex: 1; min-width: 0; }
  h1 {
    font-weight: 700;
    line-height: 1.16;
    letter-spacing: -0.03em;
    color: #09090b;
    margin-bottom: 18px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .sub {
    font-size: 22px;
    line-height: 1.48;
    color: #52525b;
    max-width: 960px;
    font-weight: 400;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 22px;
    border-top: 1px solid #e4e4e7;
  }
  .author { display: flex; align-items: center; gap: 14px; }
  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 11px;
    object-fit: cover;
    object-position: top;
    filter: grayscale(100%) contrast(1.05);
    border: 1px solid #e4e4e7;
  }
  .author-name { font-size: 17px; font-weight: 600; color: #18181b; }
  .author-role { font-size: 14px; color: #71717a; }
  .meta-pill {
    font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
    font-size: 14px;
    color: #52525b;
    padding: 6px 12px;
    border-radius: 8px;
    background: #f4f4f5;
    border: 1px solid #e4e4e7;
  }
`

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function titleFontSize(text) {
  const len = text.length
  if (len <= 32) return 56
  if (len <= 55) return 46
  if (len <= 85) return 40
  return 34
}

function formatIsoDate(dateVal) {
  if (!dateVal) return ''
  const d = new Date(dateVal)
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10)
}

function buildHtml({ kicker, title, sub, meta }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <style>${COMMON_CSS}</style>
</head>
<body>
  <div class="frame"></div>
  <div class="grid"></div>
  <div class="wrap">
    <div class="top">
      <div class="kicker"><span class="kicker-dot"></span>${esc(kicker)}</div>
      <div class="domain">tuquet.com</div>
    </div>
    <div class="middle">
      <div class="text-col">
        <h1 style="font-size:${titleFontSize(title)}px">${esc(title)}</h1>
        ${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
      </div>
    </div>
    <div class="bottom">
      <div class="author">
        <img class="avatar" src="${avatarSrc}" alt="Nguyen Dinh Tu" />
        <div>
          <div class="author-name">Nguyen Dinh Tu</div>
          <div class="author-role">Technical Leader · Software Architect</div>
        </div>
      </div>
      <div class="meta-pill">${esc(meta)}</div>
    </div>
  </div>
</body>
</html>`
}

async function launchBrowser() {
  try {
    return await chromium.launch()
  }
  catch {
    return await chromium.launch({ channel: 'msedge' })
  }
}

function collectTargets() {
  const targets = []
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md') && f !== 'index.md').sort()

  for (const file of files) {
    const slug = file.replace(/\.md$/, '')
    const customPublicOg = path.join(PUBLIC_DIR, 'posts', slug, 'og.png')
    if (fs.existsSync(customPublicOg))
      continue

    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8')
    const { data } = matter(raw)
    if (data.draft)
      continue

    const typeLabel = String(data.type || 'blog').toLowerCase().includes('note') ? 'Note' : 'Engineering Note'
    const dateStr = formatIsoDate(data.date)
    const durationStr = data.duration ? String(data.duration) : ''
    const kicker = [typeLabel, dateStr].filter(Boolean).join(' · ')
    const meta = [durationStr ? `${durationStr} read` : '', data.lang === 'vi' ? 'Tiếng Việt' : 'English'].filter(Boolean).join(' · ') || 'tuquet.com/posts'

    targets.push({
      slug,
      out: path.join(DIST_DIR, 'posts', slug, 'og.png'),
      kicker,
      title: String(data.title || slug).trim(),
      sub: String(data.description || '').trim(),
      meta,
    })
  }
  return targets
}

const start = Date.now()
const targets = collectTargets()
if (!targets.length) {
  console.log('[OG] All posts already have custom og.png overrides.')
  process.exit(0)
}

const browser = await launchBrowser()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  for (const t of targets) {
    fs.mkdirSync(path.dirname(t.out), { recursive: true })
    await page.setContent(buildHtml(t), { waitUntil: 'load' })
    await page.screenshot({ path: t.out, type: 'png' })
    console.log(`[OG] Rendered dist/posts/${t.slug}/og.png (${fs.statSync(t.out).size} bytes)`)
  }
  console.log(`[OG] Done: ${targets.length} thumbnails in ${((Date.now() - start) / 1000).toFixed(2)}s`)
}
finally {
  await browser.close()
}
