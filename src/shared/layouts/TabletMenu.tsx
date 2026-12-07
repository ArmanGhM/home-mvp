import { m } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PRISM_EASE } from '@/shared/animations/presets';
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CompassIcon,
  HomeIcon,
  LayersIcon,
  UsersIcon,
} from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { navItems } from '@/shared/data/navigation';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { useI18n } from '@/shared/hooks/useI18n';
import { useLockBodyScroll } from '@/shared/hooks/useLockBodyScroll';
import type { NavId } from '@/shared/types';
import { cn } from '@/shared/utils/cn';

const NAV_ICONS: Record<NavId, typeof HomeIcon> = {
  home: HomeIcon,
  team: UsersIcon,
  projects: LayersIcon,
  insights: BookOpenIcon,
  about: CompassIcon,
};

interface TabletMenuProps {
  open: boolean;
  activeTo?: string;
  onClose: () => void;
}

export function TabletMenu({ open, activeTo, onClose }: TabletMenuProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, onClose);

  return (
    <div className="hidden md:block lg:hidden">
      {}
      <m.div
        aria-hidden="true"
        onClick={onClose}
        initial={false}
        animate={open ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.24, ease: PRISM_EASE }}
        className={cn(
          'bg-canvas/55 fixed inset-0 z-0',
          open
            ? 'pointer-events-auto visible backdrop-blur-[6px]'
            : 'pointer-events-none invisible',
        )}
      />

      {}
      <m.div
        id="tablet-nav-menu"
        ref={panelRef}
        aria-hidden={!open}
        initial={false}
        animate={
          open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -10, scale: 0.98 }
        }
        transition={{ duration: 0.28, ease: PRISM_EASE }}
        className={cn(
          'pointer-events-none absolute inset-x-[var(--spacing-gutter)] top-full z-10 origin-top pt-2.5 will-change-transform',
          open ? 'visible' : 'invisible',
        )}
      >
        <div
          className={cn(
            'header-gradient-frame max-w-page mx-auto rounded-2xl p-px',
            open ? 'pointer-events-auto' : 'pointer-events-none',
          )}
        >
          <div
            className={cn(
              'relative overflow-hidden rounded-[calc(1rem-1px)] p-4',
              open ? 'header-gradient-shell-scrolled' : 'bg-surface',
            )}
          >
            {}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_110_0/0.75)_30%,rgb(255_176_0/0.75)_70%,transparent)]"
            />

            <nav aria-label={t.a11y.mainNav}>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {navItems.map((item, i) => {
                  const active = item.to === activeTo;
                  const Icon = NAV_ICONS[item.id];
                  return (
                    <m.li
                      key={item.to}
                      initial={false}
                      animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.28,
                        delay: open ? 0.04 + i * 0.035 : 0,
                        ease: PRISM_EASE,
                      }}
                      whileTap={{ scale: 0.985 }}
                    >
                      <Link
                        to={item.to}
                        onClick={onClose}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'group flex min-h-12 min-w-0 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-[color,background-color,box-shadow] duration-200',
                          active
                            ? 'text-accent-fg bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_8px_22px_-6px_rgb(255_95_0/0.6),inset_0_1px_0_rgb(255_255_255/0.32)]'
                            : 'bg-canvas/35 text-fg hover:border-line-strong/75 hover:bg-fg/[0.06] border border-transparent',
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              'grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200',
                              active
                                ? 'text-accent-fg bg-black/15'
                                : 'bg-fg/[0.06] text-accent-text group-hover:bg-accent/15',
                            )}
                          >
                            <Icon size={17} strokeWidth={active ? 2.25 : 1.85} />
                          </span>
                          <span
                            className={cn(
                              'truncate text-[0.95rem] whitespace-nowrap',
                              active ? 'font-bold' : 'font-medium',
                            )}
                          >
                            {t.nav[item.id]}
                          </span>
                        </span>
                        <ArrowUpRightIcon
                          size={16}
                          aria-hidden="true"
                          className={cn(
                            'shrink-0 transition-transform duration-200 rtl:-scale-x-100',
                            active
                              ? 'opacity-90'
                              : 'text-fg-subtle group-hover:text-accent-text opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 rtl:group-hover:-translate-x-0.5',
                          )}
                        />
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-line/70 mt-3.5 flex flex-wrap items-center justify-between gap-4 border-t pt-3.5">
              <p className="text-fg-muted min-w-0 text-xs font-medium">
                {t.hero.visualLabels.vision}
              </p>
              <Button
                to="/#contact"
                size="sm"
                withArrow
                onClick={onClose}
                className="shrink-0 whitespace-nowrap"
              >
                {t.nav.join}
              </Button>
            </div>
          </div>
        </div>
      </m.div>
    </div>
  );
}
