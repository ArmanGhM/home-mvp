import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { homeCopy } from '../data/homeCopy'
import ContactForm from './ContactForm'
import styles from './Contact.module.css'

function focusContactInput(reducedMotion: boolean) {
  const input = document.getElementById('name')
  if (!(input instanceof HTMLInputElement)) return
  input.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  input.focus({ preventScroll: true })
}

export function ContactSection() {
  const { dir, locale } = useI18n()
  const copy = homeCopy[locale].contact
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Section id="contact" labelledBy="contact-title" size="page" className="isolate overflow-x-clip">
      <div aria-hidden="true" className={styles.contactAtmosphere} />

      <Reveal kind="fadeUp" className="min-w-0">
        <div className={styles.closingStage} dir={dir}>
          <span aria-hidden="true" className={styles.topPrismHairline} />

          {/* Geometric Orange / Warm Amber / Subtle Yellow Triangle Composition */}
          <svg aria-hidden="true" viewBox="0 0 1200 540" fill="none" preserveAspectRatio="xMidYMid slice" className={styles.prismGeometrySvg}>
            <defs>
              <linearGradient id="contact-prism-warm" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#ff5a00" stopOpacity="0.22" />
                <stop offset="0.58" stopColor="#f59a48" stopOpacity="0.1" />
                <stop offset="1" stopColor="#fbbf24" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="contact-prism-yellow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fbbf24" stopOpacity="0.26" />
                <stop offset="1" stopColor="#ff7a1a" stopOpacity="0.03" />
              </linearGradient>
              <linearGradient id="contact-prism-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7a1a" stopOpacity="0.55" />
                <stop offset="0.55" stopColor="#f59a48" stopOpacity="0.34" />
                <stop offset="1" stopColor="#fbbf24" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            <polygon points="180,24 410,418 -50,418" fill="url(#contact-prism-warm)" stroke="url(#contact-prism-stroke)" strokeWidth="1.15" />
            <polygon points="180,118 326,374 34,374" stroke="#fbbf24" strokeOpacity="0.24" strokeWidth="0.9" />
            <line x1="180" y1="24" x2="180" y2="418" stroke="#f59a48" strokeOpacity="0.24" strokeWidth="0.9" />

            <g className="prism-ambient-float">
              <polygon points="1030,40 1220,350 840,350" fill="url(#contact-prism-yellow)" stroke="url(#contact-prism-stroke)" strokeWidth="1" />
              <polygon points="945,170 1055,365 835,365" stroke="#ff7a1a" strokeOpacity="0.28" strokeWidth="0.95" />
              <rect x="524" y="64" width="66" height="66" rx="3" transform="rotate(45 557 97)" stroke="#fbbf24" strokeOpacity="0.22" strokeWidth="0.9" />
            </g>
          </svg>

          <div className={styles.intro}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.eyebrowTriangle} />
              <span aria-hidden="true" className={styles.eyebrowRule} />
              <span>{copy.eyebrow}</span>
            </p>

            <h2 id="contact-title" className={styles.title}>
              {copy.titleLine1} <br />
              <span className={styles.titleHighlight}>{copy.titleLine2}</span>
            </h2>
            <p className={styles.description}>{copy.description}</p>

            <ul className={styles.highlightsList}>
              {copy.highlights.map((item, idx) => (
                <li key={item} className={styles.highlightItem}>
                  <span className={styles.highlightMarker}>{formatNumber(idx + 1, locale, 2)}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className={styles.introCtaRow}>
              <button type="button" onClick={() => focusContactInput(reducedMotion)} className={styles.introActionBtn}>
                <span>{copy.cta}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={styles.ctaArrow}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.formPanel}>
            <div className={styles.formShell}>
              <span aria-hidden="true" className={styles.formTopGlow} />
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
