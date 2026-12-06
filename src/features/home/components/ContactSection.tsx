import { lazy, Suspense } from 'react'
import { GlassPrism } from '@/shared/components/brand/GlassPrism'
import { MailIcon, MapPinIcon, SocialIcon } from '@/shared/components/icons'
import { IconButton } from '@/shared/components/ui/IconButton'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'

// The form (and Framer Motion with it) loads as its own chunk when this section mounts.
const ContactForm = lazy(() => import('./ContactForm'))

export function ContactSection() {
  const { t } = useI18n()
  return (
    <Section id="contact" labelledBy="contact-title" className="overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-40 start-1/2 h-[36rem] w-[60rem] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] rtl:translate-x-1/2 max-md:w-[28rem]" />
        <GlassPrism className="absolute -top-10 -end-24 w-[30rem] opacity-60 max-md:hidden" />
      </div>

      <Reveal>
        <h2 id="contact-title" className="text-headline font-semibold text-fg">
          <span className="block">{t.contact.titleLine1}</span>
          <span className="block text-gradient">{t.contact.titleLine2}</span>
        </h2>
        <p className="mt-6 max-w-xl text-lead text-fg-muted">{t.contact.description}</p>
      </Reveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <Reveal delay={80}>
          <ul className="grid gap-6">
            <li className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                <MailIcon size={20} />
              </span>
              <div>
                <p className="text-sm text-fg-subtle">{t.contact.emailLabel}</p>
                <a href={`mailto:${siteConfig.email}`} dir="ltr" className="inline-block min-h-11 py-2 text-lg font-medium text-fg transition-colors hover:text-accent-text">
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-accent-text">
                <MapPinIcon size={20} />
              </span>
              <div>
                <p className="text-sm text-fg-subtle">{t.contact.locationLabel}</p>
                <p className="text-lg font-medium text-fg">{t.site.location}</p>
              </div>
            </li>
          </ul>

          <ul className="mt-9 flex gap-2" aria-label={t.a11y.socialLinks}>
            {siteConfig.socials.map((social) => (
              <li key={social.platform}>
                <IconButton href={social.href} label={social.label} variant="outline">
                  <SocialIcon platform={social.platform} size={18} />
                </IconButton>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={160}>
          <Suspense fallback={<div aria-hidden="true" className="min-h-[26rem]" />}>
            <ContactForm />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  )
}
