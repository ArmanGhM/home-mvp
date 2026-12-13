import { memo, useId, type CSSProperties } from 'react'
import { cn } from '../../../shared/prism-design/utils/cn'
import styles from '../pages/Home.module.css'

/**
 * Hero geometric art direction derived directly from the PRISM4 split-triangle mark
 * (0.56 half-base-to-height proportion, vertical prism ridge, nested triangular aperture).
 * Uses distinct multi-layered triangular planes, architectural proportion rectangles,
 * masked 60-degree refraction lines, and GPU-composited counter-parallax on high-tier desktop.
 */
function DesktopGeometry({ uid }: { uid: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden size-full select-none lg:block rtl:-scale-x-100">
      <svg viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${uid}-d-back-plane`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.09" />
            <stop offset="0.55" stopColor="#3b82f6" stopOpacity="0.06" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-d-tri-l`} x1="0.2" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.24" />
            <stop offset="0.6" stopColor="#ff7628" stopOpacity="0.095" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.015" />
          </linearGradient>
          <linearGradient id={`${uid}-d-tri-r`} x1="0.08" y1="0" x2="0.92" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.26" />
            <stop offset="0.62" stopColor="#ff7628" stopOpacity="0.09" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-d-rect`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff8533" stopOpacity="0.11" />
            <stop offset="0.65" stopColor="#e96320" stopOpacity="0.035" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-d-stroke`} x1="0.15" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#ff944d" stopOpacity="0.58" />
            <stop offset="0.64" stopColor="#e96320" stopOpacity="0.26" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`${uid}-d-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="0.7" stopColor="#60a5fa" stopOpacity="0.075" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.01" />
          </linearGradient>
          <pattern id={`${uid}-d-prism-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 28 M 0 0 L 28 28" stroke="#ff8533" strokeOpacity="0.09" strokeWidth="0.6" />
          </pattern>
          <mask id={`${uid}-d-aperture`}>
            <rect width="1440" height="780" fill="#fff" />
            <path d="M1068 332 1200 568H936Z" fill="#000" />
          </mask>
        </defs>

        {/* Architectural Datum Horizon & Precision Axis Lines */}
        <line x1="0" y1="604" x2="1440" y2="604" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.65" opacity="0.28" />
        <line x1="560" y1="44" x2="1068" y2="44" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.75" opacity="0.38" />
        <line x1="654" y1="0" x2="654" y2="780" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.65" opacity="0.18" />

        {/* Layer 1: Deep Cropped Monolith Triangle Plane + Masked Isometric Pattern */}
        <path d="M1068 -56 1554 786H582Z" fill={`url(#${uid}-d-back-plane)`} />
        <path d="M1068 -56 1554 786H582Z" fill={`url(#${uid}-d-prism-grid)`} opacity="0.65" />
        <path d="M1068 -56 1554 786H582Z" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.75" opacity="0.34" />

        {/* Layer 2: Primary PRISM4 Split-Triangle Signature (0.56 Ratio + Nested Aperture) */}
        <g mask={`url(#${uid}-d-aperture)`}>
          <path d="M1068 44 1068 674H714Z" fill={`url(#${uid}-d-tri-l)`} />
          <path d="M1068 44 1422 674H1068Z" fill={`url(#${uid}-d-tri-r)`} />
        </g>
        <path d="M1068 44 1422 674H714Z" stroke={`url(#${uid}-d-stroke)`} strokeWidth="1.25" />
        <line x1="1068" y1="44" x2="1068" y2="674" stroke={`url(#${uid}-d-stroke)`} strokeWidth="1.05" opacity="0.82" />
        <path d="M1068 332 1200 568H936Z" stroke={`url(#${uid}-d-stroke)`} strokeWidth="1.1" opacity="0.9" />
        <path d="M1068 186 1318 632H818Z" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.75" opacity="0.36" />

        {/* Layer 3: Supporting Proportion Columns, Anchoring Square & Left Prism Echo */}
        <rect x="606" y="76" width="96" height="416" rx="1.5" fill={`url(#${uid}-d-rect)`} />
        <rect x="606" y="76" width="96" height="416" rx="1.5" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.75" opacity="0.46" />
        <rect x="558" y="132" width="96" height="96" rx="1" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.9" opacity="0.58" />
        <rect x="580" y="154" width="10" height="10" fill="#ff8533" fillOpacity="0.45" />

        {/* Left Margin Cropped Triangle & Restrained Sapphire Inverted Counterpoint */}
        <path d="M54 58 182 286H-74Z" stroke={`url(#${uid}-d-stroke)`} strokeWidth="0.95" opacity="0.5" />
        <path d="M54 134 128 264H-20Z" fill={`url(#${uid}-d-tri-l)`} opacity="0.65" />

        <path d="M158 726 266 534H50Z" fill={`url(#${uid}-d-blue)`} />
        <path d="M158 726 266 534H50Z" stroke="#3b82f6" strokeOpacity="0.34" strokeWidth="1" />
        <path d="M158 666 208 576H108Z" stroke="#60a5fa" strokeOpacity="0.26" strokeWidth="0.8" />
        <rect x="44" y="534" width="128" height="4" rx="1" fill={`url(#${uid}-d-blue)`} />
      </svg>

      {/* Lightweight GPU Counter-Parallax & Restrained Ambient Drift (Desktop High-Tier Only) */}
      <div className="prism-ambient-float absolute inset-0 size-full">
        <svg
          viewBox="0 0 1440 780"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          focusable="false"
          style={{ '--k': '9px' } as CSSProperties}
          className="px-layer absolute inset-0 size-full"
        >
          <path d="M1068 18 1442 686H694Z" stroke="#ff944d" strokeOpacity="0.2" strokeWidth="0.85" />
          <path d="M1068 318 1214 578H922Z" stroke="#ffaa54" strokeOpacity="0.24" strokeWidth="0.8" />
          <line x1="654" y1="68" x2="1068" y2="44" stroke="#ff8533" strokeOpacity="0.2" strokeWidth="0.75" />
        </svg>
      </div>
      <div className="prism-ambient-float-reverse absolute inset-0 size-full">
        <svg
          viewBox="0 0 1440 780"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          focusable="false"
          style={{ '--k': '-6px' } as CSSProperties}
          className="px-layer absolute inset-0 size-full"
        >
          <path d="M158 742 280 524H36Z" stroke="#60a5fa" strokeOpacity="0.2" strokeWidth="0.8" />
          <rect x="546" y="120" width="120" height="120" rx="1" stroke="#ff8533" strokeOpacity="0.16" strokeWidth="0.75" />
        </svg>
      </div>
    </div>
  )
}

function TabletGeometry({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 1024 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 hidden size-full select-none md:block lg:hidden rtl:-scale-x-100"
    >
      <defs>
        <linearGradient id={`${uid}-t-back`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#e96320" stopOpacity="0.085" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.025" />
        </linearGradient>
        <linearGradient id={`${uid}-t-tri-l`} x1="0.2" y1="0" x2="0.88" y2="1">
          <stop offset="0" stopColor="#e96320" stopOpacity="0.22" />
          <stop offset="0.7" stopColor="#ff7628" stopOpacity="0.075" />
          <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-t-tri-r`} x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#ffb35c" stopOpacity="0.24" />
          <stop offset="0.65" stopColor="#ff7628" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-t-rect`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8533" stopOpacity="0.1" />
          <stop offset="1" stopColor="#e96320" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-t-stroke`} x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff944d" stopOpacity="0.52" />
          <stop offset="0.65" stopColor="#e96320" stopOpacity="0.22" />
          <stop offset="1" stopColor="#e96320" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${uid}-t-blue`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.18" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-t-aperture`}>
          <rect width="1024" height="720" fill="#fff" />
          <path d="M776 322 884 514H668Z" fill="#000" />
        </mask>
      </defs>

      <path d="M776 -30 1152 688H400Z" fill={`url(#${uid}-t-back)`} />
      <g mask={`url(#${uid}-t-aperture)`}>
        <path d="M776 36 776 626H444Z" fill={`url(#${uid}-t-tri-l)`} />
        <path d="M776 36 1108 626H776Z" fill={`url(#${uid}-t-tri-r)`} />
      </g>
      <path d="M776 36 1108 626H444Z" stroke={`url(#${uid}-t-stroke)`} strokeWidth="1.15" />
      <line x1="776" y1="36" x2="776" y2="626" stroke={`url(#${uid}-t-stroke)`} strokeWidth="0.95" opacity="0.76" />
      <path d="M776 322 884 514H668Z" stroke={`url(#${uid}-t-stroke)`} strokeWidth="1" opacity="0.82" />

      <rect x="424" y="84" width="84" height="304" rx="1.5" fill={`url(#${uid}-t-rect)`} />
      <rect x="34" y="88" width="72" height="72" rx="1" stroke={`url(#${uid}-t-stroke)`} strokeWidth="0.85" opacity="0.54" />

      <path d="M118 672 204 518H32Z" fill={`url(#${uid}-t-blue)`} />
      <path d="M118 672 204 518H32Z" stroke="#3b82f6" strokeOpacity="0.28" strokeWidth="0.9" />
    </svg>
  )
}

function MobileGeometry({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 420 780"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 block size-full select-none md:hidden rtl:-scale-x-100"
    >
      <defs>
        <linearGradient id={`${uid}-m-tri-l`} x1="0.2" y1="0" x2="0.88" y2="1">
          <stop offset="0" stopColor="#e96320" stopOpacity="0.19" />
          <stop offset="0.7" stopColor="#ff7628" stopOpacity="0.065" />
          <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-m-tri-r`} x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#ffb35c" stopOpacity="0.21" />
          <stop offset="0.7" stopColor="#ff7628" stopOpacity="0.07" />
          <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-m-stroke`} x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff944d" stopOpacity="0.46" />
          <stop offset="0.7" stopColor="#e96320" stopOpacity="0.2" />
          <stop offset="1" stopColor="#e96320" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-m-blue`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-m-aperture`}>
          <rect width="420" height="780" fill="#fff" />
          <path d="M298 208 364 326H232Z" fill="#000" />
        </mask>
      </defs>

      <line x1="0" y1="392" x2="420" y2="392" stroke={`url(#${uid}-m-stroke)`} strokeWidth="0.65" opacity="0.34" />
      <g mask={`url(#${uid}-m-aperture)`}>
        <path d="M298 34 298 392H96Z" fill={`url(#${uid}-m-tri-l)`} />
        <path d="M298 34 500 392H298Z" fill={`url(#${uid}-m-tri-r)`} />
      </g>
      <path d="M298 34 500 392H96Z" stroke={`url(#${uid}-m-stroke)`} strokeWidth="1.05" />
      <line x1="298" y1="34" x2="298" y2="392" stroke={`url(#${uid}-m-stroke)`} strokeWidth="0.8" opacity="0.65" />
      <path d="M298 208 364 326H232Z" stroke={`url(#${uid}-m-stroke)`} strokeWidth="0.9" opacity="0.76" />

      <rect x="24" y="80" width="54" height="54" rx="1" stroke={`url(#${uid}-m-stroke)`} strokeWidth="0.85" opacity="0.5" />
      <path d="M78 726 144 608H12Z" fill={`url(#${uid}-m-blue)`} />
      <path d="M78 726 144 608H12Z" stroke="#3b82f6" strokeOpacity="0.25" strokeWidth="0.85" />
    </svg>
  )
}

export const HeroBackdrop = memo(function HeroBackdrop() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
      <div className={cn(styles.heroAtmosphere, 'absolute inset-0')} />
      <DesktopGeometry uid={uid} />
      <TabletGeometry uid={uid} />
      <MobileGeometry uid={uid} />
    </div>
  )
})
