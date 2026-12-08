import { LazyMotion, m } from 'motion/react'
import { useEffect, useRef, type RefObject } from 'react'
import { Link } from 'react-router'
import { PRISM_EASE, PRISM_VIEWPORT } from '../../../shared/prism-design/animations/presets'
import { ArrowUpRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { LazyBoundary } from '../../../shared/prism-design/components/ui/LazyBoundary'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { cn } from '../../../shared/prism-design/utils/cn'
import { lazyWithRetry } from '../../../shared/prism-design/utils/lazyWithRetry'
import { homeCopy } from '../data/homeCopy'
import { useNearViewport } from '../hooks/useNearViewport'
import homeStyles from '../pages/Home.module.css'
import styles from './Contact.module.css'

const loadFeatures = () => import('../../../shared/prism-design/animations/motionFeatures').then((module) => module.default)
const ContactForm = lazyWithRetry(() => import('./ContactForm'))

function focusContactInput(reducedMotion: boolean): boolean {
  const input = document.getElementById('name')
  if (!(input instanceof HTMLInputElement)) return false
  input.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  input.focus({ preventScroll: true })
  return true
}

function ContactFormWithFocus({ focusRequestedRef, reducedMotion }: { focusRequestedRef: RefObject<boolean>; reducedMotion: boolean }) {
  useEffect(() => {
    if (focusRequestedRef.current && focusContactInput(reducedMotion)) {
      focusRequestedRef.current = false
    }
  }, [focusRequestedRef, reducedMotion])

  return <ContactForm />
}

export function ContactSection() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const reducedMotion = usePrefersReducedMotion()
  const formPanelRef = useRef<HTMLDivElement>(null)
  const focusRequestedRef = useRef(false)
  const { ready, loadNow } = useNearViewport(formPanelRef)

  const focusContactForm = () => {
    if (!focusContactInput(reducedMotion)) {
      focusRequestedRef.current = true
      loadNow()
    }
  }

  const quickDestinations = [
    { to: '/team', label: t.nav.team },
    { to: '/projects', label: t.nav.projects },
    { to: '/blog', label: t.nav.insights },
  ]

  return (
    <LazyMotion features={loadFeatures} strict>
      <Section id="contact" labelledBy="contact-title" tone="alt" className={cn('isolate overflow-x-clip', homeStyles.sectionGradientContact)}>
        <SectionBackdrop variant="contact" />

        <Reveal kind="fadeUp" className="min-w-0">
          <div className={styles.panel} dir={dir}>
            <span aria-hidden="true" className={styles.topSeam} />

            <m.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={PRISM_VIEWPORT}
              transition={{ duration: 0.45, ease: PRISM_EASE }}
              className={styles.intro}
            >
              <p className="text-accent-text mb-3 inline-flex items-center gap-2.5 text-xs font-semibold sm:mb-4 sm:text-sm">
                <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
                <span>{copy.contact.eyebrow}</span>
              </p>

              <h2 id="contact-title" className={styles.title}>
                <span className="block">{copy.contact.titleLine1}</span>
                <span className="text-gradient block">{copy.contact.titleLine2}</span>
              </h2>

              <p className={styles.description}>{copy.contact.description}</p>

              <dl className={styles.highlights}>
                {copy.contact.highlights.map((item) => (
                  <div key={item.label} className={styles.highlightRow}>
                    <dt className={styles.highlightLabel}>{item.label}</dt>
                    <dd className={styles.highlightValue}>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <p className="text-fg-subtle text-xs font-medium">{copy.contact.exploreLinksLabel}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {quickDestinations.map((dest) => (
                    <Link key={dest.to} to={dest.to} className="text-fg hover:text-accent-text inline-flex min-h-10 items-center gap-1 text-sm font-semibold transition-colors">
                      <span>{dest.label}</span>
                      <ArrowUpRightIcon size={15} className="text-accent-text rtl:-scale-x-100" />
                    </Link>
                  ))}
                </div>
              </div>
            </m.div>

            <m.div
              ref={formPanelRef}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={PRISM_VIEWPORT}
              transition={{ duration: 0.48, delay: 0.08, ease: PRISM_EASE }}
              className={styles.formPanel}
            >
              {ready ? (
                <LazyBoundary fallback={<div className={styles.formPlaceholder} aria-hidden="true" />}>
                  <ContactFormWithFocus focusRequestedRef={focusRequestedRef} reducedMotion={reducedMotion} />
                </LazyBoundary>
              ) : (
                <div className={styles.formPlaceholder}>
                  <Button variant="secondary" size="md" onClick={focusContactForm}>
                    {t.contact.cta}
                  </Button>
                </div>
              )}
            </m.div>
          </div>
        </Reveal>
      </Section>
    </LazyMotion>
  )
}
