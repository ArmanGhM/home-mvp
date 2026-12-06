import { m } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { PRISM_SNAPPY_SPRING } from '@/shared/animations/presets'
import { BookOpenIcon, CompassIcon, HomeIcon, LayersIcon, UsersIcon } from '@/shared/components/icons'
import { getActiveNavTo, navItems } from '@/shared/data/navigation'
import { useI18n } from '@/shared/hooks/useI18n'
import type { NavId } from '@/shared/types'
import { cn } from '@/shared/utils/cn'

const NAV_ICONS: Record<NavId, typeof HomeIcon> = {
  home: HomeIcon,
  team: UsersIcon,
  projects: LayersIcon,
  insights: BookOpenIcon,
  about: CompassIcon,
}

/**
 * Gradient-rich floating glass capsule Bottom Navigation Bar for phones (< md):
 * - Preserves existing 5-item bottom capsule design and >= 44px touch targets
 * - Motion layoutId glides the vibrant orange-amber gradient indicator cleanly between active tabs
 * - Crisp spring icon lift and tactile whileTap feedback tailored for touchscreen ergonomics
 */
export function MobileBottomNav() {
  const { t } = useI18n()
  const { pathname, hash } = useLocation()
  const activeTo = getActiveNavTo(navItems, pathname, hash)

  return (
    <nav
      aria-label={t.a11y.mobileNav}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[26.5rem] md:hidden"
    >
      {/* Soft warm ambient glow beneath the floating capsule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 -bottom-2 -z-10 h-6 rounded-full bg-[radial-gradient(closest-side,rgb(255_105_0/0.38),transparent)]"
      />

      {/* Glowing multi-stop gradient border shell */}
      <div className="header-gradient-frame rounded-full p-[1.5px]">
        <div className="header-gradient-shell-scrolled relative overflow-hidden rounded-full px-1.5 py-1">
          {/* Specular top prism edge hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_180_0/0.75),transparent)]"
          />

          <ul className="grid grid-cols-5 items-center gap-0.5">
            {navItems.map((item) => {
              const active = item.to === activeTo
              const Icon = NAV_ICONS[item.id]
              return (
                <li key={item.to} className="min-w-0">
                  <m.div whileTap={{ scale: 0.92 }} transition={PRISM_SNAPPY_SPRING}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 transition-colors duration-200',
                        active ? 'text-accent-fg' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId="mobile-bottom-active-pill"
                          aria-hidden="true"
                          transition={PRISM_SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_6px_18px_-4px_rgb(255_95_0/0.6)]"
                        />
                      ) : null}
                      <m.span
                        animate={active ? { y: -0.5, scale: 1.08 } : { y: 0, scale: 1 }}
                        transition={PRISM_SNAPPY_SPRING}
                        className="relative z-10"
                      >
                        <Icon
                          size={18}
                          strokeWidth={active ? 2.3 : 1.75}
                          aria-hidden="true"
                        />
                      </m.span>
                      <span
                        className={cn(
                          'relative z-10 max-w-full truncate text-[11px] leading-tight whitespace-nowrap',
                          active ? 'font-semibold' : 'font-medium',
                        )}
                      >
                        {t.nav[item.id]}
                      </span>
                    </Link>
                  </m.div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
