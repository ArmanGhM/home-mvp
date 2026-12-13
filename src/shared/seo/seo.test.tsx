// @vitest-environment jsdom
import { act, cleanup, render, waitFor } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { hydrateRoot } from 'react-dom/client'
import { createMemoryRouter, createStaticHandler, createStaticRouter, RouterProvider, StaticRouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from '../../app/router/routes'
import { articles } from '../data/articles'
import { memberText } from '../data/member-text'
import { members } from '../data/members'
import { projects } from '../data/projects'
import { relatedArticlesForProject, relatedProjectsForArticle } from '../data/selectors'
import { extractLocaleFromPathname, localizePath } from './localePath'
import { renderSeoHeadTags } from './renderHeadHtml'
import { getAllIndexableRoutes, resolvePageSeo } from './resolvePageSeo'
import { DEFAULT_SITE_ORIGIN } from './siteOrigin'

const routers: ReturnType<typeof createMemoryRouter>[] = []

async function renderAppRoute(pathStr: string, locale: 'fa' | 'en' = 'fa') {
  const target = localizePath(pathStr, locale)
  const resolved = await resolveRoutesForLocation(routes, target)
  const router = createMemoryRouter(resolved, { initialEntries: [target] })
  routers.push(router)
  return render(<RouterProvider router={router} />)
}

beforeEach(() => {
  window.localStorage.clear()
  document.head.innerHTML = ''
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal('matchMedia', (media: string): MediaQueryList => ({
    matches: media.includes('prefers-reduced-motion'),
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  }))
})

afterEach(() => {
  cleanup()
  for (const router of routers.splice(0)) router.dispose()
  window.localStorage.clear()
  document.head.innerHTML = ''
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('PRISM4 SEO resolution, bilingual hreflang, hydration and head management', () => {
  it('covers all 98 bilingual routes (49 FA + 49 EN) with unique titles, self-canonicals, reciprocal hreflang, and existing social images', () => {
    const faRoutes = getAllIndexableRoutes('fa')
    const enRoutes = getAllIndexableRoutes('en')
    const allRoutes = getAllIndexableRoutes('all')

    const expectedPerLocale = 1 + 1 + members.length + 1 + projects.length + 1 + articles.length
    expect(faRoutes).toHaveLength(expectedPerLocale)
    expect(enRoutes).toHaveLength(expectedPerLocale)
    expect(allRoutes).toHaveLength(expectedPerLocale * 2)

    const seenCanonicals = new Set<string>()

    for (const locale of ['fa', 'en'] as const) {
      const seenTitles = new Set<string>()
      const routesForLocale = locale === 'fa' ? faRoutes : enRoutes

      for (const route of routesForLocale) {
        const seo = resolvePageSeo({ pathname: route, origin: DEFAULT_SITE_ORIGIN })
        expect(seo.isNotFound).toBe(false)
        expect(seo.locale).toBe(locale)
        expect(seo.dir).toBe(locale === 'en' ? 'ltr' : 'rtl')
        expect(seo.robots).toBe('index, follow')
        expect(seo.title.length).toBeGreaterThan(8)
        expect(seo.description.length).toBeGreaterThanOrEqual(100)
        expect(seo.description.length).toBeLessThanOrEqual(170)
        expect(seo.canonical).toBe(`${DEFAULT_SITE_ORIGIN}${route}`)
        if (route !== '/') {
          expect(seo.canonical?.endsWith('/')).toBe(false)
        }
        expect(seo.ogImage.startsWith(`${DEFAULT_SITE_ORIGIN}/`)).toBe(true)

        // Reciprocal hreflang alternates + x-default pointing to FA URL
        expect(seo.alternates).toHaveLength(3)
        const faAlt = seo.alternates.find((a) => a.hreflang === 'fa')
        const enAlt = seo.alternates.find((a) => a.hreflang === 'en')
        const xDefaultAlt = seo.alternates.find((a) => a.hreflang === 'x-default')
        expect(faAlt?.href).toBe(`${DEFAULT_SITE_ORIGIN}${localizePath(route, 'fa')}`)
        expect(enAlt?.href).toBe(`${DEFAULT_SITE_ORIGIN}${localizePath(route, 'en')}`)
        expect(xDefaultAlt?.href).toBe(faAlt?.href)

        if (locale === 'en') {
          expect(/[\u0600-\u06FF]/.test(seo.title)).toBe(false)
          expect(/[\u0600-\u06FF]/.test(seo.description)).toBe(false)
          expect(/[\u0600-\u06FF]/.test(seo.ogTitle)).toBe(false)
          expect(/[\u0600-\u06FF]/.test(seo.ogDescription)).toBe(false)
          expect(/[\u0600-\u06FF]/.test(seo.ogImageAlt)).toBe(false)
        }

        expect(seenTitles.has(seo.title)).toBe(false)
        seenTitles.add(seo.title)

        if (seo.canonical) {
          expect(seenCanonicals.has(seo.canonical)).toBe(false)
          seenCanonicals.add(seo.canonical)
        }
      }
    }

    // Verify all article social PNGs resolve to expected 1200x630 paths
    for (const article of articles) {
      const seo = resolvePageSeo({ pathname: `/en/blog/${article.slug}`, origin: DEFAULT_SITE_ORIGIN })
      expect(seo.ogImage).toBe(`${DEFAULT_SITE_ORIGIN}/og/articles/${article.slug}.png`)
      expect(seo.ogImageWidth).toBe(1200)
      expect(seo.ogImageHeight).toBe(630)
    }

    // Verify member profiles resolve page-specific portrait image
    for (const member of members) {
      const seo = resolvePageSeo({ pathname: `/team/${member.slug}`, origin: DEFAULT_SITE_ORIGIN })
      expect(seo.ogImage).not.toBe(`${DEFAULT_SITE_ORIGIN}/og/prism4-og.jpg`)
      expect(seo.ogImageWidth).toBe(600)
      expect(seo.ogImageHeight).toBe(720)
    }
  })

  it('builds verified Person and Organization JSON-LD for every team member with locale-specific URLs', () => {
    for (const member of members) {
      const englishName = memberText(member, true).name
      const faSeo = resolvePageSeo({ pathname: `/team/${member.slug}`, locale: 'fa' })
      expect(faSeo.canonical).toBe(`${DEFAULT_SITE_ORIGIN}/team/${member.slug}`)
      expect(faSeo.title).toContain(member.name)
      expect(faSeo.title).toContain(englishName)
      expect(faSeo.description).toContain(englishName)

      const graph = (faSeo.jsonLd['@graph'] as Array<Record<string, unknown>>) ?? []
      const org = graph.find((node) => node['@type'] === 'Organization')
      const profile = graph.find((node) => node['@type'] === 'ProfilePage')
      const person = graph.find((node) => node['@type'] === 'Person')
      const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList')

      expect(org?.name).toBe('PRISM4')
      expect(profile).toBeDefined()
      expect(breadcrumb).toBeDefined()
      expect(person?.name).toBe(member.name)
      expect(person?.alternateName).toBe(englishName)
      expect(person?.url).toBe(`${DEFAULT_SITE_ORIGIN}/team/${member.slug}`)

      const enSeo = resolvePageSeo({ pathname: `/en/team/${member.slug}` })
      const enGraph = (enSeo.jsonLd['@graph'] as Array<Record<string, unknown>>) ?? []
      const enPerson = enGraph.find((node) => node['@type'] === 'Person')
      expect(enPerson?.url).toBe(`${DEFAULT_SITE_ORIGIN}/en/team/${member.slug}`)

      if (member.id === 'amirhossein-feizi') {
        expect(person?.sameAs).toEqual([member.links.github])
      }
    }
  })

  it('derives locale strictly from URL path even when localStorage has another preference', async () => {
    window.localStorage.setItem('prism4-lang', 'en')
    const faRoot = await renderAppRoute('/', 'fa')
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('fa')
      expect(document.documentElement.dir).toBe('rtl')
    })
    expect(faRoot.getByRole('heading', { level: 1 }).textContent).toContain('ما تیمی از')
    faRoot.unmount()
    cleanup()

    window.localStorage.setItem('prism4-lang', 'fa')
    const enRoot = await renderAppRoute('/en', 'en')
    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en')
      expect(document.documentElement.dir).toBe('ltr')
    })
    expect(enRoot.getByRole('heading', { level: 1 }).textContent).toContain('Creative Minds.')
    enRoot.unmount()
  })

  it('strips filter/pagination queries from canonical and applies noindex, follow on filtered views', () => {
    const filteredProjects = resolvePageSeo({ pathname: '/projects', search: '?member=armin-panahi&tag=React', locale: 'fa' })
    expect(filteredProjects.canonical).toBe(`${DEFAULT_SITE_ORIGIN}/projects`)
    expect(filteredProjects.robots).toBe('noindex, follow')

    const page2Blog = resolvePageSeo({ pathname: '/en/blog', search: '?page=2' })
    expect(page2Blog.canonical).toBe(`${DEFAULT_SITE_ORIGIN}/en/blog`)
    expect(page2Blog.robots).toBe('noindex, follow')
  })

  it('returns noindex, nofollow and omits canonical & hreflang on unknown routes and entities', () => {
    for (const missingPath of ['/does-not-exist', '/en/does-not-exist', '/team/unknown-person', '/en/projects/missing-build', '/blog/unknown-post']) {
      const seo = resolvePageSeo({ pathname: missingPath })
      expect(seo.isNotFound).toBe(true)
      expect(seo.robots).toBe('noindex, nofollow')
      expect(seo.canonical).toBeUndefined()
      expect(seo.alternates).toEqual([])
      expect(seo.locale).toBe(extractLocaleFromPathname(missingPath))
    }
  })

  it('renders escaped HTML head tags with canonical, hreflang alternates, and valid JSON-LD', () => {
    const seo = resolvePageSeo({ pathname: '/en/blog/impossible-states' })
    const headHtml = renderSeoHeadTags(seo)
    expect(headHtml).toContain(`<link rel="canonical" href="${DEFAULT_SITE_ORIGIN}/en/blog/impossible-states" />`)
    expect(headHtml).toContain(`hreflang="fa" href="${DEFAULT_SITE_ORIGIN}/blog/impossible-states"`)
    expect(headHtml).toContain(`hreflang="en" href="${DEFAULT_SITE_ORIGIN}/en/blog/impossible-states"`)
    expect(headHtml).toContain(`hreflang="x-default" href="${DEFAULT_SITE_ORIGIN}/blog/impossible-states"`)
    expect(headHtml).toContain('property="og:type" content="article"')
    expect(headHtml).toContain('id="prism4-jsonld"')
    expect(headHtml).toContain('"@type":"TechArticle"')
  })

  it('synchronizes document.head via SeoHead without duplicate meta or hreflang tags across navigations and 404s', async () => {
    await renderAppRoute('/team/armin-panahi', 'en')

    await waitFor(() => {
      expect(document.title).toContain('Armin Panahi')
    })
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${DEFAULT_SITE_ORIGIN}/en/team/armin-panahi`)
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3)
    expect(document.head.querySelector('#prism4-jsonld')?.textContent).toContain('"@type":"ProfilePage"')

    const missing = await renderAppRoute('/projects/non-existent-project', 'fa')
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, nofollow')
    })
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(0)
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(0)
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    missing.unmount()

    await renderAppRoute('/projects?member=sam-ghorbani', 'fa')
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow')
    })
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${DEFAULT_SITE_ORIGIN}/projects`)
  })

  it('hydrates SSR renderToString HTML with hydrateRoot cleanly and zero hydration warnings across FA and EN routes', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const handler = createStaticHandler(routes)

    for (const urlPath of ['/', '/en', '/en/team/armin-panahi']) {
      const request = new Request(`${DEFAULT_SITE_ORIGIN}${urlPath}`)
      const context = await handler.query(request)
      if (context instanceof Response) throw new Error('Unexpected Response')
      const staticRouter = createStaticRouter(handler.dataRoutes, context)
      const ssrHtml = renderToString(<StaticRouterProvider router={staticRouter} context={context} />)

      const container = document.createElement('div')
      container.innerHTML = ssrHtml
      document.body.appendChild(container)

      const resolved = await resolveRoutesForLocation(routes, urlPath)
      const clientRouter = createMemoryRouter(resolved, { initialEntries: [urlPath] })
      let root: ReturnType<typeof hydrateRoot> | null = null

      await act(async () => {
        root = hydrateRoot(container, <RouterProvider router={clientRouter} />)
      })

      expect(errorSpy).not.toHaveBeenCalled()
      act(() => {
        root?.unmount()
      })
      clientRouter.dispose()
      container.remove()
    }
  })

  it('maintains valid heading hierarchy without h1->h3 skips, provides descriptive cover alts, and links projects and blog articles bidirectionally', async () => {
    for (const article of articles) {
      expect(relatedProjectsForArticle(article, 3).length).toBeGreaterThan(0)
    }
    const prism4 = projects.find((project) => project.id === 'prism4')
    expect(prism4).toBeDefined()
    expect(relatedArticlesForProject(prism4!, 2).length).toBeGreaterThan(0)

    const articleView = await renderAppRoute('/blog/reading-lighthouse', 'en')
    const articleMain = articleView.getByRole('main')
    const levels = Array.from(articleMain.querySelectorAll('h1, h2, h3, h4, h5, h6'), (el) => Number.parseInt(el.tagName.slice(1), 10))
    expect(levels[0]).toBe(1)
    for (let i = 1; i < levels.length; i += 1) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
    }
    expect(articleMain.querySelector('a[href^="/en/projects/"]')).not.toBeNull()
    articleView.unmount()
    cleanup()

    const blogView = await renderAppRoute('/blog', 'en')
    const coverAlts = Array.from(blogView.getByRole('main').querySelectorAll('article a img[width="640"]'), (img) => img.getAttribute('alt') ?? '')
    expect(coverAlts.length).toBe(6)
    expect(coverAlts.every((alt) => alt.trim().length > 10)).toBe(true)
    blogView.unmount()
    cleanup()

    const projectView = await renderAppRoute('/projects/sam-market', 'en')
    expect(projectView.getByRole('main').querySelector('a[href^="/en/blog/"]')).not.toBeNull()
    projectView.unmount()
  })
})
