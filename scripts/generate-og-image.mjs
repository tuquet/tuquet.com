import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT_DIR = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')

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
  .text-col {
    flex: 1;
    min-width: 0;
  }
  h1 {
    font-size: 50px;
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.03em;
    color: #09090b;
    margin-bottom: 18px;
  }
  h1.site-name {
    font-size: 62px;
    margin-bottom: 14px;
  }
  .sub {
    font-size: 22px;
    line-height: 1.48;
    color: #52525b;
    max-width: 680px;
    font-weight: 400;
  }
  .sub.wide { max-width: 820px; }
  .motif {
    width: 280px;
    height: 240px;
    border-radius: 14px;
    border: 1px solid #e4e4e7;
    background: #fafafa;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 22px;
    border-top: 1px solid #e4e4e7;
  }
  .author {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 11px;
    object-fit: cover;
    object-position: top;
    filter: grayscale(100%) contrast(1.05);
    border: 1px solid #e4e4e7;
  }
  .author-name {
    font-size: 17px;
    font-weight: 600;
    color: #18181b;
  }
  .author-role {
    font-size: 14px;
    color: #71717a;
  }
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

function buildHtml({ kicker, title, sub, meta, motifSvg, isHome = false }) {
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
      <div class="kicker"><span class="kicker-dot"></span>${kicker}</div>
      <div class="domain">tuquet.com</div>
    </div>
    <div class="middle">
      <div class="text-col">
        <h1 class="${isHome ? 'site-name' : ''}">${title}</h1>
        <p class="sub ${isHome ? 'wide' : ''}">${sub}</p>
      </div>
      ${motifSvg ? `<div class="motif">${motifSvg}</div>` : ''}
    </div>
    <div class="bottom">
      <div class="author">
        <img class="avatar" src="${avatarSrc}" alt="Nguyen Dinh Tu" />
        <div>
          <div class="author-name">Nguyen Dinh Tu</div>
          <div class="author-role">Technical Leader · Software Architect</div>
        </div>
      </div>
      <div class="meta-pill">${meta}</div>
    </div>
  </div>
</body>
</html>`
}

const TARGETS = [
  {
    out: path.join(PUBLIC_DIR, 'og.png'),
    kicker: 'Engineering & Systems',
    title: 'Nguyen Dinh Tu',
    sub: 'Software Architect building real-time telemetry platforms, local-first Rust/Tauri tooling, and practical engineering notes.',
    meta: 'Projects · Lab · Skills · Writing',
    isHome: true,
    motifSvg: '',
  },
  {
    out: path.join(PUBLIC_DIR, 'posts/ban-do-giai-phau-database-engine/og.png'),
    kicker: 'Database Engine · Series',
    title: 'Bản đồ giải phẫu<br/>mọi loại Database',
    sub: '5 câu hỏi vật lý để đọc vị mọi DB: xếp byte trên đĩa, ghi, cache, đọc và đánh đổi.',
    meta: 'Kèm sơ đồ tương tác 7 tab',
    motifSvg: `<svg viewBox="0 0 240 200" width="232" height="194" fill="none" stroke="#18181b" stroke-width="1.6">
      <rect x="20" y="16" width="200" height="36" rx="7" fill="#18181b"/>
      <text x="120" y="39" text-anchor="middle" font-family="monospace" font-size="13" fill="#fafafa" stroke="none">RAM / PageCache</text>
      <path d="M120 52 V74" stroke-dasharray="4 3" stroke="#71717a"/>
      <rect x="20" y="76" width="58" height="92" rx="6" fill="#ffffff"/>
      <rect x="91" y="76" width="58" height="92" rx="6" fill="#f4f4f5"/>
      <rect x="162" y="76" width="58" height="92" rx="6" fill="#ffffff"/>
      <line x1="20" y1="106" x2="78" y2="106" stroke="#d4d4d8"/>
      <line x1="20" y1="136" x2="78" y2="136" stroke="#d4d4d8"/>
      <line x1="91" y1="106" x2="149" y2="106" stroke="#d4d4d8"/>
      <line x1="91" y1="136" x2="149" y2="136" stroke="#d4d4d8"/>
      <line x1="162" y1="106" x2="220" y2="106" stroke="#d4d4d8"/>
      <line x1="162" y1="136" x2="220" y2="136" stroke="#d4d4d8"/>
      <text x="49" y="187" text-anchor="middle" font-family="monospace" font-size="11" fill="#71717a" stroke="none">Row</text>
      <text x="120" y="187" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Column</text>
      <text x="191" y="187" text-anchor="middle" font-family="monospace" font-size="11" fill="#71717a" stroke="none">Index</text>
    </svg>`,
  },
  {
    out: path.join(PUBLIC_DIR, 'posts/ban-do-giai-phau-he-thong-backend/og.png'),
    kicker: 'Backend Systems · Series',
    title: 'Bản đồ giải phẫu<br/>hệ thống Backend',
    sub: 'Từ request, epoll và connection pool tới hàng đợi và khả năng chịu lỗi ở tải cao.',
    meta: 'Kèm sơ đồ tương tác 7 tab',
    motifSvg: `<svg viewBox="0 0 240 200" width="232" height="194" fill="none" stroke="#18181b" stroke-width="1.6">
      <rect x="14" y="78" width="52" height="44" rx="7" fill="#ffffff"/>
      <text x="40" y="105" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">REQ</text>
      <path d="M66 100 H88"/>
      <rect x="90" y="64" width="60" height="72" rx="7" fill="#18181b"/>
      <text x="120" y="96" text-anchor="middle" font-family="monospace" font-size="11" fill="#fafafa" stroke="none">epoll</text>
      <text x="120" y="114" text-anchor="middle" font-family="monospace" font-size="10" fill="#a1a1aa" stroke="none">M:N</text>
      <path d="M150 84 L176 42 M150 100 H176 M150 116 L176 158" stroke="#71717a"/>
      <rect x="176" y="22" width="50" height="36" rx="6" fill="#f4f4f5"/>
      <rect x="176" y="82" width="50" height="36" rx="6" fill="#ffffff"/>
      <rect x="176" y="142" width="50" height="36" rx="6" fill="#ffffff"/>
      <text x="201" y="45" text-anchor="middle" font-family="monospace" font-size="10" fill="#18181b" stroke="none">Cache</text>
      <text x="201" y="105" text-anchor="middle" font-family="monospace" font-size="10" fill="#18181b" stroke="none">Queue</text>
      <text x="201" y="165" text-anchor="middle" font-family="monospace" font-size="10" fill="#18181b" stroke="none">DB</text>
    </svg>`,
  },
  {
    out: path.join(PUBLIC_DIR, 'posts/ban-do-giai-phau-frontend-browser-engine/og.png'),
    kicker: 'Frontend & Browser · Series',
    title: 'Bản đồ giải phẫu<br/>Frontend &amp; 60fps',
    sub: 'Gỡ rối DOM, 16.6ms mỗi frame, Event Loop và ranh giới chọn CSR, SSR hay SSG.',
    meta: 'Kèm sơ đồ tương tác 7 tab',
    motifSvg: `<svg viewBox="0 0 240 200" width="232" height="194" fill="none" stroke="#18181b" stroke-width="1.6">
      <rect x="18" y="24" width="204" height="28" rx="6" fill="#f4f4f5"/>
      <rect x="18" y="24" width="64" height="28" rx="6" fill="#18181b"/>
      <text x="50" y="43" text-anchor="middle" font-family="monospace" font-size="10" fill="#fafafa" stroke="none">JS</text>
      <text x="150" y="43" text-anchor="middle" font-family="monospace" font-size="10" fill="#71717a" stroke="none">16.6ms budget</text>
      <rect x="18" y="68" width="120" height="24" rx="5" fill="#ffffff"/>
      <text x="78" y="84" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Style / DOM</text>
      <rect x="44" y="104" width="120" height="24" rx="5" fill="#f4f4f5"/>
      <text x="104" y="120" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Layout / Paint</text>
      <rect x="78" y="140" width="144" height="30" rx="6" fill="#18181b"/>
      <text x="150" y="159" text-anchor="middle" font-family="monospace" font-size="11" fill="#fafafa" stroke="none">GPU Composite</text>
    </svg>`,
  },
  {
    out: path.join(PUBLIC_DIR, 'posts/ban-do-giai-phau-ha-tang-linux-docker-k8s/og.png'),
    kicker: 'Infrastructure · Series',
    title: 'Bản đồ giải phẫu<br/>Linux, Docker &amp; K8s',
    sub: 'Hiểu sâu OverlayFS, cgroups v2, OOM 137 và Control Loop trước khi viết YAML.',
    meta: 'Kèm sơ đồ tương tác 7 tab',
    motifSvg: `<svg viewBox="0 0 240 200" width="232" height="194" fill="none" stroke="#18181b" stroke-width="1.6">
      <rect x="26" y="20" width="188" height="32" rx="6" fill="#ffffff"/>
      <text x="120" y="40" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Pod / Container</text>
      <rect x="26" y="64" width="188" height="32" rx="6" fill="#f4f4f5"/>
      <text x="120" y="84" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">OverlayFS Layers</text>
      <rect x="26" y="108" width="188" height="32" rx="6" fill="#ffffff"/>
      <text x="120" y="128" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">cgroups · Namespaces</text>
      <rect x="26" y="152" width="188" height="32" rx="6" fill="#18181b"/>
      <text x="120" y="172" text-anchor="middle" font-family="monospace" font-size="11" fill="#fafafa" stroke="none">Linux Kernel</text>
    </svg>`,
  },
  {
    out: path.join(PUBLIC_DIR, 'posts/ban-do-giai-phau-ai-agent-harness/og.png'),
    kicker: 'AI Agent & Harness · Series',
    title: 'Bản đồ giải phẫu<br/>AI Agent &amp; Harness',
    sub: 'Context Window, KV Cache, RAG và vòng lặp tool an toàn cho hệ thống AI thực tế.',
    meta: 'Kèm sơ đồ tương tác 7 tab',
    motifSvg: `<svg viewBox="0 0 240 200" width="232" height="194" fill="none" stroke="#18181b" stroke-width="1.6">
      <rect x="22" y="20" width="196" height="34" rx="7" fill="#f4f4f5"/>
      <rect x="22" y="20" width="112" height="34" rx="7" fill="#18181b"/>
      <text x="78" y="42" text-anchor="middle" font-family="monospace" font-size="11" fill="#fafafa" stroke="none">KV Cache</text>
      <text x="176" y="42" text-anchor="middle" font-family="monospace" font-size="10" fill="#52525b" stroke="none">Context</text>
      <rect x="34" y="84" width="76" height="44" rx="7" fill="#ffffff"/>
      <text x="72" y="110" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Think</text>
      <rect x="130" y="84" width="76" height="44" rx="7" fill="#ffffff"/>
      <text x="168" y="110" text-anchor="middle" font-family="monospace" font-size="11" fill="#18181b" stroke="none">Tools</text>
      <path d="M110 100 H130 M168 128 V158 H72 V128" stroke="#71717a"/>
      <rect x="86" y="144" width="68" height="28" rx="6" fill="#18181b"/>
      <text x="120" y="162" text-anchor="middle" font-family="monospace" font-size="10" fill="#fafafa" stroke="none">Verify</text>
    </svg>`,
  },
]

const browser = await chromium.launch({ channel: 'msedge' })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  for (const t of TARGETS) {
    fs.mkdirSync(path.dirname(t.out), { recursive: true })
    await page.setContent(buildHtml(t), { waitUntil: 'load' })
    await page.screenshot({ path: t.out, type: 'png' })
    console.log(`Rendered ${path.relative(ROOT_DIR, t.out)} (${fs.statSync(t.out).size} bytes)`)
  }
}
finally {
  await browser.close()
}
