import { memo } from 'react'
import { GlassPrism } from '../brand/GlassPrism'

export type SectionBackdropVariant = 'about' | 'team' | 'projects' | 'insights' | 'contact' | 'footer'

export const SectionBackdrop = memo(function SectionBackdrop({ variant }: { variant: SectionBackdropVariant }) {
  switch (variant) {
    case 'about':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_75%_60%_at_30%_0%,var(--section-glow-warm),transparent)] opacity-85 dark:opacity-100" />
          <div className="absolute end-0 bottom-0 h-[28rem] w-[min(36rem,100vw)] bg-[radial-gradient(ellipse_75%_65%_at_85%_90%,var(--section-glow-cool),transparent)] opacity-75 dark:opacity-95" />
          <svg viewBox="0 0 1200 700" preserveAspectRatio="none" fill="none" strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 hidden size-full opacity-50 md:block">
            <defs>
              <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7200" stopOpacity="0" />
                <stop offset="0.45" stopColor="#ffb000" stopOpacity="0.32" />
                <stop offset="0.78" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-80 540 C260 390, 480 180, 760 -40" stroke="url(#ab-beam)" strokeWidth="1" />
            <path d="M180 720 C440 520, 700 320, 1040 40" stroke="url(#ab-beam)" strokeWidth="0.75" />
            <path d="M850 560 Q980 290 1110 560 Q980 584 850 560 Z" stroke="url(#ab-beam)" strokeOpacity="0.4" strokeWidth="1" />
          </svg>
          <GlassPrism className="absolute -start-40 -bottom-24 w-[34rem] opacity-20 max-lg:hidden" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-50" />
        </div>
      )

    case 'team':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="absolute start-0 -top-24 h-[26rem] w-[min(36rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-warm),transparent)] opacity-80 dark:opacity-95" />
          <div className="absolute end-0 -bottom-24 h-[26rem] w-[min(32rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-cool),transparent)] opacity-65 dark:opacity-90" />
          <svg
            viewBox="0 0 1200 680"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute inset-x-0 top-0 hidden h-[24rem] w-full opacity-40 md:block lg:h-[28rem]"
          >
            <defs>
              <linearGradient id="tm-prism-axis" x1="0" y1="0" x2="1" y2="0.6">
                <stop offset="0" stopColor="#ff7628" stopOpacity="0" />
                <stop offset="0.35" stopColor="#ff7628" stopOpacity="0.4" />
                <stop offset="0.68" stopColor="#f59a48" stopOpacity="0.26" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <path d="M180 520 Q410 110 640 520 Q410 554 180 520 Z" stroke="url(#tm-prism-axis)" strokeWidth="0.95" />
            <path d="M475 130 Q760 565 1045 130 Q760 98 475 130 Z" stroke="url(#tm-prism-axis)" strokeOpacity="0.52" strokeWidth="0.85" />
            <path d="M60 220 Q600 185 1140 220" stroke="url(#tm-prism-axis)" strokeOpacity="0.32" strokeDasharray="4 9" />
          </svg>
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      )

    case 'projects':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="bg-dots absolute inset-0 opacity-75 max-md:opacity-45" />
          <div
            className="absolute inset-0 opacity-85 dark:opacity-100"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 68% 54% at 24% 25%, var(--section-glow-warm), transparent), conic-gradient(from 205deg at 80% 18%, rgb(255 176 0 / 0.16), rgb(255 90 0 / 0.08) 22%, rgb(107 124 255 / 0.11) 44%, transparent 64%)',
            }}
          />
          <svg viewBox="0 0 1200 720" preserveAspectRatio="none" fill="none" className="absolute inset-0 hidden size-full opacity-35 lg:block">
            <path d="M0 140H1200M0 580H1200" className="stroke-line" strokeDasharray="4 10" />
            <path d="M980 40 1160 360H800Z" className="stroke-accent/20" />
          </svg>
          <div className="bg-grain absolute inset-0 opacity-[0.03] max-md:hidden dark:opacity-[0.06]" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-50" />
        </div>
      )

    case 'insights':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="absolute end-0 top-[6%] h-[34rem] w-[min(44rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-amber),transparent)] opacity-80 dark:opacity-100" />
          <div className="absolute start-[4%] -bottom-24 h-[30rem] w-[min(34rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-cool),transparent)] opacity-75 dark:opacity-95" />
          <div className="max-w-page border-line/55 mx-auto hidden h-full border-x lg:block" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      )

    case 'contact':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="bg-grid absolute inset-0 opacity-65 max-md:hidden" />
          <div className="absolute start-[4%] -top-20 h-[28rem] w-[min(32rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-amber),transparent)] opacity-85" />
          <div className="absolute end-[8%] top-[18%] h-[28rem] w-[min(30rem,100vw)] bg-[radial-gradient(closest-side,var(--section-glow-cool),transparent)] opacity-70 dark:opacity-95" />
          <div className="absolute start-1/2 -bottom-44 h-[38rem] w-[min(62rem,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] rtl:translate-x-1/2" />
          <GlassPrism className="absolute -end-20 -top-12 w-[34rem] opacity-55 max-md:hidden" />
          <div className="to-canvas-alt/80 absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent" />
        </div>
      )

    case 'footer':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <span className="prism-seam absolute inset-x-0 top-0 h-px opacity-90" />

          {/* Desktop & Tablet PRISM4 Geometric Architecture */}
          <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 hidden size-full md:block">
            <defs>
              <linearGradient id="ft-tri-orange" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#ff5a00" stopOpacity="0.28" />
                <stop offset="0.52" stopColor="#ff8a1f" stopOpacity="0.14" />
                <stop offset="1" stopColor="#ffb000" stopOpacity="0.03" />
              </linearGradient>
              <linearGradient id="ft-tri-amber" x1="0.85" y1="0" x2="0.1" y2="1">
                <stop offset="0" stopColor="#ffb000" stopOpacity="0.24" />
                <stop offset="0.58" stopColor="#ff6a16" stopOpacity="0.11" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="ft-rect-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7a1a" stopOpacity="0.16" />
                <stop offset="1" stopColor="#ffb000" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="ft-stroke-warm" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff6a16" stopOpacity="0.58" />
                <stop offset="0.55" stopColor="#ffb000" stopOpacity="0.38" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0.12" />
              </linearGradient>
            </defs>

            {/* Bottom-start large cropped filled + outlined interlocking PRISM4 triangles */}
            <polygon points="-120,540 285,95 495,540" fill="url(#ft-tri-orange)" stroke="url(#ft-stroke-warm)" strokeWidth="1.25" />
            <g>
              <polygon points="-25,540 265,205 425,540" stroke="#ffb000" strokeOpacity="0.34" strokeWidth="1" />
              <line x1="285" y1="95" x2="195" y2="540" stroke="#ff7a1a" strokeOpacity="0.24" strokeWidth="0.9" />
            </g>

            {/* Top-end inverted partially cropped prism wedge */}
            <polygon points="1030,-40 1510,-40 1285,390" fill="url(#ft-tri-amber)" stroke="url(#ft-stroke-warm)" strokeWidth="1.2" />
            <g>
              <polygon points="940,485 1170,185 1410,485" stroke="#ff6a16" strokeOpacity="0.36" strokeWidth="1.15" />
              <polygon points="1035,445 1170,265 1305,445" stroke="#ffb000" strokeOpacity="0.22" strokeWidth="0.9" />
            </g>

            {/* Refined angled architectural rectangles & diagonal beams */}
            <g>
              <rect x="545" y="32" width="128" height="128" rx="6" transform="rotate(28 609 96)" fill="url(#ft-rect-glass)" stroke="url(#ft-stroke-warm)" strokeWidth="0.95" />
              <rect x="772" y="310" width="88" height="88" rx="4" transform="rotate(-24 816 354)" stroke="#ffb000" strokeOpacity="0.26" strokeWidth="0.95" />
              <polygon points="640,425 715,295 790,425" stroke="url(#ft-stroke-warm)" strokeOpacity="0.45" strokeWidth="1" />
            </g>
            <line x1="360" y1="540" x2="960" y2="-20" stroke="url(#ft-stroke-warm)" strokeOpacity="0.26" strokeWidth="1" />
            <line x1="590" y1="540" x2="1190" y2="-20" stroke="#ffb000" strokeOpacity="0.18" strokeWidth="0.85" />
          </svg>

          {/* Mobile PRISM4 Geometric Composition (< 768px) */}
          <svg viewBox="0 0 430 560" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 size-full md:hidden">
            <defs>
              <linearGradient id="ft-mob-orange" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#ff5a00" stopOpacity="0.28" />
                <stop offset="1" stopColor="#ffb000" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="ft-mob-amber" x1="0.8" y1="0" x2="0.1" y2="1">
                <stop offset="0" stopColor="#ffb000" stopOpacity="0.24" />
                <stop offset="1" stopColor="#ff6a16" stopOpacity="0.03" />
              </linearGradient>
              <linearGradient id="ft-mob-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff6a16" stopOpacity="0.54" />
                <stop offset="1" stopColor="#ffb000" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            <polygon points="235,-24 468,-24 382,225" fill="url(#ft-mob-amber)" stroke="url(#ft-mob-stroke)" strokeWidth="1.15" />
            <polygon points="-48,585 138,340 272,585" fill="url(#ft-mob-orange)" stroke="url(#ft-mob-stroke)" strokeWidth="1.15" />
            <polygon points="275,550 385,392 465,550" stroke="#ffb000" strokeOpacity="0.32" strokeWidth="1" />
            <rect x="298" y="264" width="54" height="54" rx="4" transform="rotate(32 325 291)" stroke="#ff7a1a" strokeOpacity="0.28" strokeWidth="0.95" />
            <line x1="-20" y1="410" x2="450" y2="120" stroke="url(#ft-mob-stroke)" strokeOpacity="0.24" strokeWidth="0.9" />
          </svg>
        </div>
      )
  }
})
