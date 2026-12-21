/**
 * Client-side A4 CV PDF exporter.
 * Reads `.cv-page .prose` DOM (`pages/cv/index.md` SSOT) and delegates vector PDF layout to `PdfDocBuilder`.
 */

import type { PdfTableData, TextRun } from './pdfWriter'

import {
  estimateTextWidth,
  MARGIN_X,
  normalizeForPdf,
  PAGE_W,
  PdfDocBuilder,
} from './pdfWriter'

function isElementExcluded(el: HTMLElement, forceLang?: 'en'): boolean {
  if (el.classList.contains('header-anchor') || el.classList.contains('print:hidden'))
    return true
  if (forceLang === 'en') {
    if (el.classList.contains('lang-vi') || el.classList.contains('home-lang-vi'))
      return true
    if (el.classList.contains('lang-en') || el.classList.contains('home-lang-en'))
      return false
  }
  return window.getComputedStyle(el).display === 'none'
}

function extractVisibleText(node: Node, forceLang?: 'en'): string {
  if (node.nodeType === Node.TEXT_NODE)
    return node.textContent || ''
  if (node.nodeType !== Node.ELEMENT_NODE)
    return ''
  const el = node as HTMLElement
  if (isElementExcluded(el, forceLang))
    return ''
  let out = ''
  for (const child of Array.from(el.childNodes))
    out += extractVisibleText(child, forceLang)
  return out
}

function resolvePdfHref(raw: string | null): string | undefined {
  const trimmed = (raw || '').trim()
  if (!trimmed || trimmed.startsWith('#'))
    return undefined
  if (trimmed.startsWith('/'))
    return `https://tuquet.com${trimmed}`
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed))
    return trimmed
  return undefined
}

function extractRuns(node: Node, state: { bold?: boolean, italic?: boolean, muted?: boolean, href?: string, forceLang?: 'en' } = {}): TextRun[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const txt = node.textContent || ''
    return txt ? [{ text: txt, bold: state.bold, italic: state.italic, muted: state.muted, href: state.href }] : []
  }
  if (node.nodeType !== Node.ELEMENT_NODE)
    return []

  const el = node as HTMLElement
  if (isElementExcluded(el, state.forceLang))
    return []

  const tag = el.tagName.toLowerCase()
  const nextHref = tag === 'a' ? (resolvePdfHref(el.getAttribute('href')) ?? state.href) : state.href
  const nextState = {
    bold: state.bold || tag === 'strong' || tag === 'b',
    italic: state.italic || tag === 'em' || tag === 'i',
    muted: tag === 'strong' || tag === 'b' ? false : state.muted,
    href: nextHref,
    forceLang: state.forceLang,
  }

  const runs: TextRun[] = []
  for (const child of Array.from(el.childNodes))
    runs.push(...extractRuns(child, nextState))
  return runs
}

function extractTableData(tableEl: HTMLTableElement, forceLang?: 'en'): PdfTableData {
  const headers = Array.from(tableEl.querySelectorAll('thead th')).map(th =>
    normalizeForPdf(extractVisibleText(th, forceLang)).trim(),
  )
  const rows = Array.from(tableEl.querySelectorAll('tbody tr')).map(tr =>
    Array.from(tr.querySelectorAll('td')).map(td => extractRuns(td, { forceLang })),
  )
  return { headers, rows }
}

export function generateAndDownloadCvPdf(filename = 'Nguyen_Dinh_Tu_CV.pdf', options: { forceLang?: 'en' } = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined')
    return

  const prose = document.querySelector('article.cv-page .prose')
  if (!prose)
    return

  const forceLang = options.forceLang
  const doc = new PdfDocBuilder()

  const headerTop = prose.querySelector('.cv-header-top')
  const name = headerTop?.querySelector('strong')?.textContent?.trim() || 'Nguyen Dinh Tu'
  const nickname = headerTop?.querySelector('.profile-nickname')?.textContent?.trim() || '(Nguyen Dinh Tu)'
  const role = headerTop?.querySelector('.cv-role-badge')?.textContent?.trim() || 'Software Engineer & Architect'

  const nameRuns: TextRun[] = [
    { text: `${name} `, bold: true },
    { text: nickname, muted: true },
  ]
  doc.ensureSpace(22)
  doc.moveDown(16)
  const nameY = doc.y
  doc.drawRunsLine(nameRuns, MARGIN_X, nameY, 16, '0.04 0.04 0.05')
  const roleW = estimateTextWidth(role, 9.2, false)
  doc.drawRunsLine([{ text: role, muted: true }], PAGE_W - MARGIN_X - roleW, nameY + 1, 9.2)
  doc.moveDown(7)
  doc.drawRule('0.78 0.78 0.82', 0.8)
  doc.moveDown(6)

  const contactDivs = Array.from(prose.querySelectorAll('.cv-contact-grid > div')).filter(
    el => !isElementExcluded(el as HTMLElement, forceLang),
  )

  if (contactDivs.length) {
    const contactRuns: TextRun[] = []
    contactDivs.forEach((el, idx) => {
      const itemRuns = extractRuns(el, { muted: true, forceLang })
      if (!itemRuns.length)
        return
      if (idx > 0)
        contactRuns.push({ text: '  |  ', muted: true })
      contactRuns.push(...itemRuns)
    })
    if (contactRuns.length)
      doc.drawWrappedParagraph(contactRuns, { fontSize: 8.1, lineHeight: 11.2, spaceAfter: 6 })
  }

  const processElement = (el: HTMLElement) => {
    if (el.classList.contains('cv-header') || isElementExcluded(el, forceLang))
      return

    const tag = el.tagName.toLowerCase()
    if (tag === 'div' || tag === 'section') {
      for (const child of Array.from(el.children))
        processElement(child as HTMLElement)
      return
    }
    if (tag === 'p') {
      const runs = extractRuns(el, { forceLang })
      if (runs.length)
        doc.drawWrappedParagraph(runs, { fontSize: 8.8, lineHeight: 12.2, spaceAfter: 5, color: '0.16 0.16 0.18' })
    }
    else if (tag === 'h2') {
      const title = normalizeForPdf(extractVisibleText(el, forceLang)).replace(/#\s*$/, '').trim()
      doc.ensureSpace(42)
      doc.moveDown(5)
      doc.drawWrappedParagraph([{ text: title, bold: true }], { fontSize: 10.2, lineHeight: 13, spaceAfter: 1, color: '0.04 0.04 0.05' })
      doc.drawRule('0.76 0.76 0.80', 0.7)
      doc.moveDown(6)
    }
    else if (tag === 'h3') {
      const runs = extractRuns(el, { bold: true, forceLang })
      if (runs.length) {
        doc.ensureSpace(32)
        doc.moveDown(3)
        doc.drawWrappedParagraph(runs, { fontSize: 9.3, lineHeight: 12.5, spaceAfter: 2.5, color: '0.06 0.06 0.08' })
      }
    }
    else if (tag === 'table') {
      doc.drawTable(extractTableData(el as HTMLTableElement, forceLang))
    }
    else if (tag === 'ul') {
      for (const li of Array.from(el.children)) {
        const liEl = li as HTMLElement
        const nestedUl = liEl.querySelector(':scope > ul')
        const directRuns: TextRun[] = []
        for (const n of Array.from(liEl.childNodes)) {
          if (n.nodeType === Node.ELEMENT_NODE && (n as HTMLElement).tagName.toLowerCase() === 'ul')
            continue
          directRuns.push(...extractRuns(n, { forceLang }))
        }
        if (directRuns.length)
          doc.drawBullet(directRuns, 0)
        if (nestedUl) {
          for (const subLi of Array.from(nestedUl.children)) {
            const subRuns = extractRuns(subLi, { forceLang })
            if (subRuns.length)
              doc.drawBullet(subRuns, 12)
          }
        }
      }
      doc.moveDown(2)
    }
  }

  for (const child of Array.from(prose.children))
    processElement(child as HTMLElement)

  const blob = doc.buildBlob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
