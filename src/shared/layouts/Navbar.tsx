import { m } from 'framer-motion'
import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PRISM_SPRING } from '@/shared/animations/presets'
import { Logo } from '@/shared/components/brand/Logo'
import { ArrowDownIcon, CloseIcon, MenuIcon } from '@/shared/components/icons'
import { Button } from '@/shared/components/ui/Button'
import { LanguageSwitch } from '@/shared/components/ui/LanguageSwitch'
import { ScrollProgress } from '@/shared/components/ui/ScrollProgress'
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle'
import { getActiveNavTo, navItems } from '@/shared/data/navigation'
import { useI18n } from '@/shared/hooks/useI18n'
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery'
import { useScrolled } from '@/shared/hooks/useScrolled'
import { cn } from '@/shared/utils/cn'
import { TabletMenu } from './TabletMenu'

export function Navbar() {
  const { t } = useI18n()
  const scrolled = useScrolled(16)
  const reducedMotion = usePrefersReducedMotion()
  const { pathname, hash } = useLocation()

  const locationKey = `${pathname}${hash}`
  const activeTo = getActiveNavTo(navItems, pathname, hash)

  const [openKey, setOpenKey] = useState<string | null>(null)
  const menuOpen = openKey === locationKey

  const toggleMenu = useCallback(() => {
    setOpenKey((prev) => (prev === locationKey ? null : locationKey))
  }, [locationKey])

  const closeMenu = useCallback(() => {
    setOpenKey(null)
  }, [])

  const handleSkipToMain = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById('main-content')
      if (!target) return
      event.preventDefault()
      closeMenu()
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      target.focus({ preventScroll: true })
    },
    [closeMenu, reducedMotion],
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mq = window.matchMedia('(min-width: 768px) and (max-width: 1023px)')

    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpenKey(null)
    }

    mq.addEventListener('change', onChange)

    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 md:top-3 md:px-[var(--spacing-gutter)]">
      {/* Subtle overhead ambient glow behind the floating desktop bar */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-[14%] -top-4 -z-10 hidden h-20 rounded-full bg-[radial-gradient(closest-side,rgb(255_110_0/0.24),transparent)] transition-opacity duration-300 md:block',
          scrolled ? 'opacity-100' : 'opacity-75',
        )}
      />

      <div
        className={cn(
          'relative z-10 mx-auto max-w-page transition-[box-shadow,opacity] duration-300',
          'md:header-gradient-frame md:rounded-2xl md:p-px',
          scrolled && 'md:shadow-[0_18px_48px_-16px_rgb(0_0_0/0.42)]',
        )}
      >
        <div
          className={cn(
            'relative flex h-14 min-h-14 items-center justify-between gap-2 sm:gap-4',
            'px-[var(--spacing-gutter)]',
            'transition-[background-image,box-shadow,border-color] duration-300',
            'max-md:border-b',
            scrolled
              ? 'max-md:header-gradient-shell-scrolled max-md:border-line-strong/80 max-md:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)]'
              : 'max-md:header-gradient-shell max-md:border-line/70',
            'md:h-[4.15rem] md:min-h-[4.15rem] md:overflow-hidden',
            'md:rounded-[calc(1rem-1px)] md:px-4',
            'lg:grid lg:h-[4.35rem] lg:min-h-[4.35rem]',
            'lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
            'lg:items-center lg:gap-3 lg:px-4 xl:gap-6 xl:px-5',
            scrolled ? 'md:header-gradient-shell-scrolled' : 'md:header-gradient-shell',
          )}
        >
          {/* Illuminated refractive accent hairline */}
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-10 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_105_0/0.78)_30%,rgb(255_176_0/0.78)_70%,transparent)] transition-opacity duration-300 md:top-0 md:bottom-auto',
              scrolled ? 'opacity-100' : 'opacity-70',
            )}
          />

          {/* Zone 1: Brand logo (order-1, stationary) + DOM-first integrated Skip to Main Content capsule (order-2) */}
          <div className="flex h-full min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 lg:justify-self-start">
            <a
              href="#main-content"
              onClick={handleSkipToMain}
              data-visible={scrolled ? 'true' : 'false'}
              aria-label={t.a11y.skipToContent}
              className={cn(
                'header-skip-link group/skip order-2 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium whitespace-nowrap transition-[opacity,transform,color,background-color,border-color,box-shadow] duration-200 max-sm:px-2',
                'border-accent/30 bg-[linear-gradient(135deg,rgb(255_90_0/0.12),rgb(255_176_0/0.08)_55%,rgb(107_124_255/0.09))] text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]',
                'hover:border-accent/70 hover:bg-[linear-gradient(135deg,rgb(255_90_0/0.22),rgb(255_176_0/0.16))] hover:text-accent-text',
                'focus-visible:border-transparent focus-visible:bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] focus-visible:text-accent-fg focus-visible:shadow-cta',
              )}
            >
              <ArrowDownIcon
                size={13}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover/skip:translate-y-0.5"
              />
              <span className="max-sm:sr-only max-sm:group-focus-visible/skip:not-sr-only max-w-[9rem] truncate lg:max-w-[8.25rem] xl:max-w-[11rem] group-focus-visible/skip:max-w-none">
                {t.a11y.skipToContent}
              </span>
            </a>

            <div className="order-1 shrink-0">
              <Logo />
            </div>
          </div>

          {/* Zone 2: Primary single-line navigation */}
          <nav aria-label={t.a11y.mainNav} className="hidden h-full items-center lg:flex lg:justify-self-center">
            <ul className="flex items-center gap-0.5 rounded-xl border border-line/80 bg-canvas/50 p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.06)] xl:gap-1">
              {navItems.map((item) => {
                const active = item.to === activeTo

                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg transition-colors duration-200',
                        'lg:px-2.5 lg:text-[0.84rem] xl:px-3.5 xl:text-[0.9rem]',
                        active
                          ? 'font-semibold text-accent-fg'
                          : 'font-medium text-fg-muted hover:bg-fg/[0.06] hover:text-fg',
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId="desktop-nav-active-pill"
                          aria-hidden="true"
                          transition={PRISM_SPRING}
                          className="absolute inset-0 rounded-lg bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_6px_18px_-4px_rgb(255_95_0/0.55),inset_0_1px_0_rgb(255_255_255/0.3)]"
                        />
                      ) : null}
                      <span className="relative z-10">{t.nav[item.id]}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Zone 3: Language / Theme controls, Tablet drawer toggle, and primary CTA */}
          <div className="flex h-full min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 lg:justify-self-end">
            <div className="max-md:contents md:inline-flex md:items-center md:gap-1 md:rounded-full md:border md:border-line/75 md:bg-canvas/45 md:p-1 md:shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]">
              <LanguageSwitch className="max-sm:w-10 max-sm:justify-center max-sm:px-0 md:border-transparent md:bg-transparent md:shadow-none" />

              <span aria-hidden="true" className="hidden h-4 w-px bg-line-strong/65 md:block" />

              <ThemeToggle className="md:border-transparent md:bg-transparent md:shadow-none" />
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="tablet-nav-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className={cn(
                'relative hidden size-10 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,box-shadow,transform] duration-200 active:scale-95 md:inline-flex lg:hidden',
                menuOpen
                  ? 'border border-accent/60 bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] text-accent-fg shadow-[0_6px_18px_-4px_rgb(255_95_0/0.58)]'
                  : 'border border-line-strong/80 bg-canvas/55 text-fg hover:border-accent/60 hover:bg-accent/10 hover:text-accent-text',
              )}
            >
              <span className="relative grid size-5 place-items-center" aria-hidden="true">
                <MenuIcon
                  size={19}
                  className={cn(
                    'col-start-1 row-start-1 transition-[transform,opacity] duration-200',
                    menuOpen ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100',
                  )}
                />

                <CloseIcon
                  size={19}
                  className={cn(
                    'col-start-1 row-start-1 transition-[transform,opacity] duration-200',
                    menuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0',
                  )}
                />
              </span>
            </button>

            <div className="hidden lg:block">
              <Button
                to="/#contact"
                size="sm"
                withArrow
                className="whitespace-nowrap lg:px-3 lg:text-[0.8125rem] xl:px-4 xl:text-sm"
              >
                {t.nav.join}
              </Button>
            </div>
          </div>

          {/* Reading progress hairline across the bottom of the permanently fixed Header */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  )
}
