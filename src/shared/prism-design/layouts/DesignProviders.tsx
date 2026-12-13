import { useCallback, useEffect, useLayoutEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { LanguageContext } from '../../layouts/language'
import { readPreference, writePreference } from '../../layouts/preferences'
import { extractLocaleFromPathname, localizePath } from '../../seo/localePath'
import { dictionaries, directionOf, type Locale } from '../i18n'
import { I18nContext } from '../hooks/useI18n'
import { ThemeContext } from '../hooks/useTheme'
import type { Theme } from '../utils/theme'

const useIsomorphicLayoutEffect = typeof document !== 'undefined' ? useLayoutEffect : useEffect

const themeListeners = new Set<() => void>()

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === 'prism4-theme') listener()
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage)
  }
  return () => {
    themeListeners.delete(listener)
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage)
    }
  }
}

function getThemeSnapshot(): Theme {
  const saved = readPreference('prism4-theme')
  return saved === 'light' || saved === 'dark' ? saved : 'dark'
}

function getThemeServerSnapshot(): Theme {
  return 'dark'
}

export function DesignProviders({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const locale: Locale = extractLocaleFromPathname(pathname)
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot)

  const setLocale = useCallback(
    (next: Locale) => {
      writePreference('prism4-lang', next)
      const targetPathname = localizePath(pathname, next)
      if (targetPathname !== pathname) {
        void navigate(`${targetPathname}${search}${hash}`)
      }
    },
    [hash, navigate, pathname, search],
  )
  const toggleLocale = useCallback(() => setLocale(locale === 'fa' ? 'en' : 'fa'), [locale, setLocale])
  const setTheme = useCallback((next: Theme) => {
    writePreference('prism4-theme', next)
    for (const listener of themeListeners) listener()
  }, [])
  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme])

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.dir = directionOf(locale)
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
  }, [locale, theme])

  const language = useMemo(() => ({ locale, dir: directionOf(locale), t: dictionaries[locale], setLocale, toggleLocale }), [locale, setLocale, toggleLocale])
  const appearance = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return (
    <LanguageContext.Provider value={locale}>
      <I18nContext.Provider value={language}>
        <ThemeContext.Provider value={appearance}>{children}</ThemeContext.Provider>
      </I18nContext.Provider>
    </LanguageContext.Provider>
  )
}
