import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "@/shared/components/brand/Logo";
import { CloseIcon, MenuIcon } from "@/shared/components/icons";
import { Button } from "@/shared/components/ui/Button";
import { LanguageSwitch } from "@/shared/components/ui/LanguageSwitch";
import { ScrollProgress } from "@/shared/components/ui/ScrollProgress";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { getActiveNavTo, navItems } from "@/shared/data/navigation";
import { useI18n } from "@/shared/hooks/useI18n";
import { useScrolled } from "@/shared/hooks/useScrolled";
import { cn } from "@/shared/utils/cn";
import { TabletMenu } from "./TabletMenu";

export function Navbar() {
  const { t } = useI18n();
  const scrolled = useScrolled(16);
  const { pathname, hash } = useLocation();

  const locationKey = `${pathname}${hash}`;
  const activeTo = getActiveNavTo(navItems, pathname, hash);

  const [openKey, setOpenKey] = useState<string | null>(null);
  const menuOpen = openKey === locationKey;

  const toggleMenu = useCallback(() => {
    setOpenKey((prev) => (prev === locationKey ? null : locationKey));
  }, [locationKey]);

  const closeMenu = useCallback(() => {
    setOpenKey(null);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");

    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpenKey(null);
    };

    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="relative z-40 md:fixed md:inset-x-0 md:top-3.5 md:z-50 md:px-[var(--spacing-gutter)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[14%] -top-4 -z-10 hidden h-20 rounded-full bg-[radial-gradient(closest-side,rgb(255_110_0/0.24),transparent)] opacity-90 md:block"
      />

      <div
        className={cn(
          "relative z-10 mx-auto max-w-page transition-[box-shadow,opacity] duration-300",
          "md:header-gradient-frame md:rounded-2xl md:p-px",
        )}
      >
        <div
          className={cn(
            "relative flex h-14 min-h-14 items-center justify-between gap-4",
            "px-[var(--spacing-gutter)]",
            "transition-[background-image,box-shadow] duration-300",
            "max-md:header-gradient-shell max-md:border-b max-md:border-line/70",
            "md:h-[4.15rem] md:min-h-[4.15rem] md:overflow-hidden",
            "md:rounded-[calc(1rem-1px)] md:px-4",
            "lg:grid lg:h-[4.35rem] lg:min-h-[4.35rem]",
            "lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
            "lg:items-center lg:gap-3 lg:px-4 xl:gap-6 xl:px-5",
            scrolled
              ? "md:header-gradient-shell-scrolled"
              : "md:header-gradient-shell",
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_105_0/0.72)_30%,rgb(255_176_0/0.72)_70%,transparent)] md:top-0 md:bottom-auto"
          />

          <div className="flex h-full min-w-0 shrink-0 items-center lg:justify-self-start">
            <Logo />
          </div>

          <nav
            aria-label={t.a11y.mainNav}
            className="hidden h-full items-center lg:flex lg:justify-self-center"
          >
            <ul className="flex items-center gap-0.5 rounded-xl border border-line/80 bg-canvas/50 p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.06)] xl:gap-1">
              {navItems.map((item) => {
                const active = item.to === activeTo;

                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg transition-[color,background-color,box-shadow,transform] duration-200",
                        "lg:px-2.5 lg:text-[0.84rem] xl:px-3.5 xl:text-[0.9rem]",
                        active
                          ? "bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] font-semibold text-accent-fg shadow-[0_6px_18px_-4px_rgb(255_95_0/0.55),inset_0_1px_0_rgb(255_255_255/0.3)]"
                          : "font-medium text-fg-muted hover:bg-fg/[0.06] hover:text-fg",
                      )}
                    >
                      {t.nav[item.id]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex h-full min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 lg:justify-self-end">
            <div className="max-md:contents md:inline-flex md:items-center md:gap-1 md:rounded-full md:border md:border-line/75 md:bg-canvas/45 md:p-1 md:shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]">
              <LanguageSwitch className="max-sm:w-11 max-sm:justify-center max-sm:px-0 md:border-transparent md:bg-transparent md:shadow-none" />

              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-line-strong/65 md:block"
              />

              <ThemeToggle className="md:border-transparent md:bg-transparent md:shadow-none" />
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="tablet-nav-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className={cn(
                "relative hidden size-10 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,box-shadow,transform] duration-200 active:scale-95 md:inline-flex lg:hidden",
                menuOpen
                  ? "border border-accent/60 bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] text-accent-fg shadow-[0_6px_18px_-4px_rgb(255_95_0/0.58)]"
                  : "border border-line-strong/80 bg-canvas/55 text-fg hover:border-accent/60 hover:bg-accent/10 hover:text-accent-text",
              )}
            >
              <span
                className="relative grid size-5 place-items-center"
                aria-hidden="true"
              >
                <MenuIcon
                  size={19}
                  className={cn(
                    "col-start-1 row-start-1 transition-[transform,opacity] duration-200",
                    menuOpen
                      ? "scale-50 rotate-90 opacity-0"
                      : "scale-100 rotate-0 opacity-100",
                  )}
                />

                <CloseIcon
                  size={19}
                  className={cn(
                    "col-start-1 row-start-1 transition-[transform,opacity] duration-200",
                    menuOpen
                      ? "scale-100 rotate-0 opacity-100"
                      : "scale-50 -rotate-90 opacity-0",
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

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden md:block">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  );
}
