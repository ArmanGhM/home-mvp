import type { PageSeoMetadata } from './resolvePageSeo'

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeJsonLd(json: Record<string, unknown>): string {
  return JSON.stringify(json)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029')
}

export function renderSeoHeadTags(seo: PageSeoMetadata): string {
  const tags: string[] = [
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
  ]

  if (seo.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`)
  }

  for (const alternate of seo.alternates) {
    tags.push(
      `<link rel="alternate" hreflang="${escapeHtmlAttr(alternate.hreflang)}" href="${escapeHtmlAttr(alternate.href)}" data-seo-hreflang="true" />`,
    )
  }

  tags.push(
    `<meta property="og:site_name" content="PRISM4" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeHtmlAttr(seo.ogLocaleAlternate)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.ogUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="${seo.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${seo.ogImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="${escapeHtmlAttr(seo.twitterCard)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
  )

  if (seo.articleMeta) {
    tags.push(
      `<meta property="article:published_time" content="${escapeHtmlAttr(seo.articleMeta.publishedTime)}" data-seo-dynamic="true" />`,
      `<meta property="article:author" content="${escapeHtmlAttr(seo.articleMeta.authorUrl)}" data-seo-dynamic="true" />`,
    )
    for (const tag of seo.articleMeta.tags) {
      tags.push(
        `<meta property="article:tag" content="${escapeHtmlAttr(tag)}" data-seo-dynamic="true" />`,
      )
    }
  }

  if (seo.profileMeta) {
    tags.push(
      `<meta property="profile:first_name" content="${escapeHtmlAttr(seo.profileMeta.firstName)}" data-seo-dynamic="true" />`,
      `<meta property="profile:last_name" content="${escapeHtmlAttr(seo.profileMeta.lastName)}" data-seo-dynamic="true" />`,
    )
    if (seo.profileMeta.username) {
      tags.push(
        `<meta property="profile:username" content="${escapeHtmlAttr(seo.profileMeta.username)}" data-seo-dynamic="true" />`,
      )
    }
  }

  tags.push(
    `<script id="prism4-jsonld" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>`,
  )
  return tags.join('\n    ')
}
