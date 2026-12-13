import type { PageSeoMetadata } from './resolvePageSeo'

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attr}="${key}"]`
  const matches = document.head.querySelectorAll<HTMLMetaElement>(selector)
  let primary = matches[0]
  if (!primary) {
    primary = document.createElement('meta')
    primary.setAttribute(attr, key)
    document.head.appendChild(primary)
  }
  primary.setAttribute('content', content)
  for (let i = 1; i < matches.length; i += 1) {
    matches[i]?.remove()
  }
}

function upsertCanonical(href?: string): void {
  const existing = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    existing.forEach((node) => node.remove())
    return
  }
  let link = existing[0]
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
  for (let i = 1; i < existing.length; i += 1) {
    existing[i]?.remove()
  }
}

function upsertHreflangAlternates(alternates: PageSeoMetadata['alternates']): void {
  document.head
    .querySelectorAll('link[data-seo-hreflang="true"], link[rel="alternate"][hreflang]')
    .forEach((node) => node.remove())

  for (const alternate of alternates) {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', alternate.hreflang)
    link.setAttribute('href', alternate.href)
    link.setAttribute('data-seo-hreflang', 'true')
    document.head.appendChild(link)
  }
}

function appendDynamicMeta(attr: 'name' | 'property', key: string, content: string): void {
  const meta = document.createElement('meta')
  meta.setAttribute(attr, key)
  meta.setAttribute('content', content)
  meta.setAttribute('data-seo-dynamic', 'true')
  document.head.appendChild(meta)
}

function upsertJsonLd(jsonLd: Record<string, unknown>): void {
  const scriptId = 'prism4-jsonld'
  let script = document.getElementById(scriptId) as HTMLScriptElement | null
  if (!script || script.tagName !== 'SCRIPT') {
    script?.remove()
    script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(jsonLd)
}

export function applyDocumentSeo(seo: PageSeoMetadata): void {
  if (typeof document === 'undefined') return

  document.title = seo.title
  upsertMeta('name', 'description', seo.description)
  upsertMeta('name', 'robots', seo.robots)
  upsertCanonical(seo.canonical)
  upsertHreflangAlternates(seo.alternates)

  upsertMeta('property', 'og:site_name', 'PRISM4')
  upsertMeta('property', 'og:type', seo.ogType)
  upsertMeta('property', 'og:locale', seo.ogLocale)
  upsertMeta('property', 'og:locale:alternate', seo.ogLocaleAlternate)
  upsertMeta('property', 'og:title', seo.ogTitle)
  upsertMeta('property', 'og:description', seo.ogDescription)
  upsertMeta('property', 'og:url', seo.ogUrl)
  upsertMeta('property', 'og:image', seo.ogImage)
  upsertMeta('property', 'og:image:width', String(seo.ogImageWidth))
  upsertMeta('property', 'og:image:height', String(seo.ogImageHeight))
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt)

  upsertMeta('name', 'twitter:card', seo.twitterCard)
  upsertMeta('name', 'twitter:title', seo.ogTitle)
  upsertMeta('name', 'twitter:description', seo.ogDescription)
  upsertMeta('name', 'twitter:image', seo.ogImage)
  upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt)

  document.head.querySelectorAll('meta[data-seo-dynamic="true"]').forEach((node) => node.remove())

  if (seo.articleMeta) {
    appendDynamicMeta('property', 'article:published_time', seo.articleMeta.publishedTime)
    appendDynamicMeta('property', 'article:author', seo.articleMeta.authorUrl)
    for (const tag of seo.articleMeta.tags) {
      appendDynamicMeta('property', 'article:tag', tag)
    }
  }

  if (seo.profileMeta) {
    appendDynamicMeta('property', 'profile:first_name', seo.profileMeta.firstName)
    appendDynamicMeta('property', 'profile:last_name', seo.profileMeta.lastName)
    if (seo.profileMeta.username) {
      appendDynamicMeta('property', 'profile:username', seo.profileMeta.username)
    }
  }

  upsertJsonLd(seo.jsonLd)
}
