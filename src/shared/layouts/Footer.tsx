import { Link } from 'react-router-dom'
import { Logo } from '@/shared/components/brand/Logo'
import { MailIcon, MapPinIcon, SocialIcon } from '@/shared/components/icons'
import { Container } from '@/shared/components/ui/Container'
import { IconButton } from '@/shared/components/ui/IconButton'
import { fmt, formatYear } from '@/i18n'
import { navItems } from '@/shared/data/navigation'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'

const NOW = new Date()

export function Footer() {
  const { t, locale } = useI18n()
  return (
    <footer className="border-t border-line bg-canvas-alt">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-fg-muted">{t.footer.tagline}</p>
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
            <h2 className="text-sm font-semibold text-fg">{t.footer.explore}</h2>
            <ul className="mt-4 grid gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-11 min-w-11 items-center rounded text-fg-muted transition-colors hover:text-accent-text md:min-h-8">
                    {t.nav[item.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-fg">{t.footer.contactTitle}</h2>
            <ul className="mt-4 grid gap-3 text-fg-muted">
              <li className="flex items-center gap-3">
                <MailIcon size={18} className="text-accent-text" />
                <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-11 items-center rounded transition-colors hover:text-accent-text md:min-h-8">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPinIcon size={18} className="text-accent-text" />
                <span>{t.site.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>{fmt(t.footer.rights, { year: formatYear(NOW, locale) })}</p>
          <p>{t.footer.credit}</p>
        </div>
      </Container>
    </footer>
  )
}
