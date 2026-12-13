import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'

const useIsomorphicLayoutEffect = typeof document !== 'undefined' ? useLayoutEffect : useEffect
import { useLocation } from 'react-router'
import { LocaleLink } from '../../components/LocaleLink'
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
import { formatNumber } from '../i18n/index'
import { cn } from '../utils/cn'
import { TabletMenu } from './TabletMenu'

interface IndicatorState {
  x: number
  width: number
  visible: boolean
  animate: boolean
}

export function Navbar() {
  const { t, locale, dir } = useI18n()
  const scrolled = useScrolled(16)
  const reducedMotion = usePrefersReducedMotion()
  const { pathname, hash } = useLocation()

  const locationKey = `${pathname}${hash}`
  const visibleNavItems = navItems.filter((item) => item.id !== 'about')
  const activeTo = getActiveNavTo(visibleNavItems, pathname, hash)

  const [openKey, setOpenKey] = useState<string | null>(null)
  const menuOpen = openKey === locationKey

  const navListRef = useRef<HTMLUListElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())
  const [indicator, setIndicator] = useState<IndicatorState>({ x: 0, width: 0, visible: false, animate: false })

  const toggleMenu = useCallback(() => {
    setOpenKey((prev) => (prev === locationKey ? null : locationKey))
  }, [locationKey])

  const closeMenu = useCallback(() => {
    setOpenKey(null)
  }, [])

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      const listEl = navListRef.current
      const activeEl = activeTo ? linkRefs.current.get(activeTo) : undefined
      if (!listEl || !activeEl) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev))
        return
      }

      const listRect = listEl.getBoundingClientRect()
      const itemRect = activeEl.getBoundingClientRect()
      if (listRect.width <= 0 || itemRect.width <= 0) {
        return
      }

      const inset = 10
      const x = itemRect.left - listRect.left + inset
      const width = Math.max(12, itemRect.width - inset * 2)

      setIndicator((prev) => ({ x, width, visible: true, animate: prev.visible && !reducedMotion }))
    }

    measure()
    if (typeof window === 'undefined') return
    const listEl = navListRef.current
    if (!listEl) return

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(listEl)
    window.addEventListener('resize', measure, { passive: true })

    const fonts = typeof document !== 'undefined' ? document.fonts : undefined
    fonts?.ready.then(measure).catch(() => {})

    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [activeTo, reducedMotion, locale, dir])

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
    <header data-scrolled={scrolled ? 'true' : 'false'} className="fixed inset-x-0 top-0 z-50 w-full max-w-full md:top-2.5 md:px-3 lg:px-4">
      <div
        className={cn(
          'max-w-page relative z-10 mx-auto flex h-[3.5rem] min-h-[3.5rem] w-full min-w-0 items-center justify-between gap-2.5 overflow-hidden',
          'px-3 sm:px-3.5',
          'transition-[background-color,border-color,box-shadow] duration-300',
          'max-md:border-b',
          'md:h-[3.625rem] md:min-h-[3.625rem] md:rounded-2xl md:border md:px-4',
          'lg:grid lg:h-[3.875rem] lg:min-h-[3.875rem]',
          'lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
          'lg:items-center lg:gap-3 lg:px-5 xl:gap-5',
          scrolled ? 'header-glass-scrolled' : 'header-glass',
        )}
      >
        <div className="relative z-10 flex h-full min-w-0 shrink items-center gap-2 sm:gap-2.5 lg:justify-self-start">
          <a
            href="#main-content"
            onClick={handleSkipToMain}
            aria-label={t.a11y.skipToContent}
            className={cn(
              'header-skip-link group/skip order-2 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium whitespace-nowrap',
              'bg-accent text-accent-fg border-transparent shadow-sm',
            )}
          >
            <ArrowDownIcon size={13} aria-hidden="true" className="shrink-0" />
            <span>{t.a11y.skipToContent}</span>
          </a>

          <div className="order-1 shrink-0">
            <Logo />
          </div>
        </div>

        <nav aria-label={t.a11y.mainNav} className="relative z-10 hidden h-full items-center lg:flex lg:justify-self-center">
          <ul ref={navListRef} className="relative flex items-center gap-0.5 xl:gap-1">
            {indicator.visible ? (
              <li
                aria-hidden="true"
                style={{
                  transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.width})`,
                  transitionProperty: indicator.animate ? 'transform, opacity' : 'none',
                }}
                className="pointer-events-none absolute bottom-1 left-0 h-[2px] w-px origin-left rounded-[1px] bg-[image:var(--header-nav-underline)] shadow-[0_0_8px_rgb(255_118_40/0.28)] duration-300 ease-[var(--ease-out-expo)] will-change-transform motion-reduce:transition-none"
              />
            ) : null}

            {visibleNavItems.map((item, i) => {
              const active = item.to === activeTo
              const navNumber = formatNumber(i + 1, locale, 2)

              return (
                <li key={item.to}>
                  <LocaleLink
                    ref={(el) => {
                      if (el) linkRefs.current.set(item.to, el)
                      else linkRefs.current.delete(item.to)
                    }}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'header-nav-link group/nav relative inline-flex h-10 shrink-0 items-center gap-1.5 px-2.5 text-[0.875rem] whitespace-nowrap transition-colors duration-200 xl:px-3 xl:text-[0.90625rem]',
                      active ? 'text-fg font-semibold' : 'text-fg-muted hover:text-accent-text font-medium',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'text-[0.6875rem] font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200',
                        active ? 'text-accent-text' : 'text-fg-subtle group-hover/nav:text-accent-text',
                      )}
                    >
                      {navNumber}
                    </span>
                    <span>{t.nav[item.id]}</span>
                    {active && !indicator.visible ? (
                      <span aria-hidden="true" className="nav-underline-active absolute inset-x-2.5 bottom-1 h-[2px] rounded-[1px] bg-[image:var(--header-nav-underline)]" />
                    ) : null}
                  </LocaleLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex h-full min-w-0 shrink-0 items-center gap-3 sm:gap-3.5 lg:justify-self-end lg:gap-2.5">
          <LanguageSwitch />

          <ThemeToggle />

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="tablet-nav-menu"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className={cn(
              'relative hidden size-11 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,transform] duration-200 active:scale-95 md:inline-flex lg:hidden',
              menuOpen
                ? 'border-accent/55 bg-accent text-accent-fg border'
                : 'border-line-strong/75 bg-surface/75 dark:bg-surface-raised/75 text-fg hover:border-accent/45 hover:bg-accent/10 hover:text-accent-text border shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]',
            )}
          >
            <span className="relative grid size-5 place-items-center" aria-hidden="true">
              <MenuIcon size={19} className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100')} />

              <CloseIcon
                size={19}
                className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0')}
              />
            </span>
          </button>

          <span aria-hidden="true" className="bg-line-strong/65 hidden h-5 w-px lg:block" />

          <div className="hidden lg:block">
            <Button to="/#contact" size="sm" withArrow className="whitespace-nowrap lg:h-9.5 lg:px-3.5 lg:text-[0.8125rem] xl:px-4 xl:text-sm">
              {t.nav.join}
            </Button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
          <ScrollProgress />
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  )
}
