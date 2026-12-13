import { useId, type ReactNode } from 'react'
import { useEnglish } from './language'
import { useTheme } from '../prism-design/hooks/useTheme'
import styles from './BlogShell.module.css'

/** The shared SiteLayout owns page height and navigation; this shell owns the editorial reading surface. */
export function BlogShell({ children }: { children: ReactNode }) {
  const english = useEnglish()
  const { theme } = useTheme()
  const uid = useId().replace(/:/g, '')

  return (
    <div className={styles.shell} data-theme={theme} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} id="blog-top">
      <div aria-hidden="true" className={styles.editorialBackdrop}>
        <svg viewBox="0 0 1440 760" fill="none" preserveAspectRatio="xMidYMin slice" className={styles.editorialSvg}>
          <defs>
            <linearGradient id={`${uid}-ed-warm`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff6a14" stopOpacity="0.1" />
              <stop offset="1" stopColor="#f59a48" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-ed-cool`} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3b82f6" stopOpacity="0.08" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Editorial Typographic Column Rules */}
          <line x1="120" y1="0" x2="120" y2="760" className={styles.editorialRule} />
          <line x1="480" y1="0" x2="480" y2="760" className={styles.editorialRuleSubtle} />
          <line x1="960" y1="0" x2="960" y2="760" className={styles.editorialRuleSubtle} />
          <line x1="1320" y1="0" x2="1320" y2="760" className={styles.editorialRule} />
          <line x1="0" y1="196" x2="1440" y2="196" className={styles.editorialRule} />
          <line x1="0" y1="540" x2="1440" y2="540" className={styles.editorialRuleSubtle} />

          {/* Offset Rectangular Editorial Plates, PRISM4 Triangular Facets & Arcs */}
          <polygon points="1090,-20 1460,210 1010,330" fill={`url(#${uid}-ed-warm)`} />
          <polygon points="1160,18 1390,152 1105,244" className={styles.editorialPlateWarm} />
          <rect x="990" y="36" width="290" height="148" rx="4" fill={`url(#${uid}-ed-warm)`} className={styles.editorialPlateWarm} />
          <rect x="1032" y="72" width="210" height="106" rx="3" className={styles.editorialPlateHairline} />
          <rect x="150" y="390" width="240" height="130" rx="4" fill={`url(#${uid}-ed-cool)`} className={styles.editorialPlateCool} />
          <circle cx="1180" cy="480" r="190" className={styles.editorialArc} strokeDasharray="3 7" />
          <path d="M120 196h18M129 187v18" className={styles.editorialCrosshair} />
          <path d="M1311 540h18M1320 531v18" className={styles.editorialCrosshair} />
        </svg>
      </div>
      {children}
    </div>
  )
}
