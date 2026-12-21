import type { AddressInfo } from 'node:net'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'
import { chromium } from 'playwright'

const DIST_DIR = path.resolve(process.cwd(), 'dist')
const OUT_DIR = path.join(DIST_DIR, 'cv')
const FONTS_DIR = path.resolve(process.cwd(), 'scripts/fonts/cv')

function buildStaticPdfFontCss(): string {
  const faces: Array<[string, string, number, 'normal' | 'italic']> = [
    ['RobotoPdf', 'Roboto-Regular.ttf', 400, 'normal'],
    ['RobotoPdf', 'Roboto-Italic.ttf', 400, 'italic'],
    ['RobotoPdf', 'Roboto-Medium.ttf', 500, 'normal'],
    ['RobotoPdf', 'Roboto-SemiBold.ttf', 600, 'normal'],
    ['RobotoPdf', 'Roboto-Bold.ttf', 700, 'normal'],
    ['JetBrainsMonoPdf', 'JetBrainsMono-Medium.ttf', 500, 'normal'],
  ]
  // Use static TrueType fonts instead of UnoCSS variable WOFF2 files.
  // Chromium Skia converts variable WOFF2 to Type3 fonts with broken kerning in PDFs.
  const rules = faces.map(([family, file, weight, style]) => {
    const data = fs.readFileSync(path.join(FONTS_DIR, file)).toString('base64')
    return `@font-face { font-family: '${family}'; font-style: ${style}; font-weight: ${weight}; src: url(data:font/ttf;base64,${data}) format('truetype'); }`
  })
  rules.push(
    `html, body, .cv-page, .cv-page *, .cv-page .prose { font-family: 'RobotoPdf', Arial, sans-serif !important; }`,
    `.cv-page .prose code { font-family: 'JetBrainsMonoPdf', monospace !important; }`,
  )
  return rules.join('\n')
}

const MIME_TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function startStaticServer(rootDir: string): Promise<{ server: http.Server, url: string }> {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1')
    let filePath = path.join(rootDir, decodeURIComponent(reqUrl.pathname))

    if (!filePath.startsWith(rootDir)) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      const indexHtml = path.join(filePath, 'index.html')
      const siblingHtml = `${filePath}.html`
      filePath = fs.existsSync(indexHtml) ? indexHtml : siblingHtml
    }
    else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
      const htmlCandidate = `${filePath}.html`
      if (fs.existsSync(htmlCandidate))
        filePath = htmlCandidate
    }

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404)
      res.end('Not found')
      return
    }

    const ext = path.extname(filePath).toLowerCase()
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
    fs.createReadStream(filePath).pipe(res)
  })

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as AddressInfo
      resolve({ server, url: `http://127.0.0.1:${addr.port}` })
    })
  })
}

async function generate() {
  if (!fs.existsSync(path.join(DIST_DIR, 'cv.html')))
    throw new Error('dist/cv.html not found. Run `pnpm build` first.')

  fs.mkdirSync(OUT_DIR, { recursive: true })
  const { server, url } = await startStaticServer(DIST_DIR)
  const executablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined
  const staticFontCss = buildStaticPdfFontCss()
  const browser = await chromium.launch({ headless: true, executablePath })

  try {
    const targets: Array<{ filename: string, lang: 'en' | 'vi', pageLabel: string }> = [
      { lang: 'en', filename: 'Nguyen_Dinh_Tu_CV_EN.pdf', pageLabel: 'Page' },
      { lang: 'vi', filename: 'Nguyen_Dinh_Tu_CV_VI.pdf', pageLabel: 'Trang' },
    ]

    for (const target of targets) {
      const context = await browser.newContext({
        colorScheme: 'light',
        viewport: { width: 1240, height: 1754 },
      })
      const page = await context.newPage()

      // Avoid hanging on external analytics requests in offline/CI builds.
      await page.route('**/*', (route) => {
        const reqUrl = route.request().url()
        if (reqUrl.startsWith(url) || reqUrl.startsWith('data:') || reqUrl.startsWith('blob:'))
          void route.continue()
        else
          void route.abort()
      })

      await page.goto(`${url}/cv?lang=${target.lang}`, { waitUntil: 'domcontentloaded' })
      await page.addStyleTag({ content: staticFontCss })
      await page.evaluate(async (lang) => {
        document.documentElement.classList.remove('dark')
        document.documentElement.dataset.lang = lang
        document.documentElement.lang = lang
        try {
          localStorage.setItem('vueuse-color-scheme', 'light')
          localStorage.setItem('tuquet-lang', lang)
        }
        catch {}
        await document.fonts.ready
      }, target.lang)
      await page.emulateMedia({ media: 'print' })
      await page.waitForTimeout(250)

      const loadedFonts = await page.evaluate(() =>
        [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family),
      )

      const outPath = path.join(OUT_DIR, target.filename)
      await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div></div>',
        footerTemplate: `
          <div style="box-sizing:border-box;width:100%;margin:0;padding:0 13mm;font-family:Arial,Helvetica,sans-serif;font-size:7pt;color:#71717a;display:flex;justify-content:space-between;align-items:center;">
            <span>Nguyen Dinh Tu &middot; tuquet.com/cv</span>
            <span>${target.pageLabel} <span class="pageNumber"></span> / <span class="totalPages"></span></span>
          </div>
        `,
        margin: {
          top: '11mm',
          right: '13mm',
          bottom: '13mm',
          left: '13mm',
        },
      })

      const bytes = fs.statSync(outPath).size
      const hasStaticRoboto = loadedFonts.some(f => f.includes('RobotoPdf'))
      console.log(`[cv-pdf] Generated ${target.filename} (${Math.round(bytes / 1024)} KB, staticRoboto=${hasStaticRoboto})`)

      await context.close()
    }
  }
  finally {
    await browser.close()
    server.close()
  }
}

void generate()
