// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../../../app/router/routes'
import { articleText } from '../../../shared/data/article-text'
import { articles } from '../../../shared/data/articles'

const routers: ReturnType<typeof createMemoryRouter>[] = []

function renderBlogRoute(path: string, locale: 'fa' | 'en' = 'fa') {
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

describe('Blog listing and article detail pages', () => {
  it('renders all 9 articles by default and supports search, topic filtering, and filter reset', () => {
    renderBlogRoute('/blog', 'en')
    const main = screen.getByRole('main')

    expect(articles).toHaveLength(9)
    expect(main.querySelectorAll('article')).toHaveLength(9)

    const searchInput = screen.getByPlaceholderText('Search titles, topics, or authors…')
    fireEvent.change(searchInput, { target: { value: 'Lighthouse' } })
    expect(main.querySelectorAll('article')).toHaveLength(1)
    expect(main.textContent).toContain('Did the blog get faster, or did the Lighthouse score change?')

    fireEvent.change(searchInput, { target: { value: 'zzzz-nonexistent-query' } })
    expect(main.querySelectorAll('article')).toHaveLength(0)
    const resetButton = screen.getByRole('button', { name: 'Reset filters' })
    fireEvent.click(resetButton)
    expect(main.querySelectorAll('article')).toHaveLength(9)

    const tagButton = screen.getByRole('button', { name: 'TypeScript' })
    fireEvent.click(tagButton)
    const filteredCards = main.querySelectorAll('article')
    expect(filteredCards.length).toBeGreaterThan(0)
    expect(filteredCards.length).toBeLessThan(9)
  })

  it('renders every migrated article detail page with full sections, code example, sources, and bilingual content', () => {
    for (const article of articles) {
      const faView = renderBlogRoute(`/blog/${encodeURIComponent(article.slug)}`, 'fa')
      const faMain = screen.getByRole('main')
      expect(faMain.querySelector('h1')?.textContent).toBe(article.title)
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
      for (const source of article.sources ?? []) {
        expect(faMain.querySelector(`a[href="${source.url}"]`)).not.toBeNull()
      }
      faView.unmount()
      cleanup()

      const enView = renderBlogRoute(`/blog/${encodeURIComponent(article.slug)}`, 'en')
      const enMain = screen.getByRole('main')
      const localized = articleText(article, true)
      expect(enMain.querySelector('h1')?.textContent).toBe(localized.title)
      expect(enMain.textContent).toContain(localized.summary)
      enView.unmount()
      cleanup()
    }
  })
})
