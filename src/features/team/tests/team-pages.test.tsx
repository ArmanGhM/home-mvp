// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from '../../../app/router/routes'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember } from '../../../shared/data/team-contributions'
import { localizePath } from '../../../shared/seo/localePath'

const routers: ReturnType<typeof createMemoryRouter>[] = []

async function renderTeamRoute(path: string, locale: 'fa' | 'en' = 'fa') {
  const target = localizePath(path, locale)
  const resolvedRoutes = await resolveRoutesForLocation(routes, target.split('?')[0])
  const router = createMemoryRouter(resolvedRoutes, { initialEntries: [target] })
  routers.push(router)
  return render(<RouterProvider router={router} />)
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

describe('Team directory and member profile pages', () => {
  it('renders the studio group hero, all 4 canonical members, and bilingual directory content on /team', async () => {
    const faView = await renderTeamRoute('/team', 'fa')
    const faMain = screen.getByRole('main')
    expect(faMain.querySelector('h1')?.textContent).toContain('توسعه دهندگان')
    const faHeroImgs = faMain.querySelectorAll<HTMLImageElement>('[data-testid="team-hero-stage"] img')
    expect(faHeroImgs).toHaveLength(1)
    const faHeroImg = faHeroImgs[0] ?? null
    expect(faHeroImg).not.toBeNull()
    expect(faHeroImg?.getAttribute('loading')).toBe('eager')
    expect(faHeroImg?.getAttribute('fetchpriority')).toBe('high')
    const uniqueAvatars = new Set(members.map((member) => member.avatar?.src).filter(Boolean))
    expect(uniqueAvatars.size).toBe(members.length)
    for (const member of members) {
      expect(faMain.textContent).toContain(member.name)
      expect(faMain.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
      const cardImgs = Array.from(faMain.querySelectorAll<HTMLImageElement>('#team-members article img')).filter((img) => img.getAttribute('alt') === member.avatar?.alt)
      expect(cardImgs).toHaveLength(1)
      expect(cardImgs[0]?.getAttribute('src')).toBe(member.avatar?.src)
    }
    faView.unmount()

    await renderTeamRoute('/team', 'en')
    const enMain = screen.getByRole('main')
    expect(enMain.querySelector('h1')?.textContent).toContain('developers')
    for (const member of members) {
      expect(enMain.textContent).toContain(memberText(member, true).name)
      expect(enMain.querySelector(`a[href="/en/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
  })

  it('switches between all 4 team members in the interactive contribution explorer via click and keyboard', async () => {
    await renderTeamRoute('/team', 'en')
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(members.length)
    expect(tabs[0]?.getAttribute('aria-selected')).toBe('true')

    const sam = members.find((m) => m.id === 'sam-ghorbani')
    if (!sam) throw new Error('Expected Sam Ghorbani in canonical members')
    const samTab = document.getElementById(`team-tab-${sam.id}`)
    if (!samTab) throw new Error('Missing Sam explorer tab')

    fireEvent.click(samTab)
    expect(samTab.getAttribute('aria-selected')).toBe('true')
    const panel = screen.getByRole('tabpanel')
    expect(panel.textContent).toContain('Package C')
    expect(panel.textContent).toContain('0 published articles')

    fireEvent.keyDown(samTab, { key: 'ArrowRight' })
    const amir = members[3]
    if (!amir) throw new Error('Expected Amirhossein Feizi at index 3')
    const amirTab = document.getElementById(`team-tab-${amir.id}`)
    expect(amirTab?.getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('tabpanel').textContent).toContain('Package D')
  })

  it('renders complete member profile, verified contributions, PDF resume, skills, experience, education, and omits empty sections for every teammate', async () => {
    for (const member of members) {
      const view = await renderTeamRoute(`/team/${encodeURIComponent(member.slug)}`, 'fa')
      const main = screen.getByRole('main')
      expect(main.querySelector('h1')?.textContent).toBe(member.name)
      expect(main.textContent).toContain(member.bio)
      expect(main.textContent).toContain(member.role)

      const contrib = contributionForMember(member.id)
      const contribSection = main.querySelector('[aria-labelledby="member-contributions"]')
      expect(contribSection).not.toBeNull()
      if (contrib) {
        expect(contribSection?.textContent).toContain(contrib.packageTitle.fa)
      }

      for (const skill of member.skills) {
        expect(main.textContent).toContain(skill)
      }

      const resumeLink = main.querySelector<HTMLAnchorElement>(`a[href$="${member.resumePdf}"]`)
      expect(resumeLink).not.toBeNull()
      expect(resumeLink?.hasAttribute('download')).toBe(true)

      const memberProjects = projectsForMember(member.id)
      const projectsSection = main.querySelector('[aria-labelledby="member-projects"]')
      if (memberProjects.length > 0) {
        expect(projectsSection).not.toBeNull()
        expect(projectsSection?.querySelector(`a[href="/projects?member=${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
      } else {
        expect(projectsSection).toBeNull()
      }

      const memberArticles = articlesForMember(member.id)
      const articlesSection = main.querySelector('[aria-labelledby="member-articles"]')
      if (memberArticles.length > 0) {
        expect(articlesSection).not.toBeNull()
        for (const article of memberArticles) {
          expect(articlesSection?.querySelector(`a[href="/blog/${encodeURIComponent(article.slug)}"]`)).not.toBeNull()
        }
      } else {
        expect(articlesSection).toBeNull()
      }

      view.unmount()
      cleanup()
    }
  })

  it('renders localized English member profiles and NotFoundPage on unknown member slugs', async () => {
    const arman = members[0]
    const view = await renderTeamRoute(`/team/${encodeURIComponent(arman.slug)}`, 'en')
    const main = screen.getByRole('main')
    const localized = memberText(arman, true)
    const masthead = main.querySelector('article > div.prism-container > header')
    expect(masthead).not.toBeNull()
    expect(masthead?.querySelector('img')).not.toBeNull()
    expect(masthead?.querySelector('h1')?.textContent).toBe(localized.name)
    expect(masthead?.textContent).toContain(localized.bio)
    expect(masthead?.textContent).toContain('Download Resume (PDF)')
    expect(main.querySelector('h1')?.textContent).toBe(localized.name)
    expect(main.textContent).toContain(localized.bio)
    expect(main.textContent).toContain('Download Resume (PDF)')
    expect(main.querySelector('[aria-labelledby="member-contributions"]')?.textContent).toContain('Package A')
    view.unmount()
    cleanup()

    await renderTeamRoute('/team/unknown-member', 'en')
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
