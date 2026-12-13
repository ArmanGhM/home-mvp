// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from './routes'
import { members } from '../../shared/data/members'
import { projects } from '../../shared/data/projects'
import { projectText } from '../../shared/data/project-text'
import { articles } from '../../shared/data/articles'
import { articleText } from '../../shared/data/article-text'
import { dictionaries } from '../../shared/prism-design/i18n'
import { localizePath } from '../../shared/seo/localePath'

// Only browser APIs absent in jsdom are simulated. The route tree, providers and pages are real.
const scrollIntoView = vi.fn()
const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
const routers: ReturnType<typeof createMemoryRouter>[] = []
const article = articles[0]

beforeEach(() => {
  window.localStorage.clear()
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal('matchMedia', (media: string): MediaQueryList => ({
    matches: media === '(prefers-reduced-motion: reduce)',
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    },
  )
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  scrollIntoView.mockClear()
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView })
})

afterEach(() => {
  cleanup()
  for (const router of routers.splice(0)) router.dispose()
  window.localStorage.clear()
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  document.documentElement.classList.remove('dark')
  document.documentElement.style.removeProperty('color-scheme')
  if (scrollDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  else Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function renderRoute(path: string, locale: 'fa' | 'en' = 'en') {
  const target = localizePath(path, locale)
  const resolved = await resolveRoutesForLocation(routes, target)
  const router = createMemoryRouter(resolved, { initialEntries: [target] })
  routers.push(router)
  const view = render(<RouterProvider router={router} />)
  return { ...view, router }
}

function sharedChrome(container: HTMLElement, locale: 'en' | 'fa' = 'en') {
  const shell = container.querySelector('.prism-layout')
  expect(shell).not.toBeNull()
  const header = container.querySelectorAll<HTMLElement>('.prism-layout > .prism-design > header')
  const footer = container.querySelectorAll<HTMLElement>('.prism-layout > .prism-design > footer')
  expect(header).toHaveLength(1)
  expect(footer).toHaveLength(1)
  const main = screen.getByRole('main')
  expect(container.querySelectorAll('main')).toHaveLength(1)
  expect(main.id).toBe('main-content')

  // Feature-local headers and card footers are not the global site chrome.
  const banners = screen.getAllByRole('banner').filter((element) => !main.contains(element))
  const contentinfos = screen.getAllByRole('contentinfo').filter((element) => !main.contains(element))
  expect(banners).toEqual([header[0]])
  expect(contentinfos).toEqual([footer[0]])

  const { mainNav, mobileNav, footerNav } = dictionaries[locale].a11y
  const nav = container.querySelectorAll(`nav[aria-label="${mobileNav}"]`)
  expect(nav).toHaveLength(1)
  // Also reject duplicate global navigation mounted inside feature content.
  for (const label of [mainNav, mobileNav, footerNav]) {
    expect(main.querySelector(`nav[aria-label="${label}"]`)).toBeNull()
  }
  expect(main.querySelector('a[href="#main-content"]')).toBeNull()
  return { header: header[0], footer: footer[0], main }
}

function clickLink(root: HTMLElement, href: string) {
  const link = root.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)
  if (!link) throw new Error(`Missing link: ${href}`)
  fireEvent.click(link)
}

describe('SiteLayout with the production route tree', () => {
  it('renders Home, the shared chrome, and non-interactive About principles', async () => {
    const { container } = await renderRoute('/en', 'en')
    const { main } = sharedChrome(container)
    expect(main.querySelector('#hero-title')).not.toBeNull()
    const about = main.querySelector('#about')
    expect(about).not.toBeNull()
    expect(about?.querySelectorAll('button, [role="button"], [tabindex="0"]')).toHaveLength(0)
    for (const id of ['team', 'projects', 'insights', 'contact']) {
      expect(main.querySelector(`#${id}`)).not.toBeNull()
    }
    const hero = main.querySelector('#top')
    expect(hero?.getAttribute('data-perf')).toBe('lite')
    expect(hero?.querySelectorAll('img[loading="eager"][fetchpriority="high"]')).toHaveLength(1)
    expect(main.querySelectorAll('#team img[loading="eager"], #projects img[loading="eager"], #insights img[loading="eager"]')).toHaveLength(0)
    expect(document.activeElement).toBe(main.querySelector('h1'))
  })

  it('renders identical canonical member cards in Home and Team', async () => {
    const { container, router } = await renderRoute('/en', 'en')
    const homeCards = Array.from(container.querySelectorAll('#team .canonical-member-card article'), (card) => card.outerHTML)
    expect(homeCards).toHaveLength(members.length)
    expect(homeCards.length).toBeGreaterThan(0)

    await act(async () => {
      await router.navigate('/en/team')
    })

    const teamCards = Array.from(container.querySelectorAll('#team-members article'), (card) => card.outerHTML)
    expect(teamCards).toEqual(homeCards)
  })

  it('renders the canonical Team cards and uses the same chrome when navigating to Projects', async () => {
    const { container, router } = await renderRoute('/en/team', 'en')
    const { header, main } = sharedChrome(container)
    for (const member of members) {
      expect(main.querySelector(`a[href="/en/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    clickLink(header, '/en/projects')
    await waitFor(() => expect(router.state.location.pathname).toBe('/en/projects'))
    await waitFor(() => expect(sharedChrome(container).main.querySelectorAll('article')).toHaveLength(6))
    const current = sharedChrome(container)
    expect(current.header).toBe(header)
    fireEvent.click(within(current.main).getByRole('button', { name: /Show all 32 projects/ }))
    for (const project of projects) {
      expect(current.main.querySelector(`a[href="/en/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
    expect(document.activeElement).toBe(current.main.querySelector('h1'))
    const project = projects[0]
    if (!project) throw new Error('Expected a canonical project')
    clickLink(current.main, `/en/projects/${encodeURIComponent(project.id)}`)
    await waitFor(() => expect(router.state.location.pathname).toBe(`/en/projects/${encodeURIComponent(project.id)}`))
    await waitFor(() => expect(sharedChrome(container).main.querySelector('h1')?.textContent).toBe(projectText(project, true).title))
  })

  it('keeps BlogShell as a reading surface on the blog list and detail', async () => {
    const { container, router } = await renderRoute('/en/blog', 'en')
    const { header, footer, main } = sharedChrome(container)
    const blog = container.querySelector('#blog-top')
    expect(blog?.contains(main)).toBe(true)
    expect(blog?.contains(header)).toBe(false)
    expect(blog?.contains(footer)).toBe(false)
    expect(blog?.querySelector('nav[aria-label="Main"], nav[aria-label="Mobile bottom navigation"]')).toBeNull()
    for (const item of articles.slice(0, 6)) {
      expect(main.querySelector(`a[href="/en/blog/${encodeURIComponent(item.slug)}"]`)).not.toBeNull()
    }
    fireEvent.click(within(main).getByRole('button', { name: 'Page 2' }))
    for (const item of articles.slice(6)) {
      expect(main.querySelector(`a[href="/en/blog/${encodeURIComponent(item.slug)}"]`)).not.toBeNull()
    }
    fireEvent.click(within(main).getByRole('button', { name: 'Page 1' }))
    const href = `/en/blog/${encodeURIComponent(article.slug)}`
    clickLink(main, href)
    await waitFor(() => expect(router.state.location.pathname).toBe(href))
    await waitFor(() => expect(sharedChrome(container).main.querySelector('h1')?.textContent).toBe(articleText(article, true).title))
    const current = sharedChrome(container)
    expect(current.header).toBe(header)
    expect(current.footer).toBe(footer)
    expect(document.activeElement).toBe(current.main.querySelector('h1'))
  })

  it('updates URL locale and shares theme across routes and a fresh router mount', async () => {
    const { container, router, unmount } = await renderRoute('/en/blog', 'en')
    const { header } = sharedChrome(container)
    fireEvent.click(within(header).getByRole('button', { name: /Switch language to Persian/ }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/blog'))
    const lightBtn = await within(header).findByRole('button', { name: dictionaries.fa.a11y.switchToLight })
    fireEvent.click(lightBtn)
    expect(document.documentElement.lang).toBe('fa')
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('prism4-lang')).toBe('fa')
    expect(window.localStorage.getItem('prism4-theme')).toBe('light')
    expect(container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('light')
    await waitFor(() => expect(document.title).toBe('وبلاگ | PRISM4'))
    for (const path of ['/team', '/projects', '/', `/blog/${encodeURIComponent(article.slug)}`]) {
      await act(async () => {
        await router.navigate(path)
      })
      sharedChrome(container, 'fa')
      expect(container.querySelector('.prism-layout')?.getAttribute('data-theme')).toBe('light')
      expect(document.documentElement.dir).toBe('rtl')
    }
    unmount()
    const fresh = await renderRoute('/blog', 'fa')
    const restored = sharedChrome(fresh.container, 'fa')
    expect(fresh.container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('light')
    expect(document.documentElement.lang).toBe('fa')
    fireEvent.click(within(restored.header).getByRole('button', { name: /تغییر زبان به انگلیسی/ }))
    await waitFor(() => expect(fresh.router.state.location.pathname).toBe('/en/blog'))
    const darkBtn = await within(restored.header).findByRole('button', { name: dictionaries.en.a11y.switchToDark })
    fireEvent.click(darkBtn)
    expect(document.documentElement.dir).toBe('ltr')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('prism4-lang')).toBe('en')
    expect(window.localStorage.getItem('prism4-theme')).toBe('dark')
    expect(fresh.container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('dark')
  })

  it('preserves query and hash when toggling language between FA and EN URLs', async () => {
    const { container, router } = await renderRoute('/projects?tag=React#list', 'fa')
    const { header } = sharedChrome(container, 'fa')
    fireEvent.click(within(header).getByRole('button', { name: /تغییر زبان به انگلیسی/ }))
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/en/projects')
      expect(router.state.location.search).toBe('?tag=React')
      expect(router.state.location.hash).toBe('#list')
    })
  })

  it('moves focus on footer hash navigation and Skip to Content without smooth scrolling in reduced motion', async () => {
    const { container, router } = await renderRoute('/en/blog', 'en')
    const { footer } = sharedChrome(container)
    clickLink(footer, '/en#contact')
    await waitFor(() => expect(router.state.location.hash).toBe('#contact'))
    await waitFor(() => expect(sharedChrome(container).main.querySelector('#contact')).not.toBeNull())
    const { main, header } = sharedChrome(container)
    const target = main.querySelector('#contact')
    expect(target).not.toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(target))
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' })
    scrollIntoView.mockClear()
    const skip = header.querySelector<HTMLAnchorElement>('a[href="#main-content"]')
    if (!skip) throw new Error('Missing skip link')
    skip.focus()
    fireEvent.click(skip)
    expect(document.activeElement).toBe(main)
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' })
  })

  it('preserves the shared chrome on unknown routes and unknown blog articles', async () => {
    const { container, router } = await renderRoute('/en/missing-route', 'en')
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
    await act(async () => {
      await router.navigate('/en/blog/missing-article')
    })
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })

  it('aligns Team, Member, Projects, ProjectDetail, and Blog routes to the shared container shell without nested max-width caps', async () => {
    const { container, router } = await renderRoute('/en/team', 'en')
    let current = sharedChrome(container)
    expect(current.main.classList.contains('prism-page-main')).toBe(true)
    expect(current.main.classList.contains('container')).toBe(false)
    expect(current.main.querySelectorAll('.prism-container').length).toBe(1)

    const firstMember = members[0]
    await act(async () => {
      await router.navigate(`/en/team/${encodeURIComponent(firstMember.slug)}`)
    })
    current = sharedChrome(container)
    expect(current.main.classList.contains('prism-page-main')).toBe(true)
    expect(current.main.querySelectorAll('.prism-container').length).toBe(1)

    await act(async () => {
      await router.navigate('/en/projects')
    })
    current = sharedChrome(container)
    expect(current.main.classList.contains('prism-projects-main')).toBe(true)
    expect(current.main.querySelectorAll('.prism-container').length).toBe(4)

    const firstProject = projects[0]
    await act(async () => {
      await router.navigate(`/en/projects/${encodeURIComponent(firstProject.id)}`)
    })
    current = sharedChrome(container)
    expect(current.main.classList.contains('prism-projects-main')).toBe(true)
    expect(current.main.querySelectorAll('.prism-container').length).toBeGreaterThanOrEqual(2)
  })
})
