import { memo } from 'react'
import { Parallax } from '@/shared/components/ui/Parallax'

/**
 * Cinematic prism chamber atmosphere for the Hero:
 * - Dual-spectrum conic light sweep (solar orange/amber + faint indigo refraction)
 * - Depth-sorted radial ambient lighting on parallax layers
 * - Architectural grid, refractive prism geometry, and seamless horizon fade
 * Pure CSS gradients + lightweight SVG (zero canvas engines, zero blur filters).
 */
export const HeroBackdrop = memo(function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [contain:strict]">
      {/* Conic chromatic refraction sweep (desktop/tablet) */}
      <div
        className="absolute inset-0 opacity-65 dark:opacity-95 max-md:hidden"
        style={{
          backgroundImage:
            'conic-gradient(from 212deg at 74% 26%, rgb(255 176 0 / 0.16), rgb(255 90 0 / 0.08) 20%, rgb(107 124 255 / 0.06) 38%, transparent 56%)',
        }}
      />

      {/* Solar orange zenith + amber horizon + subtle cool indigo counter-glow */}
      <div className="px-layer absolute -top-56 start-[16%] size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.18),transparent)] opacity-60 [--k:5px] dark:opacity-95 max-md:hidden" />
      <div className="px-layer absolute -bottom-72 -start-64 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.26),transparent)] opacity-50 [--k:-6px] dark:opacity-100 max-md:hidden" />
      <div className="px-layer absolute -top-24 -end-32 size-[34rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 [--k:4px] dark:opacity-90 max-md:hidden" />

      <Parallax distance={50} scope="section" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 max-md:hidden" />
        <svg viewBox="0 0 420 380" fill="none" className="absolute -end-24 top-14 hidden w-[38rem] md:block">
          <path d="M210 10 404 364H16Z" className="stroke-accent/30" />
          <path d="M210 92 342 332H78Z" className="stroke-indigo-400/20" />
          <path d="M210 156 290 302H130Z" className="stroke-prism-300/15" />
          <line x1="210" y1="10" x2="210" y2="364" className="stroke-prism-300/18" />
        </svg>
        <svg viewBox="0 0 120 108" fill="none" className="absolute bottom-28 start-[45%] hidden w-24 lg:block">
          <path d="M60 4 116 104H4Z" className="stroke-accent/40" />
          <path d="M60 4v100" className="stroke-indigo-400/25" />
        </svg>
      </Parallax>

      <div className="bg-grain absolute inset-0 opacity-[0.045] dark:opacity-[0.08] max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-b from-transparent to-canvas" />
      <span className="prism-seam absolute inset-x-[12%] bottom-0 h-px opacity-55" />
    </div>
  )
})
