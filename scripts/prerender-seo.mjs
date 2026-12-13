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

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function buildSitemapXml(routes, origin, articleDates) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ]

  for (const route of routes) {
    const loc = route === '/' ? `${origin}/` : `${origin}${route}`
    lines.push('  <url>')
    lines.push(`    <loc>${escapeXml(loc)}</loc>`)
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

function injectRouteHtml(template, { appHtml, title, headTags }) {
  const escapedTitle = title
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

  let result = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
  result = result.replace(
    /<!-- seo:head:start -->[\s\S]*?<!-- seo:head:end -->/,
    `<!-- seo:head:start -->\n    ${headTags}\n    <!-- seo:head:end -->`,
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
  const { getAllIndexableRoutes, resolvePageSeo } = await server.ssrLoadModule(
    '/src/shared/seo/resolvePageSeo.ts',
  )
  const { renderSeoHeadTags } = await server.ssrLoadModule('/src/shared/seo/renderHeadHtml.ts')
  const { articles } = await server.ssrLoadModule('/src/shared/data/articles.ts')

  const origin = DEFAULT_SITE_ORIGIN
  const indexableRoutes = getAllIndexableRoutes()
  const articleDates = new Map(
    articles.map((article) => [`/blog/${encodeURIComponent(article.slug)}`, article.publishedAt]),
  )

  const handler = createStaticHandler(routes)
  const targets = [...indexableRoutes, '/404']

  for (const route of targets) {
    const requestPath = route === '/404' ? '/404-not-found' : route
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
      locale: 'fa',
      origin,
      resolveAssetUrl,
    })
    const headTags = renderSeoHeadTags(seo)
    const finalHtml = injectRouteHtml(templateHtml, {
      appHtml,
      title: seo.title,
      headTags,
    })

    let outputFile
    if (route === '/') {
      outputFile = path.join(distDir, 'index.html')
    } else if (route === '/404') {
      outputFile = path.join(distDir, '404.html')
    } else {
      const cleanSubpath = decodeURIComponent(route).replace(/^\/+/, '')
      outputFile = path.join(distDir, cleanSubpath, 'index.html')
    }

    await mkdir(path.dirname(outputFile), { recursive: true })
    await writeFile(outputFile, finalHtml, 'utf8')
  }

  const sitemapXml = buildSitemapXml(indexableRoutes, origin, articleDates)
  await writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8')
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

  console.log(
    `Prerendered ${indexableRoutes.length} indexable routes + 404.html and generated sitemap.xml.`,
  )
} finally {
  await server.close()
}
