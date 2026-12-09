import { m } from 'motion/react'
import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { PRISM_SPRING } from '../animations/presets'
import { Logo } from '../components/brand/Logo'
import { ArrowDownIcon, CloseIcon, MenuIcon } from '../components/icons/index'
import { Button } from '../components/ui/Button'
import { LanguageSwitch } from '../components/ui/LanguageSwitch'
import { ScrollProgress } from '../components/ui/ScrollProgress'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { getActiveNavTo, navItems } from '../data/navigation'
import { useI18n } from '../hooks/useI18n'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { useScrolled } from '../hooks/useScrolled'
import { cn } from '../utils/cn'
import { TabletMenu } from './TabletMenu'

export function Navbar() {
  const { t } = useI18n()
  const scrolled = useScrolled(16)
  const reducedMotion = usePrefersReducedMotion()
  const { pathname, hash } = useLocation()

  const locationKey = `${pathname}${hash}`
  const visibleNavItems = navItems.filter((item) => item.id !== 'about')
  const activeTo = getActiveNavTo(visibleNavItems, pathname, hash)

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
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-full md:top-3 md:px-[var(--spacing-gutter)]">
      <div
        className={cn(
          'max-w-page relative z-10 mx-auto w-full min-w-0 transition-[box-shadow,opacity] duration-300',
          'md:header-gradient-frame md:rounded-2xl md:p-px',
          scrolled && 'md:shadow-[0_18px_46px_-18px_rgb(0_0_0/0.38)]',
        )}
      >
        <div
          className={cn(
            'relative flex h-[3.75rem] min-h-[3.75rem] w-full min-w-0 items-center justify-between gap-3 overflow-hidden',
            'px-4 sm:px-6',
            'transition-[background-image,box-shadow,border-color] duration-300',
            'max-md:border-b',
            scrolled ? 'max-md:header-gradient-shell-scrolled max-md:border-line-strong/80 max-md:shadow-[0_10px_28px_-14px_rgb(0_0_0/0.4)]' : 'max-md:header-gradient-shell max-md:border-line/75',
            'md:h-[3.875rem] md:min-h-[3.875rem]',
            'md:rounded-[calc(1rem-1px)] md:px-5',
            'lg:grid lg:h-[4.125rem] lg:min-h-[4.125rem]',
            'lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
            'lg:items-center lg:gap-4 lg:px-6 xl:gap-6',
            scrolled ? 'md:header-gradient-shell-scrolled' : 'md:header-gradient-shell',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-8 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_90_0/0.62)_24%,rgb(255_176_0/0.72)_50%,rgb(107_124_255/0.58)_76%,transparent)] transition-opacity duration-300 md:inset-x-10 md:top-0 md:bottom-auto',
              scrolled ? 'opacity-100' : 'opacity-70',
            )}
          />

          <div className="flex h-full min-w-0 shrink items-center gap-2 sm:gap-2.5 lg:justify-self-start">
            <a
              href="#main-content"
              onClick={handleSkipToMain}
              aria-label={t.a11y.skipToContent}
              className={cn(
                'header-skip-link group/skip order-2 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium whitespace-nowrap',
                'text-accent-fg shadow-cta border-transparent bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)]',
              )}
            >
              <ArrowDownIcon size={13} aria-hidden="true" className="shrink-0" />
              <span>{t.a11y.skipToContent}</span>
            </a>

            <div className="order-1 shrink-0">
              <Logo />
            </div>
          </div>

          <nav aria-label={t.a11y.mainNav} className="hidden h-full items-center lg:flex lg:justify-self-center">
            <ul className="border-line/70 bg-fg/[0.025] flex items-center gap-1 rounded-xl border p-1 xl:gap-1.5">
              {visibleNavItems.map((item) => {
                const active = item.to === activeTo

                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-9 shrink-0 items-center rounded-lg px-3.5 text-[0.875rem] whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 xl:px-4 xl:text-[0.9rem]',
                        active
                          ? 'text-fg bg-surface/90 border-line/90 dark:bg-surface-raised/90 border font-semibold shadow-[0_2px_10px_-4px_rgb(0_0_0/0.22)]'
                          : 'text-fg-muted hover:bg-fg/[0.045] hover:text-fg border border-transparent font-medium',
                      )}
                    >
                      <span className="relative z-10">{t.nav[item.id]}</span>
                      {active ? (
                        <m.span
                          layoutId="desktop-nav-active-pill"
                          aria-hidden="true"
                          transition={PRISM_SPRING}
                          className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[linear-gradient(90deg,#ff5a00_0%,#ffb000_55%,#6b7cff_100%)] shadow-[0_2px_8px_rgb(255_105_0/0.45)]"
                        />
                      ) : null}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex h-full min-w-0 shrink-0 items-center gap-3 sm:gap-3.5 lg:justify-self-end lg:gap-3">
            <LanguageSwitch />

            <ThemeToggle />

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="tablet-nav-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className={cn(
                'relative hidden size-11 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,box-shadow,transform] duration-200 active:scale-95 md:inline-flex lg:hidden',
                menuOpen
                  ? 'border-accent/60 text-accent-fg border bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_6px_18px_-6px_rgb(255_95_0/0.48)]'
                  : 'border-line-strong/80 bg-surface-raised/75 text-fg hover:border-accent/55 hover:bg-accent/10 hover:text-accent-text border shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]',
              )}
            >
              <span className="relative grid size-5 place-items-center" aria-hidden="true">
                <MenuIcon
                  size={19}
                  className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100')}
                />

                <CloseIcon
                  size={19}
                  className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0')}
                />
              </span>
            </button>

            <span aria-hidden="true" className="bg-line-strong/65 hidden h-5 w-px lg:block" />

            <div className="hidden lg:block">
              <Button to="/#contact" size="sm" withArrow className="whitespace-nowrap lg:h-10 lg:px-3.5 lg:text-[0.8125rem] xl:px-4 xl:text-sm">
                {t.nav.join}
              </Button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  )
}
