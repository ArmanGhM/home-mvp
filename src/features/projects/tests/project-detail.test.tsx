// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../../../app/router/routes'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import type { Project } from '../../../shared/types/content'
import { ProjectDetailView } from '../pages/ProjectDetailPage'

const routers: ReturnType<typeof createMemoryRouter>[] = []

function renderProjectRoute(path: string, locale: 'fa' | 'en' = 'fa') {
  window.localStorage.setItem('prism4-lang', locale)
  const router = createMemoryRouter(routes, { initialEntries: [path] })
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

describe('ProjectDetailPage', () => {
  it('displays all Sam Market project details, creator link, tags, and live/repo links while omitting development stages and problem/solution/review sections', () => {
    const samMarket = projects[0]
    const creator = members.find((m) => m.id === samMarket.memberIds[0])
    expect(samMarket).toBeDefined()
    expect(creator).toBeDefined()

    const { container } = renderProjectRoute('/projects/sam-market', 'fa')
    const main = screen.getByRole('main')

    expect(main.querySelector('h1')?.textContent).toBe(samMarket.title)
    expect(main.textContent).toContain('نمونه‌کار')
    expect(main.textContent).toContain(samMarket.summary)

    expect(main.textContent).not.toContain('مراحل توسعه')
    expect(main.querySelector('#project-development-stages')).toBeNull()
    for (const stage of samMarket.learnings) {
      expect(main.textContent).not.toContain(stage)
    }

    expect(main.textContent).toContain(creator!.name)
    expect(main.querySelector(`a[href="/team/${encodeURIComponent(creator!.slug)}"]`)).not.toBeNull()

    for (const tag of samMarket.tags) {
      expect(main.textContent).toContain(tag)
    }

    const liveLink = main.querySelector<HTMLAnchorElement>(`a[href="${samMarket.links.live}"]`)
    const repoLink = main.querySelector<HTMLAnchorElement>(`a[href="${samMarket.links.repository}"]`)
    expect(liveLink).not.toBeNull()
    expect(repoLink).not.toBeNull()
    expect(liveLink?.getAttribute('target')).toBe('_blank')
    expect(repoLink?.getAttribute('target')).toBe('_blank')

    expect(main.textContent).not.toContain(samMarket.problem)
    expect(main.textContent).not.toContain(samMarket.solution)
    expect(main.textContent).not.toContain('شرح مسئله')
    expect(main.textContent).not.toContain('حل مسئله')
    expect(main.textContent).not.toContain('مرور مسئله')
    expect(container.querySelector('a[href="/projects"]')).not.toBeNull()
  })

  it('renders another project record dynamically with bespoke specimen artwork and without development stages', () => {
    window.localStorage.setItem('prism4-lang', 'en')
    const customProject: Project = {
      id: 'prism-telemetry',
      title: 'PRISM Telemetry Console',
      summary: 'A dynamic observability dashboard for distributed frontend telemetry.',
      problem: 'Problem statement text that must stay hidden.',
      solution: 'Solution text that must stay hidden.',
      learnings: ['Configured event ingestion pipeline', 'Built real-time metrics filtering'],
      tags: ['TypeScript', 'Vite', 'Vitest'],
      memberIds: ['armin-panahi'],
      links: {
        live: 'https://example.com/telemetry',
        repository: 'https://github.com/example/telemetry',
      },
    }

    const { container } = render(
      <MemoryRouter>
        <DesignProviders>
          <ProjectDetailView project={customProject} />
        </DesignProviders>
      </MemoryRouter>,
    )

    expect(container.querySelector('h1')?.textContent).toBe('PRISM Telemetry Console')
    expect(container.textContent).toContain('Selected Work')
    expect(container.textContent).toContain(customProject.summary)
    expect(container.textContent).not.toContain('Development stages')
    expect(container.textContent).not.toContain('Configured event ingestion pipeline')
    expect(container.textContent).not.toContain('Built real-time metrics filtering')
    expect(container.querySelector('svg')).not.toBeNull()
    expect(container.textContent).toContain('Armin Panahi')
    expect(container.querySelector('a[href="/team/armin-panahi"]')).not.toBeNull()
    expect(container.textContent).toContain('TypeScript')
    expect(container.textContent).toContain('Vitest')
    expect(container.querySelector('a[href="https://example.com/telemetry"]')).not.toBeNull()
    expect(container.querySelector('a[href="https://github.com/example/telemetry"]')).not.toBeNull()
    expect(container.textContent).not.toContain('Problem statement text that must stay hidden.')
    expect(container.textContent).not.toContain('Solution text that must stay hidden.')
    expect(container.textContent).not.toContain('سام مارکت')
  })

  it('renders NotFoundPage for unknown project IDs', () => {
    renderProjectRoute('/projects/nonexistent-project', 'en')
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
