import { Link, useLocation } from 'react-router-dom'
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
 * - 1.5px glowing orange-amber gradient border ring with soft bottom ambient glow
 * - Multi-layer dark/theme-aware gradient glass shell + backdrop-blur fallback
 * - Vibrant gradient-filled active pill highlight, >= 44px touch targets, and env(safe-area-inset-bottom)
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
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 transition-[color,background-color,box-shadow,transform] duration-200',
                      active
                        ? 'bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] text-accent-fg shadow-[0_6px_18px_-4px_rgb(255_95_0/0.6)] scale-[1.02]'
                        : 'text-fg-muted hover:text-fg active:scale-95',
                    )}
                  >
                    <Icon
                      size={18}
                      strokeWidth={active ? 2.3 : 1.75}
                      aria-hidden="true"
                      className={cn('transition-transform duration-200', !active && 'group-hover:scale-105')}
                    />
                    <span className={cn('max-w-full truncate text-[11px] leading-tight whitespace-nowrap', active ? 'font-semibold' : 'font-medium')}>
                      {t.nav[item.id]}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
