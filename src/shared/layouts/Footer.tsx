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
 * Architectural PRISM4 Footer:
 * - Dedicated Mobile Layout (< md): Layered glass brand & CTA card, compact 2-column
 *   thumb-friendly route/section tiles, tactile social & contact dock, and generous
 *   bottom clearance above the floating MobileBottomNav capsule.
 * - Desktop Layout (md+): Elevated glass collaboration finale banner, spacious 4-column
 *   editorial directory, and quiet bottom colophon with interactive Back to Top.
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

      {/* ───────────── Mobile Dedicated Layout (< md) ───────────── */}
      <Container className="relative pt-10 pb-32 md:hidden">
        {/* Layered spectral glass brand & collaboration spotlight card */}
        <div className="prism-frame rounded-2xl p-px">
          <div className="glass-panel relative overflow-hidden rounded-[calc(1rem-1px)] p-6">
            <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-8 top-0 h-px opacity-85" />
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{t.footer.tagline}</p>

            <div className="mt-6 border-t border-line/80 pt-5">
              <h2 className="text-heading font-semibold text-fg">{t.footer.ctaTitle}</h2>
              <p className="mt-1.5 text-sm text-fg-muted">{t.footer.ctaDescription}</p>
              <div className="mt-5">
                <Button to="/#contact" size="md" fullWidth withArrow>
                  {t.footer.ctaAction}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Structured 2-column quick access links (large thumb targets) */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <nav aria-label={t.a11y.footerNav} className="rounded-2xl border border-line bg-surface/65 p-4">
            <h3 className="text-xs font-semibold text-accent-text">{t.footer.explore}</h3>
            <ul className="mt-2.5 grid gap-0.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-fg-muted transition-colors hover:bg-fg/[0.04] hover:text-fg"
                  >
                    {t.nav[item.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-2xl border border-line bg-surface/65 p-4">
            <h3 className="text-xs font-semibold text-accent-text">{t.footer.sections}</h3>
            <ul className="mt-2.5 grid gap-0.5">
              {sectionLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-fg-muted transition-colors hover:bg-fg/[0.04] hover:text-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact & tactile social dock */}
        <div className="mt-3 rounded-2xl border border-line bg-surface/65 p-5">
          <h3 className="text-xs font-semibold text-accent-text">{t.footer.contactTitle}</h3>
          <div className="mt-3 grid gap-2.5 text-sm text-fg-muted">
            <a
              href={`mailto:${siteConfig.email}`}
              dir="ltr"
              className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-accent-text"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                <MailIcon size={16} />
              </span>
              <span className="font-medium">{siteConfig.email}</span>
            </a>
            <div className="flex min-h-11 items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                <MapPinIcon size={16} />
              </span>
              <span>{t.site.location}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-4">
            <ul className="flex gap-2" aria-label={t.a11y.socialLinks}>
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <IconButton href={social.href} label={social.label} variant="outline">
                    <SocialIcon platform={social.platform} size={17} />
                  </IconButton>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface/80 px-4 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent-text active:scale-95"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUpIcon size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Quiet mobile colophon */}
        <div className="mt-6 flex flex-col items-center gap-1 text-center text-xs text-fg-subtle">
          <p>{yearLabel}</p>
          <p>{t.footer.credit}</p>
        </div>
      </Container>

      {/* ───────────── Desktop Editorial Layout (md+) ───────────── */}
      <Container className="relative hidden pt-16 pb-10 md:block">
        {/* Spectral-framed glass collaboration finale banner */}
        <div className="prism-frame rounded-panel p-px">
          <div className="glass-panel relative overflow-hidden rounded-[calc(var(--radius-panel)-1px)] p-8 lg:p-10">
            <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-14 top-0 h-px opacity-85" />
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <h2 className="text-title font-semibold text-fg">{t.footer.ctaTitle}</h2>
                <p className="mt-3 text-lead text-fg-muted">{t.footer.ctaDescription}</p>
              </div>
              <div className="shrink-0">
                <Button to="/#contact" size="lg" withArrow>
                  {t.footer.ctaAction}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-column footer directory */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1.25fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">{t.footer.tagline}</p>
            <ul className="mt-6 flex gap-2" aria-label={t.a11y.socialLinks}>
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <IconButton href={social.href} label={social.label} variant="outline" size="sm">
                    <SocialIcon platform={social.platform} size={16} />
                  </IconButton>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t.a11y.footerNav}>
            <h3 className="text-sm font-semibold text-fg">{t.footer.explore}</h3>
            <ul className="mt-4 grid gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-8 items-center text-sm text-fg-muted transition-colors hover:text-accent-text"
                  >
                    {t.nav[item.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold text-fg">{t.footer.sections}</h3>
            <ul className="mt-4 grid gap-1">
              {sectionLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-8 items-center text-sm text-fg-muted transition-colors hover:text-accent-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-fg">{t.footer.contactTitle}</h3>
            <ul className="mt-4 grid gap-3 text-sm text-fg-muted">
              <li className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                  <MailIcon size={16} />
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-flex min-h-8 items-center transition-colors hover:text-accent-text"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                  <MapPinIcon size={16} />
                </span>
                <span>{t.site.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar: copyright, credit, and interactive Back to Top */}
        <div className="flex items-center justify-between gap-4 border-t border-line pt-6 text-sm text-fg-subtle">
          <div className="flex items-center gap-4">
            <p>{yearLabel}</p>
            <span aria-hidden="true">·</span>
            <p>{t.footer.credit}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-10 items-center gap-2 rounded-control border border-line-strong bg-surface/70 px-4 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent-text"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUpIcon size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
