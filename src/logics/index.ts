import dayjs from 'dayjs'
import {
  detectBrowserLang,
  resolveSiteLang,
  SITE_LANG_STORAGE_KEY,
  type SiteLang,
} from './locale'

export type { SiteLang }
export { detectBrowserLang, resolveSiteLang }

export const isDark = useDark()
export const englishOnly = useLocalStorage('english-only', false)
export const galleryView = useLocalStorage<'cover' | 'contain'>('gallery-view', 'cover')

export const siteLang = ref<SiteLang>('en')

let isLanguageListenerBound = false

function applySiteLang(lang: SiteLang) {
  siteLang.value = lang
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.lang = lang
    document.documentElement.lang = lang
  }
}

export function initSiteLang() {
  if (typeof window === 'undefined')
    return

  applySiteLang(resolveSiteLang())

  if (!isLanguageListenerBound) {
    isLanguageListenerBound = true
    window.addEventListener('languagechange', () => {
      applySiteLang(resolveSiteLang())
    })
  }
}

export function setSiteLang(lang: SiteLang) {
  applySiteLang(lang)
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SITE_LANG_STORAGE_KEY, lang)
    }
    catch {
      // Ignore storage write errors in sandboxed contexts
    }
  }
}

export function toggleSiteLang() {
  setSiteLang(siteLang.value === 'vi' ? 'en' : 'vi')
}

/**
 * Credit to [@hooray](https://github.com/hooray)
 * @see https://github.com/vuejs/vitepress/pull/2347
 */
export function toggleDark(event: MouseEvent) {
  // @ts-expect-error experimental API
  const isAppearanceTransition = document.startViewTransition
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!isAppearanceTransition) {
    isDark.value = !isDark.value
    return
  }

  const x = event.clientX
  const y = event.clientY
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )
  const transition = document.startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  })
  transition.ready
    .then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ]
      document.documentElement.animate(
        {
          clipPath: isDark.value
            ? [...clipPath].reverse()
            : clipPath,
        },
        {
          duration: 400,
          easing: 'ease-out',
          fill: 'forwards',
          pseudoElement: isDark.value
            ? '::view-transition-old(root)'
            : '::view-transition-new(root)',
        },
      )
    })
}

export function formatDate(d: string | Date, onlyDate = true) {
  const date = dayjs(d)
  if (onlyDate || date.year() === dayjs().year())
    return date.format('MMM D')
  return date.format('MMM D, YYYY')
}
