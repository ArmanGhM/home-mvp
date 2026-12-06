import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { applyLocale, dictionaries, directionOf, persistLocale, readInitialLocale, type Locale } from '@/i18n'
import { I18nContext } from '@/shared/hooks/useI18n'
import { refreshScrollAnimations } from '@/shared/animations/scrollReveal'

interface ScrollAnchor {
  id: string
  top: number
}

/** The section currently under the header and how far from the viewport top it sits. */
function captureAnchor(): ScrollAnchor | null {
  const sections = document.querySelectorAll<HTMLElement>('main section[id]')
  for (const section of sections) {
    const rect = section.getBoundingClientRect()
    if (rect.bottom > 96) return { id: section.id, top: rect.top }
  }
  return null
}

/**
 * Persian-first language state. Switching never reloads the page: it swaps the
 * dictionary, <html lang/dir> and the persisted choice in one commit, then puts
 * the section the visitor was reading back at the same viewport offset.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)
  const anchor = useRef<ScrollAnchor | null>(null)
  const firstRun = useRef(true)

  // Layout effect: runs before paint, so the wrong direction/language is never visible.
  useLayoutEffect(() => {
    applyLocale(locale)
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    const saved = anchor.current
    anchor.current = null
    if (saved) {
      const section = document.getElementById(saved.id)
      if (section) window.scrollBy({ top: section.getBoundingClientRect().top - saved.top, behavior: 'instant' })
    }
    refreshScrollAnimations()
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    anchor.current = captureAnchor()
    persistLocale(next)
    setLocaleState(next)
  }, [])

  const toggleLocale = useCallback(() => setLocale(locale === 'fa' ? 'en' : 'fa'), [locale, setLocale])

  const value = useMemo(
    () => ({ locale, dir: directionOf(locale), t: dictionaries[locale], setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
