import { fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { mockMatchMedia } from '@/test/setup'
import { renderApp } from '@/test/render'
import { HeroSection } from './HeroSection'

describe('HeroSection', () => {
  beforeEach(() => mockMatchMedia())

  it('renders the Persian headline first, with the highlighted phrase', () => {
    renderApp(<HeroSection />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent('ما تجربه‌های دیجیتال می‌سازیم که رو به جلو حرکت می‌کنند.')
    expect(screen.getByText('رو به جلو حرکت می‌کنند.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'کاوش در کارهای ما' })).toHaveAttribute('href', '/projects')
    expect(screen.getByText('عضو تیم')).toBeInTheDocument()
  })

  it('renders the English headline and CTAs', async () => {
    renderApp(<HeroSection />, { locale: 'en' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('We build digital experiences that move forward.')
    expect(screen.getByRole('link', { name: 'Explore Our Work' })).toHaveAttribute('href', '/projects')
    expect(await screen.findAllByRole('button', { name: /^Show slide \d of 4/ })).toHaveLength(4)
  })

  it('moves with next/previous buttons and updates the active pagination item', async () => {
    renderApp(<HeroSection />, { locale: 'en' })
    await screen.findByRole('button', { name: 'Next slide' })
    expect(screen.getByRole('button', { name: /Show slide 1 of 4/ })).toHaveAttribute('aria-current', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByText('Arman Rahimi')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }))
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(screen.getByRole('button', { name: /Show slide 4 of 4/ })).toHaveAttribute('aria-current', 'true')
  })

  it('selecting a member on the stage changes the slide', async () => {
    renderApp(<HeroSection />, { locale: 'en' })
    fireEvent.click(await screen.findByRole('button', { name: 'Show Nika Farahani, UI/UX Designer' }))
    expect(screen.getByRole('button', { name: /Show slide 3 of 4/ })).toHaveAttribute('aria-current', 'true')
  })

  it('arrow keys follow the reading direction (LTR)', async () => {
    renderApp(<HeroSection />, { locale: 'en' })
    const next = await screen.findByRole('button', { name: 'Next slide' })
    fireEvent.keyDown(next, { key: 'ArrowRight' })
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ })).toHaveAttribute('aria-current', 'true')
    fireEvent.keyDown(next, { key: 'End' })
    expect(screen.getByRole('button', { name: /Show slide 4 of 4/ })).toHaveAttribute('aria-current', 'true')
    fireEvent.keyDown(next, { key: 'Home' })
    expect(screen.getByRole('button', { name: /Show slide 1 of 4/ })).toHaveAttribute('aria-current', 'true')
  })

  it('arrow keys are mirrored in RTL: ArrowLeft goes forward', async () => {
    renderApp(<HeroSection />)
    const next = await screen.findByRole('button', { name: 'اسلاید بعدی' })
    fireEvent.keyDown(next, { key: 'ArrowLeft' })
    expect(screen.getByRole('button', { name: /نمایش اسلاید ۲ از ۴/ })).toHaveAttribute('aria-current', 'true')
    fireEvent.keyDown(next, { key: 'ArrowRight' })
    expect(screen.getByRole('button', { name: /نمایش اسلاید ۱ از ۴/ })).toHaveAttribute('aria-current', 'true')
  })

  it('lets the user pause autoplay', async () => {
    renderApp(<HeroSection />, { locale: 'en' })
    fireEvent.click(await screen.findByRole('button', { name: 'Pause autoplay' }))
    expect(screen.getByRole('button', { name: 'Start autoplay' })).toHaveAttribute('aria-pressed', 'true')
  })
})
