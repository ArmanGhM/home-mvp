import { memo } from 'react'
import { GlassPrism } from '@/shared/components/brand/GlassPrism'

export type SectionBackdropVariant = 'about' | 'team' | 'projects' | 'insights' | 'contact' | 'footer'

/**
 * Distinct, GPU-friendly atmospheric background compositions for each Home section.
 * Combines solar orange, warm amber, copper, and restrained indigo/violet refraction
 * using CSS gradients and lightweight inline SVGs (no heavy blur filters or canvas engines).
 */
export const SectionBackdrop = memo(function SectionBackdrop({ variant }: { variant: SectionBackdropVariant }) {
  switch (variant) {
    case 'about':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Dual-tone zenith mist: solar copper + quiet indigo counterbalance */}
          <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_62%_55%_at_46%_0%,rgb(255_128_0/0.12),transparent)] opacity-65 dark:opacity-100" />
          <div className="absolute -bottom-24 end-[10%] size-[32rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 dark:opacity-85 max-md:hidden" />
          {/* Diagonal refractive prism light rays */}
          <svg viewBox="0 0 1200 700" preserveAspectRatio="none" fill="none" className="absolute inset-0 hidden size-full opacity-50 md:block">
            <defs>
              <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7200" stopOpacity="0" />
                <stop offset="0.45" stopColor="#ffb000" stopOpacity="0.3" />
                <stop offset="0.75" stopColor="#7a8bff" stopOpacity="0.18" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="-80" y1="540" x2="720" y2="-60" stroke="url(#ab-beam)" strokeWidth="1" />
            <line x1="180" y1="740" x2="980" y2="40" stroke="url(#ab-beam)" strokeWidth="0.75" />
          </svg>
          <GlassPrism className="absolute -bottom-24 -start-40 w-[34rem] opacity-25 max-lg:hidden" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      )

    case 'team':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Chiaroscuro studio spotlights: warm solar key-light + cool indigo rim-fill */}
          <div className="absolute -top-36 start-[6%] size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.13),transparent)] opacity-70 dark:opacity-100" />
          <div className="absolute -bottom-36 end-[4%] size-[36rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 dark:opacity-95 max-md:hidden" />
          <div className="absolute top-1/2 end-[22%] size-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.1),transparent)] opacity-60 dark:opacity-90 max-md:hidden" />
          {/* Architectural studio concentric rings */}
          <svg viewBox="0 0 1200 720" fill="none" className="absolute inset-0 hidden size-full opacity-40 md:block">
            <circle cx="960" cy="230" r="240" className="stroke-line-strong" strokeDasharray="4 8" />
            <circle cx="960" cy="230" r="365" className="stroke-line" />
            <circle cx="210" cy="560" r="195" className="stroke-accent/20" />
            <circle cx="210" cy="560" r="275" className="stroke-indigo-400/15" strokeDasharray="2 10" />
          </svg>
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-40" />
        </div>
      )

    case 'projects':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Blueprint dot-matrix gallery + dual-tone copper & cobalt conic sweep */}
          <div className="bg-dots absolute inset-0 opacity-75 max-md:hidden" />
          <div
            className="absolute inset-0 opacity-75 dark:opacity-100"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 55% 45% at 48% 55%, rgb(255 90 0 / 0.13), transparent), conic-gradient(from 205deg at 78% 18%, rgb(255 176 0 / 0.12), rgb(255 90 0 / 0.05) 22%, rgb(107 124 255 / 0.08) 42%, transparent 60%)',
            }}
          />
          <div className="bg-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.06] max-md:hidden" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      )

    case 'insights':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Editorial monograph margin lighting + subtle column guide rails */}
          <div className="absolute end-0 top-[14%] h-[34rem] w-[42rem] max-w-full bg-[radial-gradient(closest-side,rgb(255_140_0/0.11),transparent)] opacity-65 dark:opacity-95" />
          <div className="absolute -bottom-24 start-[8%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 dark:opacity-85 max-md:hidden" />
          <div className="mx-auto hidden h-full max-w-page border-x border-line/45 lg:block" />
        </div>
      )

    case 'contact':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="bg-grid absolute inset-0 opacity-65 max-md:hidden" />
          <div className="absolute -top-24 start-[8%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.16),transparent)] opacity-75 max-md:hidden" />
          <div className="absolute top-[18%] end-[12%] size-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 dark:opacity-90 max-md:hidden" />
          <div className="absolute -bottom-44 start-1/2 h-[38rem] w-[62rem] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] rtl:translate-x-1/2 max-md:w-[28rem]" />
          <GlassPrism className="absolute -top-12 -end-20 w-[34rem] opacity-55 max-md:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-canvas-alt/80" />
        </div>
      )

    case 'footer':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Luminous horizon refraction + dual warm/cool ambient balance */}
          <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_62%_100%_at_50%_0%,var(--glow),transparent)] opacity-45" />
          <div className="absolute -bottom-32 end-[12%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_154_0/0.12),transparent)] max-md:hidden" />
          <div className="absolute -bottom-24 start-[14%] size-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-50 dark:opacity-80 max-md:hidden" />
          <span className="prism-seam absolute inset-x-0 top-0 h-px opacity-75" />
          <GlassPrism className="absolute -bottom-24 start-[6%] w-[26rem] rotate-180 opacity-20 max-lg:hidden" />
          <div className="bg-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.06] max-md:hidden" />
        </div>
      )
  }
})
