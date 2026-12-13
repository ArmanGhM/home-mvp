// @vitest-environment jsdom
import { cleanup, render, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../../app/router/routes'
import { articles } from '../data/articles'
import { memberText } from '../data/member-text'
import { members } from '../data/members'
import { projects } from '../data/projects'
import { relatedArticlesForProject, relatedProjectsForArticle } from '../data/selectors'
import { renderSeoHeadTags } from './renderHeadHtml'
import { getAllIndexableRoutes, resolvePageSeo } from './resolvePageSeo'
import { DEFAULT_SITE_ORIGIN } from './siteOrigin'

const routers: ReturnType<typeof createMemoryRouter>[] = []

function renderAppRoute(path: string, locale: 'fa' | 'en' = 'fa') {
  window.localStorage.setItem('prism4-lang', locale)
  const router = createMemoryRouter(routes, { initialEntries: [path] })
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

describe('PRISM4 SEO resolution and head management', () => {
  it('covers all indexable routes with unique titles, clean canonicals, and valid metadata in both Persian and English', () => {
    const indexable = getAllIndexableRoutes()
    expect(indexable.length).toBe(1 + 1 + members.length + 1 + projects.length + 1 + articles.length)

    for (const locale of ['fa', 'en'] as const) {
      const seenTitles = new Set<string>()
      const seenCanonicals = new Set<string>()

      for (const route of indexable) {
        const seo = resolvePageSeo({ pathname: route, locale, origin: DEFAULT_SITE_ORIGIN })
        expect(seo.isNotFound).toBe(false)
        expect(seo.robots).toBe('index, follow')
        expect(seo.title.length).toBeGreaterThan(8)
        expect(seo.description.length).toBeGreaterThanOrEqual(100)
        expect(seo.description.length).toBeLessThanOrEqual(170)
        expect(seo.canonical).toBeDefined()
        expect(seo.canonical?.startsWith(`${DEFAULT_SITE_ORIGIN}/`)).toBe(true)
        if (route !== '/') {
          expect(seo.canonical?.endsWith('/')).toBe(false)
        }
        expect(seo.ogImage.startsWith(`${DEFAULT_SITE_ORIGIN}/`)).toBe(true)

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
  })

  it('builds verified Person and Organization JSON-LD for every team member without fabricated links', () => {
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

      if (member.id === 'amirhossein-feizi') {
        expect(person?.sameAs).toEqual([member.links.github])
      }
    }
  })

  it('strips filter/pagination queries from canonical and applies noindex, follow on filtered views', () => {
    const filteredProjects = resolvePageSeo({ pathname: '/projects', search: '?member=armin-panahi&tag=React', locale: 'fa' })
    expect(filteredProjects.canonical).toBe(`${DEFAULT_SITE_ORIGIN}/projects`)
    expect(filteredProjects.robots).toBe('noindex, follow')

    const page2Blog = resolvePageSeo({ pathname: '/blog', search: '?page=2', locale: 'en' })
    expect(page2Blog.canonical).toBe(`${DEFAULT_SITE_ORIGIN}/blog`)
    expect(page2Blog.robots).toBe('noindex, follow')
  })

  it('returns noindex, nofollow and omits canonical on unknown routes and entities', () => {
    for (const missingPath of ['/does-not-exist', '/team/unknown-person', '/projects/missing-build', '/blog/unknown-post']) {
      const seo = resolvePageSeo({ pathname: missingPath, locale: 'fa' })
      expect(seo.isNotFound).toBe(true)
      expect(seo.robots).toBe('noindex, nofollow')
      expect(seo.canonical).toBeUndefined()
    }
  })

  it('renders escaped HTML head tags with a single canonical and valid JSON-LD', () => {
    const seo = resolvePageSeo({ pathname: '/blog/impossible-states', locale: 'en' })
    const headHtml = renderSeoHeadTags(seo)
    expect(headHtml).toContain(`<link rel="canonical" href="${DEFAULT_SITE_ORIGIN}/blog/impossible-states" />`)
    expect(headHtml).toContain('property="og:type" content="article"')
    expect(headHtml).toContain('id="prism4-jsonld"')
    expect(headHtml).toContain('"@type":"TechArticle"')
  })

  it('synchronizes document.head via SeoHead without duplicate meta tags across navigations and 404s', async () => {
    renderAppRoute('/team/armin-panahi', 'fa')

    await waitFor(() => {
      expect(document.title).toContain('Armin Panahi')
    })
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${DEFAULT_SITE_ORIGIN}/team/armin-panahi`)
    expect(document.head.querySelector('#prism4-jsonld')?.textContent).toContain('"@type":"ProfilePage"')

    const missing = renderAppRoute('/projects/non-existent-project', 'fa')
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, nofollow')
    })
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(0)
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    missing.unmount()

    renderAppRoute('/projects?member=sam-ghorbani', 'fa')
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow')
    })
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1)
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${DEFAULT_SITE_ORIGIN}/projects`)
  })

  it('maintains valid heading hierarchy without h1->h3 skips, provides descriptive cover alts, and links projects and blog articles bidirectionally', () => {
    for (const article of articles) {
      expect(relatedProjectsForArticle(article, 3).length).toBeGreaterThan(0)
    }
    const prism4 = projects.find((project) => project.id === 'prism4')
    expect(prism4).toBeDefined()
    expect(relatedArticlesForProject(prism4!, 2).length).toBeGreaterThan(0)

    const articleView = renderAppRoute('/blog/reading-lighthouse', 'en')
    const articleMain = articleView.getByRole('main')
    const levels = Array.from(articleMain.querySelectorAll('h1, h2, h3, h4, h5, h6'), (el) => Number.parseInt(el.tagName.slice(1), 10))
    expect(levels[0]).toBe(1)
    for (let i = 1; i < levels.length; i += 1) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
    }
    expect(articleMain.querySelector('a[href^="/projects/"]')).not.toBeNull()
    articleView.unmount()
    cleanup()

    const blogView = renderAppRoute('/blog', 'en')
    const coverAlts = Array.from(blogView.getByRole('main').querySelectorAll('article a img[width="640"]'), (img) => img.getAttribute('alt') ?? '')
    expect(coverAlts.length).toBe(6)
    expect(coverAlts.every((alt) => alt.trim().length > 10)).toBe(true)
    blogView.unmount()
    cleanup()

    const projectView = renderAppRoute('/projects/sam-market', 'en')
    expect(projectView.getByRole('main').querySelector('a[href^="/blog/"]')).not.toBeNull()
    projectView.unmount()
  })
})
