// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resolveRoutesForLocation, routes } from '../../../app/router/routes'
import { articleText } from '../../../shared/data/article-text'
import { articles } from '../../../shared/data/articles'
import { localizePath } from '../../../shared/seo/localePath'

const routers: ReturnType<typeof createMemoryRouter>[] = []

async function renderBlogRoute(path: string, locale: 'fa' | 'en' = 'fa') {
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

describe('Blog listing and article detail pages', () => {
  it('renders paginated articles (6 per page) by default and supports explicit search submit, author filtering, topic filtering, pagination controls, and reset', async () => {
    await renderBlogRoute('/blog', 'en')
    const main = screen.getByRole('main')

    expect(articles).toHaveLength(9)
    expect(main.querySelectorAll('article')).toHaveLength(6)

    const page1Btn = screen.getByRole('button', { name: 'Page 1' })
    const page2Btn = screen.getByRole('button', { name: 'Page 2' })
    expect(page1Btn.getAttribute('aria-current')).toBe('page')

    fireEvent.click(page2Btn)
    expect(main.querySelectorAll('article')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Page 2' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(main.querySelectorAll('article')).toHaveLength(6)

    // Typing alone must NOT trigger live filtering until form submit / Search click
    const searchInput = screen.getByPlaceholderText('Search titles, topics, or authors…')
    fireEvent.change(searchInput, { target: { value: 'Lighthouse' } })
    expect(main.querySelectorAll('article')).toHaveLength(6)

    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(main.querySelectorAll('article')).toHaveLength(1)
    expect(main.textContent).toContain('Did the blog get faster, or did the Lighthouse score change?')

    fireEvent.change(searchInput, { target: { value: 'zzzz-nonexistent-query' } })
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(main.querySelectorAll('article')).toHaveLength(0)

    const resetButton = screen.getByRole('button', { name: 'Reset filters' })
    fireEvent.click(resetButton)
    expect(main.querySelectorAll('article')).toHaveLength(6)

    // Custom accessible author filter
    const authorTrigger = screen.getByLabelText('Filter by author')
    fireEvent.click(authorTrigger)
    fireEvent.click(screen.getByRole('option', { name: /Armin Panahi/ }))
    const authorCards = main.querySelectorAll('article')
    expect(authorCards.length).toBeGreaterThan(0)
    expect(authorCards.length).toBeLessThan(6)
    fireEvent.click(authorTrigger)
    fireEvent.click(screen.getByRole('option', { name: /All authors/ }))
    expect(main.querySelectorAll('article')).toHaveLength(6)

    const tagButton = screen.getByRole('button', { name: 'TypeScript' })
    fireEvent.click(tagButton)
    const filteredCards = main.querySelectorAll('article')
    expect(filteredCards.length).toBeGreaterThan(0)
    expect(filteredCards.length).toBeLessThan(6)

    // Mobile filter drawer applies author & tag filters cleanly and displays removable mobile applied chips
    fireEvent.click(screen.getByRole('button', { name: /Filters/ }))
    const dialog = document.getElementById('mobile-blog-filter-dialog')
    expect(dialog).not.toBeNull()
    const arminSheetBtn = Array.from(dialog?.querySelectorAll('button') ?? []).find((btn) => btn.textContent?.includes('Armin Panahi'))
    expect(arminSheetBtn).toBeDefined()
    if (arminSheetBtn) fireEvent.click(arminSheetBtn)
    fireEvent.click(screen.getByRole('button', { name: 'Apply Filters' }))
    expect(document.getElementById('mobile-blog-filter-dialog')).toBeNull()

    const removeAuthorChip = screen.getByRole('button', { name: /Remove author filter Armin Panahi/ })
    fireEvent.click(removeAuthorChip)
    expect(screen.queryByRole('button', { name: /Remove author filter Armin Panahi/ })).toBeNull()
  })

  it('renders every migrated article detail page with full sections, code example, interactive playgrounds, sources, and bilingual content', async () => {
    for (const article of articles) {
      const faView = await renderBlogRoute(`/blog/${encodeURIComponent(article.slug)}`, 'fa')
      const faMain = screen.getByRole('main')
      expect(faMain.querySelector('h1')?.textContent).toBe(article.title)
      expect(faMain.querySelector('[class*="storyBody"]')).not.toBeNull()
      for (const paragraph of article.paragraphs) {
        expect(faMain.textContent).toContain(paragraph)
      }
      for (const section of article.sections ?? []) {
        expect(faMain.textContent).toContain(section.title)
        for (const paragraph of section.paragraphs) {
          expect(faMain.textContent).toContain(paragraph)
        }
      }
      if (article.codeExample) {
        expect(faMain.querySelector('pre code')?.textContent).toBe(article.codeExample.code)
      }
      if (article.playgrounds && article.playgrounds.length > 0) {
        await waitFor(() => {
          expect(screen.getAllByRole('button', { name: 'اجرای کد' })).toHaveLength(article.playgrounds!.length)
        })
      }
      for (const source of article.sources ?? []) {
        expect(faMain.querySelector(`a[href="${source.url}"]`)).not.toBeNull()
      }
      faView.unmount()
      cleanup()

      const enView = await renderBlogRoute(`/blog/${encodeURIComponent(article.slug)}`, 'en')
      const enMain = screen.getByRole('main')
      const localized = articleText(article, true)
      expect(enMain.querySelector('h1')?.textContent).toBe(localized.title)
      expect(enMain.textContent).toContain(localized.summary)
      if (article.playgrounds && article.playgrounds.length > 0) {
        await waitFor(() => {
          expect(screen.getAllByRole('button', { name: 'Run Code' })).toHaveLength(article.playgrounds!.length)
        })
      }
      enView.unmount()
      cleanup()
    }
  })
})
