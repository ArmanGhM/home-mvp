import { lazy, Suspense } from 'react';
import { MailIcon, MapPinIcon, SocialIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { IconButton } from '@/shared/components/ui/IconButton';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { siteConfig } from '@/shared/data/site';
import { useI18n } from '@/shared/hooks/useI18n';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';

const ContactForm = lazy(() => import('./ContactForm'));

export function ContactSection() {
  const { t } = useI18n();
  const reducedMotion = usePrefersReducedMotion();

  const focusContactForm = () => {
    const input = document.getElementById('name');
    if (input instanceof HTMLInputElement) {
      input.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
      input.focus({ preventScroll: true });
    }
  };

  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      className="cv-auto border-line/70 isolate overflow-hidden border-t"
    >
      <SectionBackdrop variant="contact" />

      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
        {}
        <Reveal kind="clipReveal">
          <p className="text-accent-text inline-flex items-center gap-3 text-sm font-medium">
            <span
              aria-hidden="true"
              className="h-px w-7 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
            />
            <span>{t.contact.eyebrow}</span>
          </p>

          <h2
            id="contact-title"
            className="text-headline text-fg mt-5 flex flex-col gap-1.5 font-semibold sm:gap-2"
          >
            <span className="block">{t.contact.titleLine1}</span>
            <span className="text-gradient block">{t.contact.titleLine2}</span>
          </h2>

          <p className="text-lead text-fg-muted mt-7 max-w-xl">{t.contact.description}</p>
          <p className="text-fg-subtle mt-3.5 text-sm font-medium">
            {t.contact.supportingNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" withArrow onClick={focusContactForm}>
              {t.contact.cta}
            </Button>
          </div>

          <div className="border-line mt-12 border-t pt-8">
            <ul className="grid gap-5 sm:grid-cols-2">
              <li className="flex items-center gap-3.5">
                <span className="border-line-strong/80 bg-surface/75 text-accent-text grid size-11 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
                  <MailIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-fg-subtle text-xs font-medium">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    dir="ltr"
                    className="text-fg hover:text-accent-text inline-block min-h-11 py-2 text-base font-medium transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="border-line-strong/80 bg-surface/75 text-accent-text grid size-11 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
                  <MapPinIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-fg-subtle text-xs font-medium">
                    {t.contact.locationLabel}
                  </p>
                  <p className="text-fg py-1 text-base font-medium">{t.site.location}</p>
                </div>
              </li>
            </ul>

            <ul className="mt-7 flex gap-2" aria-label={t.a11y.socialLinks}>
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <IconButton href={social.href} label={social.label} variant="outline">
                    <SocialIcon platform={social.platform} size={18} />
                  </IconButton>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {}
        <Reveal delay={110} kind="prismRise">
          <div className="prism-frame rounded-panel p-px">
            <div className="glass-panel relative overflow-hidden rounded-[calc(var(--radius-panel)-1px)] p-6 sm:p-9">
              <span
                aria-hidden="true"
                className="prism-seam pointer-events-none absolute inset-x-10 top-0 h-px opacity-85"
              />
              <Suspense fallback={<div aria-hidden="true" className="min-h-[26rem]" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
