/* global Request, Response, URL */
import console from 'node:console'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const publicDir = path.join(rootDir, 'public')

function normalizeManifestKey(rawUrl) {
  let clean = rawUrl.split('?')[0].split('#')[0]
  if (clean.startsWith('/@fs/')) {
    const fsPath = clean.slice('/@fs'.length)
    clean = path.relative(rootDir, fsPath)
  }
  clean = clean.replace(/\\/g, '/').replace(/^\/+/, '')
  return clean
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function escapeHtmlAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function buildSitemapXml(routes, origin, articleDates, getAlternateLocalePaths) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ]

  for (const route of routes) {
    const loc = route === '/' ? `${origin}/` : `${origin}${route}`
    const { faPath, enPath } = getAlternateLocalePaths(route)
    const faHref = faPath === '/' ? `${origin}/` : `${origin}${faPath}`
    const enHref = `${origin}${enPath}`
    lines.push('  <url>')
    lines.push(`    <loc>${escapeXml(loc)}</loc>`)
    lines.push(`    <xhtml:link rel="alternate" hreflang="fa" href="${escapeXml(faHref)}" />`)
    lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enHref)}" />`)
    lines.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(faHref)}" />`,
    )
    const lastmod = articleDates.get(route)
    if (lastmod) {
      lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`)
    }
    lines.push('  </url>')
  }

  lines.push('</urlset>', '')
  return lines.join('\n')
}

const templateHtml = await readFile(path.join(distDir, 'index.html'), 'utf8')
const manifestRaw = await readFile(path.join(distDir, '.vite', 'manifest.json'), 'utf8')
const manifest = JSON.parse(manifestRaw)

const assetMap = new Map()
for (const [sourceKey, entry] of Object.entries(manifest)) {
  if (entry && typeof entry.file === 'string') {
    assetMap.set(sourceKey.replace(/\\/g, '/'), `/${entry.file}`)
  }
}

const ROUTE_PAGE_ENTRIES = {
  home: 'src/features/home/pages/HomePage.tsx',
  team: 'src/features/team/pages/TeamPage.tsx',
  member: 'src/features/team/pages/MemberPage.tsx',
  projects: 'src/features/projects/pages/ProjectsListPage.tsx',
  project: 'src/features/projects/pages/ProjectDetailPage.tsx',
  blog: 'src/features/blog/pages/BlogPage.tsx',
  article: 'src/features/blog/pages/ArticlePage.tsx',
}

function getEntryKeyForRouteKey(routeKey) {
  if (routeKey === 'home') return ROUTE_PAGE_ENTRIES.home
  if (routeKey === 'team') return ROUTE_PAGE_ENTRIES.team
  if (routeKey.startsWith('member:')) return ROUTE_PAGE_ENTRIES.member
  if (routeKey === 'projects') return ROUTE_PAGE_ENTRIES.projects
  if (routeKey.startsWith('project:')) return ROUTE_PAGE_ENTRIES.project
  if (routeKey === 'blog') return ROUTE_PAGE_ENTRIES.blog
  if (routeKey.startsWith('article:')) return ROUTE_PAGE_ENTRIES.article
  return null
}

function collectManifestAssets(entryKey, template) {
  if (!entryKey || !manifest[entryKey]) return { css: [], modulePreloads: [] }
  const visited = new Set()
  const cssSet = new Set()
  const jsSet = new Set()

  function visit(key) {
    if (!key || visited.has(key) || key === 'index.html') return
    visited.add(key)
    const entry = manifest[key]
    if (!entry) return
    if (Array.isArray(entry.imports)) {
      for (const imp of entry.imports) visit(imp)
    }
    if (Array.isArray(entry.css)) {
      for (const cssFile of entry.css) {
        if (!template.includes(`/${cssFile}`)) {
          cssSet.add(`/${cssFile}`)
        }
      }
    }
    if (typeof entry.file === 'string' && !template.includes(`/${entry.file}`)) {
      jsSet.add(`/${entry.file}`)
    }
  }

  visit(entryKey)
  return {
    css: [...cssSet],
    modulePreloads: [...jsSet],
  }
}

function resolveAssetUrl(rawUrl) {
  if (
    !rawUrl ||
    rawUrl.startsWith('data:') ||
    rawUrl.startsWith('/assets/') ||
    /^https?:\/\//i.test(rawUrl)
  ) {
    return rawUrl
  }
  const key = normalizeManifestKey(rawUrl)
  return assetMap.get(key) ?? rawUrl
}

function rewriteAssetUrlsInHtml(html) {
  let output = html
  for (const [sourceKey, builtUrl] of assetMap.entries()) {
    const devPath = `/${sourceKey}`
    const fsPath = `/@fs${path.join(rootDir, sourceKey).replace(/\\/g, '/')}`
    if (output.includes(devPath)) {
      output = output.replace(new RegExp(escapeRegex(devPath), 'g'), builtUrl)
    }
    if (output.includes(fsPath)) {
      output = output.replace(new RegExp(escapeRegex(fsPath), 'g'), builtUrl)
    }
  }
  return output
}

function injectRouteHtml(
  template,
  { route, appHtml, title, headTags, locale, dir, lcpImageHref, routeAssets },
) {
  const escapedTitle = title
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

  const extraHeadTags = []
  if (lcpImageHref) {
    extraHeadTags.push(
      `<link rel="preload" as="image" href="${escapeHtmlAttr(lcpImageHref)}" fetchpriority="high" />`,
    )
  }
  for (const href of routeAssets.css) {
    extraHeadTags.push(`<link rel="stylesheet" crossorigin href="${escapeHtmlAttr(href)}" />`)
  }
  for (const href of routeAssets.modulePreloads) {
    extraHeadTags.push(`<link rel="modulepreload" crossorigin href="${escapeHtmlAttr(href)}" />`)
  }
  const extraBlock = extraHeadTags.length > 0 ? `\n    ${extraHeadTags.join('\n    ')}` : ''

  let result = template.replace(
    /<html\b[^>]*>/i,
    `<html lang="${locale}" dir="${dir}" class="dark" data-route="${escapeHtmlAttr(route)}">`,
  )
  result = result.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
  result = result.replace(
    /<!-- seo:head:start -->[\s\S]*?<!-- seo:head:end -->/,
    `<!-- seo:head:start -->\n    ${headTags}${extraBlock}\n    <!-- seo:head:end -->`,
  )
  result = result.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  return result
}

const server = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
})

try {
  const React = await import('react')
  const { renderToString } = await import('react-dom/server')
  const { createStaticHandler, createStaticRouter, StaticRouterProvider } =
    await import('react-router')

  const { routes } = await server.ssrLoadModule('/src/app/router/routes.tsx')
  const { DEFAULT_SITE_ORIGIN } = await server.ssrLoadModule('/src/shared/seo/siteOrigin.ts')
  const { getAlternateLocalePaths, extractLocaleFromPathname } = await server.ssrLoadModule(
    '/src/shared/seo/localePath.ts',
  )
  const { getAllIndexableRoutes, resolvePageSeo } = await server.ssrLoadModule(
    '/src/shared/seo/resolvePageSeo.ts',
  )
  const { renderSeoHeadTags } = await server.ssrLoadModule('/src/shared/seo/renderHeadHtml.ts')
  const { articles } = await server.ssrLoadModule('/src/shared/data/articles.ts')

  const origin = DEFAULT_SITE_ORIGIN
  const indexableRoutes = getAllIndexableRoutes('all')
  const articleDates = new Map()
  for (const article of articles) {
    const slugPath = `/blog/${encodeURIComponent(article.slug)}`
    articleDates.set(slugPath, article.publishedAt)
    articleDates.set(`/en${slugPath}`, article.publishedAt)
  }

  const heroLcpHref = assetMap.get('src/assets/team/arman-gholamali.webp')
  const handler = createStaticHandler(routes)
  const targets = [...indexableRoutes, '/404']

  for (const route of targets) {
    const requestPath = route === '/404' ? '/404-not-found' : route
    const locale = extractLocaleFromPathname(requestPath)
    const request = new Request(new URL(requestPath, origin))
    const context = await handler.query(request)

    if (context instanceof Response) {
      throw new Error(
        `Unexpected redirect response (${context.status}) while prerendering ${route}`,
      )
    }

    const staticRouter = createStaticRouter(handler.dataRoutes, context)
    const renderedApp = renderToString(
      React.createElement(StaticRouterProvider, {
        router: staticRouter,
        context,
      }),
    )
    const appHtml = rewriteAssetUrlsInHtml(renderedApp)

    const seo = resolvePageSeo({
      pathname: requestPath,
      locale,
      origin,
      resolveAssetUrl,
    })
    const headTags = renderSeoHeadTags(seo)
    const lcpImageHref = route === '/' || route === '/en' ? heroLcpHref : undefined
    const routeAssets = collectManifestAssets(getEntryKeyForRouteKey(seo.routeKey), templateHtml)
    const finalHtml = injectRouteHtml(templateHtml, {
      route,
      appHtml,
      title: seo.title,
      headTags,
      locale: seo.locale,
      dir: seo.dir,
      lcpImageHref,
      routeAssets,
    })

    if (route === '/') {
      const outputFile = path.join(distDir, 'index.html')
      await mkdir(path.dirname(outputFile), { recursive: true })
      await writeFile(outputFile, finalHtml, 'utf8')
    } else if (route === '/404') {
      const outputFile = path.join(distDir, '404.html')
      await mkdir(path.dirname(outputFile), { recursive: true })
      await writeFile(outputFile, finalHtml, 'utf8')
    } else {
      const cleanSubpath = decodeURIComponent(route).replace(/^\/+/, '')
      const dirIndexFile = path.join(distDir, cleanSubpath, 'index.html')
      const cleanHtmlFile = path.join(distDir, `${cleanSubpath}.html`)
      await mkdir(path.dirname(dirIndexFile), { recursive: true })
      await writeFile(dirIndexFile, finalHtml, 'utf8')
      await mkdir(path.dirname(cleanHtmlFile), { recursive: true })
      await writeFile(cleanHtmlFile, finalHtml, 'utf8')
    }
  }

  const sitemapXml = buildSitemapXml(indexableRoutes, origin, articleDates, getAlternateLocalePaths)
  await writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8')
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

  console.log(
    `Prerendered ${indexableRoutes.length} indexable routes + 404.html and generated bilingual sitemap.xml.`,
  )
} finally {
  await server.close()
}
