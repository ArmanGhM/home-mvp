import { Link } from 'react-router-dom'
import { Logo } from '@/shared/components/brand/Logo'
import { ArrowUpIcon, MailIcon, MapPinIcon, SocialIcon } from '@/shared/components/icons'
import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'
import { IconButton } from '@/shared/components/ui/IconButton'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { fmt, formatYear } from '@/i18n'
import { navItems } from '@/shared/data/navigation'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery'

const NOW = new Date()

/**
 * Unified Architectural PRISM4 Footer:
 * - Single cohesive surface topped by a luminous spectral seam (zero disconnected floating cards)
 * - Integrated Collaboration Finale header band separated by hairline rules
 * - 4-zone editorial directory: Brand Area, Explore Navigation, Page Sections, Contact & Socials
 * - Responsive stacked flow on mobile with 44px touch targets and generous clearance above MobileBottomNav
 * - Bottom colophon bar with copyright, credit, and interactive Back to Top control
 */
export function Footer() {
  const { t, locale } = useI18n()
  const reducedMotion = usePrefersReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const sectionLinks = [
    { to: '/#about', label: t.nav.about },
    { to: '/#team', label: t.nav.team },
    { to: '/#projects', label: t.nav.projects },
    { to: '/#insights', label: t.nav.insights },
    { to: '/#contact', label: t.footer.contactTitle },
  ]

  const yearLabel = fmt(t.footer.rights, { year: formatYear(NOW, locale) })

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-canvas-alt">
      <SectionBackdrop variant="footer" />

      <Container className="relative pt-12 pb-32 md:pt-16 md:pb-10 lg:pt-20">
        {/* 1. Integrated Collaboration Finale Band (no floating card wrapper) */}
        <div className="flex flex-col justify-between gap-7 border-b border-line pb-10 md:flex-row md:items-end md:pb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-xs font-semibold text-accent-text sm:text-sm">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
              />
              <span>{t.hero.visualLabels.studio}</span>
            </p>
            <h2 className="mt-4 text-title font-semibold text-fg">{t.footer.ctaTitle}</h2>
            <p className="mt-3.5 max-w-xl text-lead text-fg-muted">{t.footer.ctaDescription}</p>
          </div>
          <div className="shrink-0">
            <Button to="/#contact" size="lg" withArrow className="max-md:w-full">
              {t.footer.ctaAction}
            </Button>
          </div>
        </div>

        {/* 2. Unified Multi-Column Directory (tailored stacked flow on mobile, 12-col directory on desktop) */}
        <div className="grid gap-8 py-9 md:grid-cols-12 md:gap-8 md:py-12 lg:gap-10">
          {/* Brand Area */}
          <div className="md:col-span-12 lg:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-[1.88] text-fg-muted sm:text-[0.9375rem]">
              {t.footer.tagline}
            </p>
            <p className="mt-2.5 text-xs font-medium text-accent-text">{t.hero.visualLabels.vision}</p>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={t.a11y.socialLinks}>
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <IconButton href={social.href} label={social.label} variant="outline">
                    <SocialIcon platform={social.platform} size={17} />
                  </IconButton>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Area (grouped Explore + On This Page) */}
          <div className="grid grid-cols-2 gap-6 border-t border-line/70 pt-8 md:col-span-7 md:gap-8 md:border-t-0 md:pt-0 lg:col-span-4 lg:border-s lg:border-line/70 lg:ps-8">
            <nav aria-label={t.a11y.footerNav}>
              <h3 className="text-sm font-semibold text-fg">{t.footer.explore}</h3>
              <ul className="mt-3.5 grid gap-0.5">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-11 items-center text-sm text-fg-muted transition-colors hover:text-accent-text md:min-h-9"
                    >
                      {t.nav[item.id]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-sm font-semibold text-fg">{t.footer.sections}</h3>
              <ul className="mt-3.5 grid gap-0.5">
                {sectionLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-11 items-center text-sm text-fg-muted transition-colors hover:text-accent-text md:min-h-9"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Studio Area */}
          <div className="border-t border-line/70 pt-8 md:col-span-5 md:border-t-0 md:pt-0 lg:col-span-3 lg:border-s lg:border-line/70 lg:ps-8">
            <h3 className="text-sm font-semibold text-fg">{t.footer.contactTitle}</h3>
            <ul className="mt-4 grid gap-3.5 text-sm text-fg-muted">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-accent-text md:min-h-9"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                    <MailIcon size={16} />
                  </span>
                  <span className="font-medium">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 md:min-h-9">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                  <MapPinIcon size={16} />
                </span>
                <span>{t.site.location}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-fg-subtle">{t.contact.supportingNote}</p>
          </div>
        </div>

        {/* 3. Bottom Footer Bar */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-line pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-start">
            <p>{yearLabel}</p>
            <span aria-hidden="true">·</span>
            <p>{t.footer.credit}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line-strong bg-surface/65 px-4 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent-text active:scale-95 sm:justify-start md:min-h-10"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUpIcon size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
