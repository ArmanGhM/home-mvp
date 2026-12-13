// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from '../../../app/router/routes'
import { members } from '../../../shared/data/members'
import { getProjectDossier } from '../../../shared/data/project-details'
import { projects } from '../../../shared/data/projects'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { localizePath } from '../../../shared/seo/localePath'
import type { Project } from '../../../shared/types/content'
import { ProjectDetailView } from '../pages/ProjectDetailPage'

const routers: ReturnType<typeof createMemoryRouter>[] = []

async function renderProjectRoute(path: string, locale: 'fa' | 'en' = 'fa') {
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
  if (typeof IntersectionObserver === 'undefined') {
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
  }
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
  it('renders comprehensive Sam Market dossier sections, preview lightbox, stack explanations, and verified links', async () => {
    const samMarket = projects[0]
    const dossier = getProjectDossier(samMarket)
    const creator = members.find((m) => m.id === samMarket.memberIds[0])
    expect(samMarket).toBeDefined()
    expect(creator).toBeDefined()

    const { container } = await renderProjectRoute('/projects/sam-market', 'fa')
    const main = screen.getByRole('main')

    expect(main.querySelector('h1')?.textContent).toBe(samMarket.title)
    expect(main.textContent).toContain(dossier.category.fa)
    expect(main.textContent).toContain(dossier.deliveryStatus.fa)
    expect(main.textContent).toContain(samMarket.summary)

    for (const id of ['project-overview', 'project-features', 'project-stack', 'project-implementation', 'project-contributors', 'project-metadata']) {
      expect(main.querySelector(`#${id}`)).not.toBeNull()
    }

    expect(main.textContent).toContain(dossier.overview.purposeAndNeed.fa)
    expect(main.textContent).toContain(dossier.overview.audienceAndUseCase.fa)
    expect(main.textContent).toContain(dossier.overview.distinctiveHighlight.fa)
    expect(main.textContent).toContain(dossier.features[0]?.title.fa)
    expect(main.textContent).toContain(dossier.implementation.architecture.fa)
    expect(main.textContent).toContain(dossier.contributorRoles[creator!.id]?.fa)
    expect(main.textContent).not.toContain('مراحل توسعه')

    expect(main.querySelector(`a[href="/team/${encodeURIComponent(creator!.slug)}"]`)).not.toBeNull()
    expect(main.querySelector(`a[href="/projects?member=${encodeURIComponent(creator!.slug)}"]`)).not.toBeNull()

    for (const tag of samMarket.tags) {
      expect(main.querySelector(`a[href="/projects?tag=${encodeURIComponent(tag)}"]`)).not.toBeNull()
      expect(main.textContent).toContain(dossier.technologiesExplained[tag]?.fa)
    }

    const inspectButton = screen.getByRole('button', { name: /بزرگ‌نمایی پیش‌نمایش/ })
    fireEvent.click(inspectButton)
    expect(screen.getByRole('dialog')).toBeDefined()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()

    const liveLink = main.querySelector<HTMLAnchorElement>(`a[href="${samMarket.links.live}"]`)
    const repoLink = main.querySelector<HTMLAnchorElement>(`a[href="${samMarket.links.repository}"]`)
    expect(liveLink).not.toBeNull()
    expect(repoLink).not.toBeNull()
    expect(liveLink?.getAttribute('target')).toBe('_blank')
    expect(repoLink?.getAttribute('target')).toBe('_blank')
    expect(container.querySelector('a[href="/projects"]')).not.toBeNull()
  })

  it('renders schematic specimen artwork and honest missing-source transparency notes for projects without screenshots', async () => {
    const kargah = projects.find((item) => item.id === 'kargah')
    expect(kargah).toBeDefined()
    const dossier = getProjectDossier(kargah!)

    const { container } = await renderProjectRoute('/projects/kargah', 'en')
    const main = screen.getByRole('main')

    expect(main.textContent).toContain('PRISM4 Schematic View')
    expect(main.textContent).toContain(dossier.overview.introduction.en)
    expect(main.textContent).toContain(dossier.visualPresentation.caption.en)
    expect(main.textContent).toContain('Recorded Scope & Missing Source Artifacts')
    expect(main.textContent).toContain(dossier.sourceGapsNote?.en)
    expect(container.querySelector('figure svg')).not.toBeNull()
  })

  it('builds a dynamic fallback dossier for custom uncataloged project fixtures', () => {
    const customProject: Project = {
      id: 'prism-telemetry',
      title: 'PRISM Telemetry Console',
      summary: 'A dynamic observability dashboard for distributed frontend telemetry.',
      problem: 'Frontend teams lacked unified per-route client timing visibility.',
      solution: 'Aggregated structured browser metrics into typed queryable tables.',
      learnings: ['Event ingestion pipeline', 'Real-time metrics filtering'],
      tags: ['TypeScript', 'Vite', 'Vitest'],
      memberIds: ['armin-panahi'],
      links: {
        live: 'https://example.com/telemetry',
        repository: 'https://github.com/example/telemetry',
      },
    }

    const { container } = render(
      <MemoryRouter initialEntries={['/en']}>
        <DesignProviders>
          <ProjectDetailView project={customProject} />
        </DesignProviders>
      </MemoryRouter>,
    )

    expect(container.querySelector('h1')?.textContent).toBe('PRISM Telemetry Console')
    expect(container.textContent).toContain('Cataloged Project')
    expect(container.textContent).toContain(customProject.summary)
    expect(container.textContent).toContain(customProject.problem)
    expect(container.textContent).toContain(customProject.solution)
    expect(container.textContent).toContain('Event ingestion pipeline')
    expect(container.textContent).not.toContain('Development stages')
    expect(container.querySelector('figure svg')).not.toBeNull()
    expect(container.textContent).toContain('Armin Panahi')
    expect(container.querySelector('a[href="/en/team/armin-panahi"]')).not.toBeNull()
    expect(container.textContent).toContain('TypeScript')
    expect(container.textContent).toContain('Vitest')
    expect(container.querySelector('a[href="https://example.com/telemetry"]')).not.toBeNull()
    expect(container.querySelector('a[href="https://github.com/example/telemetry"]')).not.toBeNull()
  })

  it('renders NotFoundPage for unknown project IDs', async () => {
    await renderProjectRoute('/projects/nonexistent-project', 'en')
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
