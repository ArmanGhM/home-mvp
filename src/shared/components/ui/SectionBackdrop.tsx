import { memo } from 'react'
import { GlassPrism } from '@/shared/components/brand/GlassPrism'

export type SectionBackdropVariant = 'about' | 'team' | 'projects' | 'insights' | 'contact' | 'footer'

/**
 * Art-directed atmospheric background compositions tailored to each section's role.
 * Built purely with GPU-friendly CSS radial/conic gradients and lightweight inline SVGs
 * (zero heavy canvas engines, zero blur filters, simplified automatically on mobile).
 */
export const SectionBackdrop = memo(function SectionBackdrop({ variant }: { variant: SectionBackdropVariant }) {
  switch (variant) {
    case 'about':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Minimal zenith amber mist */}
          <div className="absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_62%_55%_at_50%_0%,rgb(255_140_0/0.11),transparent)] dark:opacity-100 opacity-60" />
          {/* Delicate diagonal refractive prism beams (desktop/tablet) */}
          <svg viewBox="0 0 1200 700" preserveAspectRatio="none" fill="none" className="absolute inset-0 hidden size-full opacity-45 md:block">
            <defs>
              <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7200" stopOpacity="0" />
                <stop offset="0.5" stopColor="#ffb000" stopOpacity="0.28" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="-80" y1="540" x2="720" y2="-60" stroke="url(#ab-beam)" strokeWidth="1" />
            <line x1="160" y1="740" x2="980" y2="40" stroke="url(#ab-beam)" strokeWidth="0.75" />
          </svg>
          <GlassPrism className="absolute -bottom-24 -start-40 w-[34rem] opacity-25 max-lg:hidden" />
        </div>
      )

    case 'team':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Dual studio spotlights behind the 4-member staggered grid */}
          <div className="absolute -top-32 start-[8%] size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.12),transparent)] opacity-70 dark:opacity-100" />
          <div className="absolute -bottom-36 end-[6%] size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.14),transparent)] opacity-60 dark:opacity-90 max-md:hidden" />
          {/* Architectural concentric studio arcs */}
          <svg viewBox="0 0 1200 720" fill="none" className="absolute inset-0 hidden size-full opacity-35 md:block">
            <circle cx="960" cy="240" r="240" className="stroke-line-strong" strokeDasharray="4 8" />
            <circle cx="960" cy="240" r="360" className="stroke-line" />
            <circle cx="220" cy="560" r="190" className="stroke-accent/20" />
          </svg>
        </div>
      )

    case 'projects':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Architectural dot-matrix blueprint & conic refraction sweep */}
          <div className="bg-dots absolute inset-0 opacity-75 max-md:hidden" />
          <div
            className="absolute inset-0 opacity-70 dark:opacity-100"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 55% 45% at 50% 55%, rgb(255 90 0 / 0.13), transparent), conic-gradient(from 205deg at 78% 18%, rgb(255 176 0 / 0.12), rgb(255 90 0 / 0.05) 26%, transparent 54%)',
            }}
          />
          <div className="bg-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.06] max-md:hidden" />
        </div>
      )

    case 'insights':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Editorial warm reading margin glow + subtle vertical column guides */}
          <div className="absolute end-0 top-[15%] h-[34rem] w-[42rem] max-w-full bg-[radial-gradient(closest-side,rgb(255_140_0/0.11),transparent)] opacity-65 dark:opacity-95" />
          <div className="absolute -bottom-24 start-[10%] size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.09),transparent)] max-md:hidden" />
          <div className="mx-auto hidden h-full max-w-page border-x border-line/40 lg:block" />
        </div>
      )

    case 'contact':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          <div className="bg-grid absolute inset-0 opacity-65 max-md:hidden" />
          <div className="absolute -top-24 start-[8%] size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.16),transparent)] opacity-75 max-md:hidden" />
          <div className="absolute -bottom-44 start-1/2 h-[38rem] w-[62rem] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] rtl:translate-x-1/2 max-md:w-[28rem]" />
          <GlassPrism className="absolute -top-12 -end-20 w-[34rem] opacity-55 max-md:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-canvas-alt/80" />
        </div>
      )

    case 'footer':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
          {/* Luminous horizon refraction + inverted architectural prism silhouette */}
          <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_62%_100%_at_50%_0%,var(--glow),transparent)] opacity-45" />
          <div className="absolute -bottom-32 end-[12%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_154_0/0.12),transparent)] max-md:hidden" />
          <span className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.55),transparent)]" />
          <GlassPrism className="absolute -bottom-24 start-[6%] w-[26rem] rotate-180 opacity-20 max-lg:hidden" />
          <div className="bg-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.06] max-md:hidden" />
        </div>
      )
  }
})
