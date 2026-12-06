import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/shared/components/brand/Logo'
import { MenuIcon } from '@/shared/components/icons'
import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'
import { IconButton } from '@/shared/components/ui/IconButton'
import { LanguageSwitch } from '@/shared/components/ui/LanguageSwitch'
import { ScrollProgress } from '@/shared/components/ui/ScrollProgress'
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle'
import { getActiveNavTo, navItems } from '@/shared/data/navigation'
import { whenIdle } from '@/shared/hooks/useIdle'
import { useI18n } from '@/shared/hooks/useI18n'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { useScrolled } from '@/shared/hooks/useScrolled'
import { cn } from '@/shared/utils/cn'

// The overlay (and Framer Motion with it) is a separate chunk, fetched on first intent.
const MobileMenu = lazy(() => import('./MobileMenu'))
const MENU_ID = 'mobile-menu'

export function Navbar() {
  const { t } = useI18n()
  const scrolled = useScrolled(12)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuWanted, setMenuWanted] = useState(false)
  const { pathname, hash } = useLocation()
  const activeTo = getActiveNavTo(navItems, pathname, hash)

  // Warm the overlay chunk when there's nothing else to do, so the first tap feels instant.
  useEffect(() => whenIdle(() => setMenuWanted(true), { delay: 8000 }), [])

  // Never leave the drawer open (and the page scroll-locked) after resizing to desktop.
  // Adjusting state during render is React's documented alternative to an effect here.
  if (isDesktop && menuOpen) setMenuOpen(false)
  const open = menuOpen && !isDesktop

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition duration-300',
          scrolled ? 'border-line bg-canvas/90 md:bg-canvas/70 md:backdrop-blur-lg' : 'border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <Logo />

          <nav aria-label={t.a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = item.to === activeTo
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative block rounded-control px-3.5 py-2 text-[0.9375rem] font-medium transition-colors',
                        'after:absolute after:inset-x-3.5 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[linear-gradient(90deg,#ff5a00,#ffb000)] after:transition-transform after:duration-300 rtl:after:origin-right',
                        active ? 'text-fg after:scale-x-100' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {t.nav[item.id]}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitch className="max-sm:w-11 max-sm:justify-center max-sm:px-0" />
            <ThemeToggle />
            <div className="hidden md:block">
              <Button to="/#contact" size="sm" withArrow>
                {t.nav.join}
              </Button>
            </div>
            <IconButton
              label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              variant="outline"
              className="lg:hidden"
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-haspopup="dialog"
              onPointerEnter={() => setMenuWanted(true)}
              onFocus={() => setMenuWanted(true)}
              onTouchStart={() => setMenuWanted(true)}
              onClick={() => {
                setMenuWanted(true)
                setMenuOpen(true)
              }}
            >
              <MenuIcon />
            </IconButton>
          </div>
        </Container>
        <ScrollProgress />
      </header>

      {menuWanted ? (
        <Suspense fallback={null}>
          <MobileMenu id={MENU_ID} open={open} onClose={() => setMenuOpen(false)} items={navItems} activeTo={activeTo} />
        </Suspense>
      ) : null}
    </>
  )
}
