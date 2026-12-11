// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../../../app/router/routes'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'

const routers: ReturnType<typeof createMemoryRouter>[] = []

function renderRoute(path: string, locale: 'fa' | 'en' = 'fa') {
  window.localStorage.setItem('prism4-lang', locale)
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  routers.push(router)
  return { ...render(<RouterProvider router={router} />), router }
}

beforeEach(() => {
  window.localStorage.clear()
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
})

afterEach(() => {
  cleanup()
  for (const router of routers.splice(0)) router.dispose()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Projects catalog and detail experience', () => {
  it('migrates all 32 canonical projects with valid member references and covers', () => {
    expect(projects).toHaveLength(32)
    const ids = new Set(projects.map((p) => p.id))
    expect(ids.size).toBe(32)
    const memberIds = new Set(members.map((m) => m.id))
    for (const project of projects) {
      expect(project.memberIds.length).toBeGreaterThan(0)
      for (const id of project.memberIds) {
        expect(memberIds.has(id)).toBe(true)
      }
      expect(project.links.repository).toBeTruthy()
    }
    expect(projects.filter((p) => Boolean(p.image?.src))).toHaveLength(23)
    expect(projects.filter((p) => Boolean(p.links.live))).toHaveLength(15)
  })

  it('renders all 32 projects in a full-width shell on /projects and supports search, member filtering, expandable tag drawer, theme artwork, and reset in FA and EN', () => {
    const { container, router } = renderRoute('/projects', 'fa')
    const main = screen.getByRole('main')
    expect(main.classList.contains('prism-projects-main')).toBe(true)
    expect(main.classList.contains('container')).toBe(false)
    expect(main.querySelector('h1')?.textContent).toContain('پروژه‌های تیم ما')
    expect(main.querySelectorAll('article')).toHaveLength(32)

    // Theme-aware bespoke PRISM4 hero artwork swaps between dark and light assets
    const initialHeroImg = main.querySelector<HTMLImageElement>('header img')
    expect(initialHeroImg?.getAttribute('src')).toContain('prism-hero-dark')
    fireEvent.click(screen.getByRole('button', { name: /تغییر به تم روشن/ }))
    expect(main.querySelector<HTMLImageElement>('header img')?.getAttribute('src')).toContain('prism-hero-light')

    // Filter by member button
    const armanBtn = screen.getByRole('button', { name: /آرمان غلامعلی/ })
    fireEvent.click(armanBtn)
    expect(router.state.location.search).toContain('member=arman-gholamali')
    expect(main.querySelectorAll('article').length).toBe(5)

    // Clear member and search by query
    fireEvent.click(screen.getByRole('button', { name: /همه اعضا/ }))
    const searchInput = screen.getByLabelText('جستجو')
    fireEvent.change(searchInput, { target: { value: 'Skip List' } })
    expect(main.querySelectorAll('article')).toHaveLength(1)
    expect(main.textContent).toContain('Skip List Data Structure Implementation')

    // Reset all filters restores full catalog
    const resetButtons = screen.getAllByRole('button', { name: /پاک کردن/ })
    fireEvent.click(resetButtons[0])
    expect(main.querySelectorAll('article')).toHaveLength(32)

    // Expandable technology drawer toggles and filters by tag
    const techToggle = screen.getByRole('button', { name: /فناوری‌ها/ })
    expect(techToggle.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(techToggle)
    expect(techToggle.getAttribute('aria-expanded')).toBe('true')
    const reactCheckbox = screen.getByLabelText(/React\s*\d*/i)
    fireEvent.click(reactCheckbox)
    expect(router.state.location.search).toContain('tag=React')
    expect(main.querySelectorAll('article').length).toBeGreaterThan(0)
    expect(main.querySelectorAll('article').length).toBeLessThan(32)

    // English mode + URL tag query opens drawer automatically
    cleanup()
    const enView = renderRoute('/projects?tag=Three.js', 'en')
    const enMain = screen.getByRole('main')
    expect(enMain.classList.contains('prism-projects-main')).toBe(true)
    expect(enMain.querySelector('h1')?.textContent).toContain('PRISM4 projects')
    expect(enMain.querySelector('#projects-tag-drawer')).not.toBeNull()
    expect(enMain.querySelectorAll('article')).toHaveLength(1)
    expect(enMain.textContent).toContain('سیاره مولکولی')
    expect(container).toBeDefined()
    expect(enView.router.state.location.search).toBe('?tag=Three.js')
  })

  it('renders every migrated project detail page with stages, creators, stack filter links, and related projects', () => {
    for (const project of projects) {
      const { unmount } = renderRoute(`/projects/${encodeURIComponent(project.id)}`, 'fa')
      const main = screen.getByRole('main')
      expect(main.classList.contains('prism-projects-main')).toBe(true)
      expect(main.classList.contains('container')).toBe(false)
      expect(main.querySelector('h1')?.textContent).toBe(project.title)
      expect(main.textContent).toContain(project.summary)

      for (const stage of project.learnings) {
        expect(main.textContent).toContain(stage)
      }
      for (const memberId of project.memberIds) {
        const member = members.find((m) => m.id === memberId)
        expect(member).toBeDefined()
        expect(main.querySelector(`a[href="/team/${encodeURIComponent(member!.slug)}"]`)).not.toBeNull()
      }
      for (const tag of project.tags) {
        expect(main.querySelector(`a[href="/projects?tag=${encodeURIComponent(tag)}"]`)).not.toBeNull()
      }
      if (project.links.repository) {
        expect(main.querySelector(`a[href="${project.links.repository}"]`)).not.toBeNull()
      }
      if (project.links.live) {
        expect(main.querySelector(`a[href="${project.links.live}"]`)).not.toBeNull()
      }

      expect(main.textContent).not.toContain(project.problem)
      expect(main.textContent).not.toContain(project.solution)
      unmount()
      cleanup()
    }
  })
})
