import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useI18n } from '../prism-design/hooks/useI18n'
import { applyDocumentSeo } from './applyDocumentSeo'
import { resolvePageSeo } from './resolvePageSeo'

export function SeoHead() {
  const { pathname, search } = useLocation()
  const { locale } = useI18n()

  useEffect(() => {
    const seo = resolvePageSeo({ pathname, search, locale })
    applyDocumentSeo(seo)
  }, [pathname, search, locale])

  return null
}
