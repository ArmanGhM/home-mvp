// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from '../../../app/router/routes'
import { members } from '../../../shared/data/members'
import { englishProjects } from '../../../shared/data/project-text'
import { projects } from '../../../shared/data/projects'
import { localizePath } from '../../../shared/seo/localePath'

const PERSIAN_SCRIPT_RE = /[\u0600-\u06FF]/

const routers: ReturnType<typeof createMemoryRouter>[] = []

async function renderRoute(path: string, locale: 'fa' | 'en' = 'fa') {
  const target = localizePath(path, locale)
  const resolvedRoutes = await resolveRoutesForLocation(routes, target.split('?')[0])
  const router = createMemoryRouter(resolvedRoutes, { initialEntries: [target] })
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
      expect(englishProjects[project.id]).toBeDefined()
    }
    expect(projects.filter((p) => Boolean(p.image?.src))).toHaveLength(23)
    expect(projects.filter((p) => Boolean(p.links.live))).toHaveLength(15)
  })

  it('renders 6 projects initially in a full-width shell on /projects, supports loading all 32 projects, category/member/tag/search filtering across all 32, theme artwork, and reset in FA and EN', async () => {
    const { container, router } = await renderRoute('/projects', 'fa')
    const main = screen.getByRole('main')
    expect(main.classList.contains('prism-projects-main')).toBe(true)
    expect(main.classList.contains('container')).toBe(false)
    expect(main.querySelector('h1')?.textContent).toContain('پروژه‌های تیم ما')
    expect(main.querySelectorAll('article')).toHaveLength(6)

    // Theme-aware bespoke PRISM4 hero artwork swaps between dark and light assets
    const initialHeroImg = main.querySelector<HTMLImageElement>('header img')
    expect(initialHeroImg?.getAttribute('src')).toContain('prism-hero-dark')
    fireEvent.click(screen.getByRole('button', { name: /تغییر به تم روشن/ }))
    expect(main.querySelector<HTMLImageElement>('header img')?.getAttribute('src')).toContain('prism-hero-light')

    // Stepwise load more appends 6 projects (6 -> 12), then Load All shows 32
    fireEvent.click(screen.getByRole('button', { name: /نمایش ۶ پروژه بیشتر/ }))
    expect(main.querySelectorAll('article')).toHaveLength(12)

    fireEvent.click(screen.getByRole('button', { name: /نمایش همه ۳۲ پروژه/ }))
    expect(main.querySelectorAll('article')).toHaveLength(32)

    // Filter by category type (Live Apps)
    fireEvent.click(screen.getByRole('button', { name: /آنلاین/ }))
    expect(router.state.location.search).toContain('type=live')
    expect(main.querySelectorAll('article')).toHaveLength(15)
    fireEvent.click(screen.getByRole('button', { name: /همه$/ }))

    // Bespoke accessible #member-filter dropdown (replaces native select)
    const memberTrigger = document.getElementById('member-filter') as HTMLButtonElement | null
    expect(memberTrigger).not.toBeNull()
    expect(memberTrigger?.tagName).toBe('BUTTON')
    fireEvent.click(memberTrigger!)
    expect(screen.getByRole('listbox')).toBeDefined()
    fireEvent.click(screen.getByRole('option', { name: /آرمان غلامعلی/ }))
    expect(router.state.location.search).toContain('member=arman-gholamali')
    expect(main.querySelectorAll('article')).toHaveLength(5)

    // Keyboard Escape closes #member-filter menu and switching back to all members restores results
    fireEvent.keyDown(memberTrigger!, { key: 'ArrowDown' })
    expect(screen.getByRole('listbox')).toBeDefined()
    fireEvent.keyDown(memberTrigger!, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.click(memberTrigger!)
    fireEvent.click(screen.getByRole('option', { name: /همه اعضا/ }))
    expect(router.state.location.search).not.toContain('member=')

    // Quick member pill & clear all
    const armanBtn = screen.getByRole('button', { name: /آرمان غلامعلی/ })
    fireEvent.click(armanBtn)
    expect(router.state.location.search).toContain('member=arman-gholamali')
    expect(main.querySelectorAll('article').length).toBe(5)

    // Mobile filter bottom sheet applies draft member filter and renders removable applied strip
    const mobileTriggers = screen.getAllByRole('button', { name: /فیلترها/ })
    fireEvent.click(mobileTriggers[0])
    const sheet = document.getElementById('mobile-projects-filter-dialog')
    expect(sheet).not.toBeNull()
    const samChip = Array.from(sheet?.querySelectorAll('button') ?? []).find((btn) => btn.textContent?.includes('سام قربانی'))
    expect(samChip).toBeDefined()
    if (samChip) fireEvent.click(samChip)
    fireEvent.click(screen.getByRole('button', { name: 'اعمال فیلترها' }))
    expect(document.getElementById('mobile-projects-filter-dialog')).toBeNull()
    expect(router.state.location.search).toContain('member=sam-ghorbani')

    // Clear member and search by query across all 32 projects
    fireEvent.click(screen.getByRole('button', { name: /همه اعضا/ }))
    const searchInput = screen.getByLabelText('جستجو')
    fireEvent.change(searchInput, { target: { value: 'Skip List' } })
    expect(main.querySelectorAll('article')).toHaveLength(1)
    expect(main.textContent).toContain('Skip List Data Structure Implementation')

    // Reset all filters restores initial 6-project display
    const resetButtons = screen.getAllByRole('button', { name: /پاک کردن/ })
    fireEvent.click(resetButtons[0])
    expect(main.querySelectorAll('article')).toHaveLength(6)

    // Expandable technology drawer toggles and filters by tag across all 32 projects
    const techToggle = screen.getByRole('button', { name: /فناوری‌ها/ })
    expect(techToggle.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(techToggle)
    expect(techToggle.getAttribute('aria-expanded')).toBe('true')
    const reactCheckbox = screen.getByLabelText(/React\s*\d*/i)
    fireEvent.click(reactCheckbox)
    expect(router.state.location.search).toContain('tag=React')
    expect(main.querySelectorAll('article').length).toBeGreaterThan(0)
    expect(main.querySelectorAll('article').length).toBeLessThan(32)

    // English mode + URL tag query opens drawer automatically with localized English title
    cleanup()
    const enView = await renderRoute('/projects?tag=Three.js', 'en')
    const enMain = screen.getByRole('main')
    expect(enMain.classList.contains('prism-projects-main')).toBe(true)
    expect(enMain.querySelector('h1')?.textContent).toContain('PRISM4 projects')
    expect(enMain.querySelector('#projects-tag-drawer')).not.toBeNull()
    expect(enMain.querySelectorAll('article')).toHaveLength(1)
    expect(enMain.textContent).toContain('Molecular Planet')
    expect(enMain.textContent).not.toMatch(PERSIAN_SCRIPT_RE)
    expect(container).toBeDefined()
    expect(enView.router.state.location.pathname).toBe('/en/projects')
    expect(enView.router.state.location.search).toBe('?tag=Three.js')
  })

  it('localizes all 32 projects to English on /en/projects without leaking Persian text and supports live FA/EN toggling and English search', async () => {
    const { router } = await renderRoute('/projects', 'fa')
    const langBtn = screen.getByRole('button', { name: /تغییر زبان به انگلیسی/i })
    fireEvent.click(langBtn)

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/en/projects')
      expect(document.documentElement.lang).toBe('en')
      expect(document.documentElement.dir).toBe('ltr')
    })

    const showAllBtn = await screen.findByRole('button', { name: /Show all 32 projects/i })
    const main = screen.getByRole('main')
    expect(main.textContent).not.toMatch(PERSIAN_SCRIPT_RE)

    fireEvent.click(showAllBtn)
    expect(main.querySelectorAll('article')).toHaveLength(32)
    expect(main.textContent).not.toMatch(PERSIAN_SCRIPT_RE)

    for (const project of projects) {
      const en = englishProjects[project.id]
      expect(main.textContent).toContain(en.title)
      if (en.title !== project.title) {
        expect(main.textContent).not.toContain(project.title)
      }
      if (project.image?.src) {
        const imgs = Array.from(main.querySelectorAll('img')).map((img) => img.getAttribute('alt') ?? '')
        for (const alt of imgs) {
          expect(alt).not.toMatch(PERSIAN_SCRIPT_RE)
        }
      }
    }

    // Searching by an English keyword finds Persian-canonical projects like Sam Market and Sabzkale
    const searchInput = screen.getByLabelText('Search')
    fireEvent.change(searchInput, { target: { value: 'grocery' } })
    expect(main.textContent).toContain('Sam Market')
    expect(main.textContent).toContain('Sabzkale')
    expect(main.textContent).not.toMatch(PERSIAN_SCRIPT_RE)
  })

  it('renders every migrated project detail page with rich dossier sections, contributors, explained stack links, and verified URLs in FA and EN', async () => {
    const { getProjectDossier } = await import('../../../shared/data/project-details')
    for (const project of projects) {
      const dossier = getProjectDossier(project)
      const { unmount } = await renderRoute(`/projects/${encodeURIComponent(project.id)}`, 'fa')
      const main = screen.getByRole('main')
      expect(main.classList.contains('prism-projects-main')).toBe(true)
      expect(main.classList.contains('container')).toBe(false)
      expect(main.querySelector('h1')?.textContent).toBe(project.title)
      expect(main.textContent).toContain(project.summary)
      expect(main.textContent).toContain(dossier.overview.purposeAndNeed.fa)
      expect(main.textContent).toContain(dossier.features[0]?.title.fa)
      expect(main.textContent).not.toContain('مراحل توسعه')
      expect(main.textContent).not.toContain('Development stages')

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

      unmount()
      cleanup()

      // Verify full English dossier localization with zero leftover Persian characters
      const enText = englishProjects[project.id]
      const enView = await renderRoute(`/projects/${encodeURIComponent(project.id)}`, 'en')
      const enMain = screen.getByRole('main')
      expect(enMain.querySelector('h1')?.textContent).toBe(enText.title)
      expect(enMain.textContent).toContain(enText.summary)
      expect(enMain.textContent).toContain(dossier.overview.purposeAndNeed.en)
      expect(enMain.textContent).toContain(dossier.features[0]?.title.en)
      expect(enMain.textContent).not.toMatch(PERSIAN_SCRIPT_RE)
      for (const img of Array.from(enMain.querySelectorAll('img'))) {
        expect(img.getAttribute('alt') ?? '').not.toMatch(PERSIAN_SCRIPT_RE)
      }

      enView.unmount()
      cleanup()
    }
  }, 15000)

  it('renders localized English project titles without Persian leakage on Home, Team, and Member pages', async () => {
    for (const path of ['/', '/team', ...members.map((m) => `/team/${m.slug}`)]) {
      const { unmount } = await renderRoute(path, 'en')
      const main = screen.getByRole('main')
      expect(main.textContent).not.toMatch(PERSIAN_SCRIPT_RE)
      for (const img of Array.from(main.querySelectorAll('img'))) {
        expect(img.getAttribute('alt') ?? '').not.toMatch(PERSIAN_SCRIPT_RE)
      }
      unmount()
      cleanup()
    }
  })
})
