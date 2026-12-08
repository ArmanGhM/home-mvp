// @vitest-environment jsdom
import type { ReactNode } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { articles } from '../../../shared/data/articles'
import { articleText } from '../../../shared/data/article-text'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { Footer } from '../../../shared/prism-design/layouts/Footer'
import { Navbar } from '../../../shared/prism-design/layouts/Navbar'
import ContactForm, { FORMSPREE_ENDPOINT } from '../components/ContactForm'
import { AboutSection } from '../components/AboutSection'
import { HeroSection } from '../components/HeroSection'
import { InsightsPreview } from '../components/InsightsPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { TeamPreview } from '../components/TeamPreview'
import { mockMatchMedia } from '../hooks/mockMatchMedia'

function renderDesign(children: ReactNode, locale = 'en') {
  window.localStorage.setItem('prism4-lang', locale)
  return render(
    <MemoryRouter>
      <DesignProviders>{children}</DesignProviders>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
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
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Package A visual integration', () => {
  it('uses the existing route URLs in the shared header and footer', () => {
    const { container } = renderDesign(
      <>
        <Navbar />
        <Footer />
      </>,
    )
    for (const to of ['/', '/team', '/projects', '/blog', '/#contact']) {
      expect(container.querySelector(`a[href="${to}"]`)).not.toBeNull()
    }
    expect(container.querySelectorAll('header')).toHaveLength(1)
    expect(container.querySelectorAll('footer')).toHaveLength(1)
  })

  it('uses canonical member slugs, project IDs, and article slugs in Home cards', () => {
    const { container } = renderDesign(
      <>
        <TeamPreview />
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
    )
    for (const member of members) {
      expect(container.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    for (const project of projects) {
      expect(container.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
    for (const article of articles) {
      expect(container.querySelector(`a[href="/blog/${encodeURIComponent(article.slug)}"]`)).not.toBeNull()
    }
  })

  it('renders the slogan and restored non-slider 4-member Hero prism stage without carousel controls', () => {
    const { container } = renderDesign(<HeroSection />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Creative Minds.')
    expect(container.querySelector('[aria-roledescription="carousel"]')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Next slide' })).toBeNull()
    expect(container.querySelectorAll('img[loading="eager"]')).toHaveLength(members.length)
    expect(container.querySelectorAll('img[loading="eager"][fetchpriority="high"]')).toHaveLength(1)
    for (const member of members) {
      expect(container.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
  })

  it('provides an accessible Articles carousel with prev/next boundary states and slide selection', () => {
    const { container } = renderDesign(<InsightsPreview />)
    const carousel = container.querySelector('[aria-roledescription="carousel"]')
    expect(carousel).not.toBeNull()
    expect(container.querySelectorAll('img[loading="eager"]')).toHaveLength(0)

    if (articles.length > 1) {
      const prevBtn = screen.getByRole('button', { name: 'Previous article' }) as HTMLButtonElement
      const nextBtn = screen.getByRole('button', { name: 'Next article' }) as HTMLButtonElement
      expect(prevBtn.disabled).toBe(true)
      expect(nextBtn.disabled).toBe(false)

      fireEvent.click(nextBtn)
      expect(prevBtn.disabled).toBe(false)
      const secondArticle = articles[1]
      if (secondArticle) {
        expect(container.querySelector('h3')?.textContent).toBe(articleText(secondArticle, true).title)
      }

      if (carousel) {
        fireEvent.keyDown(carousel, { key: 'End' })
        expect(nextBtn.disabled).toBe(true)
        fireEvent.keyDown(carousel, { key: 'Home' })
        expect(prevBtn.disabled).toBe(true)
      }
    }
  })

  it('validates all required fields and submits directly to Formspree on success', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    renderDesign(<ContactForm />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)

    const name = screen.getByLabelText('Full name') as HTMLInputElement
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(name)
    expect(fetchMock).not.toHaveBeenCalled()

    fireEvent.change(name, { target: { value: 'Nima' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nima@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Project inquiry' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello PRISM4 team, this is a real test.' } })
    fireEvent.click(submit)

    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Message sent successfully'))
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      FORMSPREE_ENDPOINT,
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ Accept: 'application/json' }),
        body: JSON.stringify({
          name: 'Nima',
          email: 'nima@example.com',
          subject: 'Project inquiry',
          message: 'Hello PRISM4 team, this is a real test.',
        }),
      }),
    )
    expect(name.value).toBe('')
  })

  it('preserves user input, displays field errors from Formspree, and supports retry', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: 'Validation failed',
            errors: [{ field: 'email', message: 'Invalid email address from server' }],
          }),
          { status: 422 },
        ),
      )
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    renderDesign(<ContactForm />)
    const name = screen.getByLabelText('Full name') as HTMLInputElement
    const email = screen.getByLabelText('Email') as HTMLInputElement
    const subject = screen.getByLabelText('Subject') as HTMLInputElement
    const message = screen.getByLabelText('Message') as HTMLTextAreaElement

    fireEvent.change(name, { target: { value: 'Nima' } })
    fireEvent.change(email, { target: { value: 'nima@example.com' } })
    fireEvent.change(subject, { target: { value: 'Retry test' } })
    fireEvent.change(message, { target: { value: 'Keep my text when server fails.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Validation failed'))
    expect(screen.getByText('Invalid email address from server')).toBeDefined()
    expect(name.value).toBe('Nima')
    expect(email.value).toBe('nima@example.com')
    expect(subject.value).toBe('Retry test')
    expect(message.value).toBe('Keep my text when server fails.')

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Message sent successfully'))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('renders Persian contact fields and keeps email left to right', () => {
    renderDesign(<ContactForm />, 'fa')
    expect(screen.getByRole('form', { name: 'فرم تماس با PRISM4' })).toBeDefined()
    expect(screen.getByLabelText('ایمیل').getAttribute('dir')).toBe('ltr')
    fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))
    expect(screen.getByLabelText('نام کامل').getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(screen.getByLabelText('نام کامل'))
  })

  it('calls an explicitly provided submit handler only after validation', async () => {
    const onSubmit = vi.fn(async () => {})
    renderDesign(<ContactForm onSubmit={onSubmit} />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'PRISM4' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Collaboration' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'This is a test message.' } })
    fireEvent.click(submit)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Message sent successfully'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'PRISM4',
      email: 'test@example.com',
      subject: 'Collaboration',
      message: 'This is a test message.',
    })
  })

  it('handles network failures cleanly, preserves fields, and renders non-interactive About principles', async () => {
    const fetchMock = vi.fn().mockRejectedValueOnce(new Error('Network down'))
    vi.stubGlobal('fetch', fetchMock)

    const { container } = renderDesign(
      <>
        <AboutSection />
        <ContactForm />
      </>,
    )

    const about = container.querySelector('#about')
    expect(about).not.toBeNull()
    expect(about?.querySelectorAll('button, [role="button"], [tabindex="0"]')).toHaveLength(0)
    expect(about?.querySelectorAll('img')).toHaveLength(0)
    expect(about?.querySelector('.about-principles')).not.toBeNull()
    expect(about?.querySelectorAll('.about-principle')).toHaveLength(3)
    expect(about?.querySelectorAll('.about-principle-seam')).toHaveLength(3)
    expect(about?.querySelectorAll('.about-principle-number')).toHaveLength(3)
    expect(about?.querySelectorAll('.about-principle-icon')).toHaveLength(3)
    expect(about?.querySelectorAll('.about-principle-title')).toHaveLength(3)

    const name = screen.getByLabelText('Full name') as HTMLInputElement
    const email = screen.getByLabelText('Email') as HTMLInputElement
    const subject = screen.getByLabelText('Subject') as HTMLInputElement
    const message = screen.getByLabelText('Message') as HTMLTextAreaElement

    fireEvent.change(name, { target: { value: 'Nima' } })
    fireEvent.change(email, { target: { value: 'nima@example.com' } })
    fireEvent.change(subject, { target: { value: 'Network check' } })
    fireEvent.change(message, { target: { value: 'Verify input preservation on network failure.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Network error'))
    expect(name.value).toBe('Nima')
    expect(email.value).toBe('nima@example.com')
    expect(subject.value).toBe('Network check')
    expect(message.value).toBe('Verify input preservation on network failure.')
  })
})
