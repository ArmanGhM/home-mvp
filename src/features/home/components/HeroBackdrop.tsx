import { memo, useId } from 'react'
import { Parallax } from '../../../shared/prism-design/components/ui/Parallax'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { cn } from '../../../shared/prism-design/utils/cn'
import styles from '../pages/Home.module.css'

/**
 * Geometric backdrop inspired directly by PRISM4's bipartite triangle mark:
 * two subtle tonal facets divided along a crisp central axis, with an inner
 * inverted apex facet and light refraction lines guiding down into #about.
 * Uses CSS accent tokens so both Warm Stone Light and Dark Prismatic render cleanly.
 */
function PrismFacetGeometry({ detailed }: { detailed: boolean }) {
  const uid = useId().replace(/:/g, '')

  return (
    <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full select-none rtl:-scale-x-100">
      <defs>
        <linearGradient id={`${uid}-left-facet`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.11" />
          <stop offset="0.7" stopColor="var(--accent)" stopOpacity="0.03" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-right-facet`} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="var(--prism-secondary)" stopOpacity="0.14" />
          <stop offset="0.65" stopColor="var(--prism-gold)" stopOpacity="0.045" />
          <stop offset="1" stopColor="var(--prism-gold)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.36" />
          <stop offset="0.55" stopColor="var(--prism-secondary)" stopOpacity="0.26" />
          <stop offset="1" stopColor="var(--prism-gold)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Primary bipartite prism silhouette anchored behind the hero showcase */}
      <path d="M840 48 1196 676H840Z" fill={`url(#${uid}-right-facet)`} />
      <path d="M840 48 484 676H840Z" fill={`url(#${uid}-left-facet)`} />
      <path d="M840 48 1196 676H484Z" stroke={`url(#${uid}-edge)`} strokeWidth="1" />
      <line x1="840" y1="48" x2="840" y2="676" stroke={`url(#${uid}-edge)`} strokeWidth="0.9" />

      {/* Inverted core hollow facet echoing PrismMark's inner notch */}
      <path d="M840 318 960 532H720Z" className="stroke-accent/25" strokeWidth="1" />

      {detailed ? (
        <>
          {/* Refraction lines linking the hero axis smoothly toward the lower content seam */}
          <line x1="840" y1="48" x2="210" y2="760" stroke={`url(#${uid}-edge)`} strokeWidth="0.75" opacity="0.6" />
          <line x1="840" y1="318" x2="48" y2="610" stroke={`url(#${uid}-edge)`} strokeWidth="0.65" opacity="0.45" />
          <path d="M510 56 616 244H404Z" className="stroke-accent/18" strokeWidth="0.85" />
        </>
      ) : null}
    </svg>
  )
}

export const HeroBackdrop = memo(function HeroBackdrop({ tier = 'high' }: { tier?: PerformanceTier }) {
  if (tier === 'lite') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
        <div className={cn(styles.heroAtmosphere, 'absolute inset-0 opacity-95 dark:opacity-100')} />
        <div className="to-canvas absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent" />
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
      <div className={cn(styles.heroAtmosphere, 'absolute inset-0 opacity-95 dark:opacity-100')} />

      {tier === 'high' ? (
        <Parallax distance={34} scope="section" className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-75" />
          <PrismFacetGeometry detailed />
        </Parallax>
      ) : (
        <PrismFacetGeometry detailed={false} />
      )}

      <div className="bg-grain absolute inset-0 opacity-[0.025] dark:opacity-[0.055]" />
      <div className="to-canvas-alt/75 absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent" />
    </div>
  )
})
