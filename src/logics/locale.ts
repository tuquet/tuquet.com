export type SiteLang = 'en' | 'vi'

export const SITE_LANG_STORAGE_KEY = 'tuquet-lang'

const VIETNAM_TIMEZONES = new Set([
  'asia/ho_chi_minh',
  'asia/saigon',
])

const VI_SIGNAL_REGEX = /^vi(?:$|[-_])|[-_]vn(?:$|[-_])/i
const EN_PRIMARY_REGEX = /^en(?:$|[-_])/i

export interface LocaleSignals {
  queryLang?: string | null
  savedLang?: string | null
  languages?: readonly string[]
  intlLocale?: string | null
  timeZone?: string | null
}

function normalizeLang(value: string | null | undefined): SiteLang | null {
  const normalized = String(value || '').trim().toLowerCase()
  return normalized === 'vi' || normalized === 'en' ? normalized : null
}

/** Read browser language, Intl locale, and timezone signals safely (SSR/restricted-storage safe). */
export function readBrowserLocaleSignals(): LocaleSignals {
  if (typeof window === 'undefined')
    return {}

  let queryLang: string | null = null
  let savedLang: string | null = null
  try {
    queryLang = new URLSearchParams(window.location.search).get('lang')
    savedLang = window.localStorage.getItem(SITE_LANG_STORAGE_KEY)
  }
  catch {
    // Ignore storage/URL access failures in sandboxed webviews
  }

  let languages: readonly string[] = []
  if (typeof navigator !== 'undefined') {
    languages = navigator.languages?.length
      ? Array.from(navigator.languages)
      : (navigator.language ? [navigator.language] : [])
  }

  let intlLocale: string | null = null
  let timeZone: string | null = null
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions()
    intlLocale = resolved.locale || null
    timeZone = resolved.timeZone || null
  }
  catch {
    // Ignore Intl failures on stripped runtimes
  }

  return { queryLang, savedLang, languages, intlLocale, timeZone }
}

/**
 * Resolve visitor locale from explicit overrides first, then browser language + timezone signals.
 * Avoids misclassifying non-VN UTC+7 visitors (e.g. Asia/Bangkok) or foreign-language visitors in Vietnam.
 */
export function resolveSiteLang(signals: LocaleSignals = readBrowserLocaleSignals()): SiteLang {
  const fromQuery = normalizeLang(signals.queryLang)
  if (fromQuery)
    return fromQuery

  const fromStorage = normalizeLang(signals.savedLang)
  if (fromStorage)
    return fromStorage

  const langs = (signals.languages || []).map(l => String(l).trim()).filter(Boolean)
  const intlLocale = String(signals.intlLocale || '').trim()
  const candidates = intlLocale ? [...langs, intlLocale] : langs

  if (candidates.some(tag => VI_SIGNAL_REGEX.test(tag)))
    return 'vi'

  const tz = String(signals.timeZone || '').trim().toLowerCase()
  const isVietnamTimezone = VIETNAM_TIMEZONES.has(tz)
  const primaryLang = (langs[0] || '').toLowerCase()
  const isNeutralOrEnglishPrimary = !primaryLang || EN_PRIMARY_REGEX.test(primaryLang)

  if (isVietnamTimezone && isNeutralOrEnglishPrimary)
    return 'vi'

  return 'en'
}

export function detectBrowserLang(): SiteLang {
  return resolveSiteLang()
}
