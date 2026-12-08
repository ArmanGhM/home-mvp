import { memo } from 'react'
import { Parallax } from '../../../shared/prism-design/components/ui/Parallax'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'

export const HeroBackdrop = memo(function HeroBackdrop({ tier = 'high' }: { tier?: PerformanceTier }) {
  if (tier === 'lite') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
        <div
          className="absolute inset-0 opacity-90 dark:opacity-100"
          style={{
            backgroundImage: 'radial-gradient(ellipse 92% 58% at 50% 6%, var(--section-glow-warm), transparent), radial-gradient(ellipse 74% 48% at 86% 36%, var(--section-glow-amber), transparent)',
          }}
        />
        <div className="to-canvas absolute inset-x-0 bottom-0 h-36 bg-linear-to-b from-transparent" />
        <span className="prism-seam absolute inset-x-[10%] bottom-0 h-px opacity-55" />
      </div>
    )
  }

  if (tier === 'balanced') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
        <div
          className="absolute inset-0 opacity-90 dark:opacity-100"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 84% 58% at 48% 10%, var(--section-glow-warm), transparent), conic-gradient(from 210deg at 76% 28%, rgb(255 176 0 / 0.16), rgb(255 90 0 / 0.09) 24%, var(--section-glow-cool) 46%, transparent 66%)',
          }}
        />
        <div className="absolute inset-x-0 top-[var(--header-height)] bottom-0 overflow-hidden">
          <svg viewBox="0 0 420 380" fill="none" className="absolute -end-24 top-8 w-[36rem] opacity-75">
            <path d="M210 10 404 364H16Z" className="stroke-accent/25" />
            <path d="M210 92 342 332H78Z" className="stroke-indigo-400/20" />
          </svg>
        </div>
        <div className="to-canvas absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent" />
        <span className="prism-seam absolute inset-x-[10%] bottom-0 h-px opacity-60" />
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
      {/* Static multi-layer gradient composition — completely unaffected by pointer movement */}
      <div
        className="absolute inset-0 opacity-85 dark:opacity-100"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 86% 44% at 24% 8%, rgb(255 90 0 / 0.13), transparent 65%), conic-gradient(from 210deg at 74% 30%, rgb(255 176 0 / 0.2), rgb(255 90 0 / 0.12) 20%, rgb(107 124 255 / 0.09) 38%, rgb(138 92 246 / 0.05) 50%, transparent 60%)',
        }}
      />

      <div className="absolute inset-x-0 top-[var(--header-height)] bottom-0 overflow-hidden">
        <div className="absolute start-[14%] -top-28 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.2),transparent)] opacity-65 dark:opacity-95" />
        <div className="absolute -start-64 -bottom-64 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.24),transparent)] opacity-60 dark:opacity-100" />
        <div className="absolute -end-32 -top-8 size-[34rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 dark:opacity-90" />

        <Parallax distance={40} scope="section" className="absolute inset-0">
          <div className="bg-grid absolute inset-0" />
          <svg viewBox="0 0 420 380" fill="none" className="absolute -end-24 top-8 w-[40rem]">
            <path d="M210 10 404 364H16Z" className="stroke-accent/30" />
            <path d="M210 92 342 332H78Z" className="stroke-indigo-400/22" />
            <path d="M210 156 290 302H130Z" className="stroke-prism-300/18" />
            <line x1="210" y1="10" x2="210" y2="364" className="stroke-prism-300/18" />
            <line x1="78" y1="332" x2="342" y2="180" className="stroke-indigo-400/12" />
          </svg>
          <svg viewBox="0 0 120 108" fill="none" className="absolute start-[45%] bottom-24 w-24">
            <path d="M60 4 116 104H4Z" className="stroke-accent/40" />
            <path d="M60 4v100" className="stroke-indigo-400/25" />
          </svg>
        </Parallax>
      </div>

      <div className="bg-grain absolute inset-0 opacity-[0.04] dark:opacity-[0.075]" />
      <div className="to-canvas absolute inset-x-0 bottom-0 h-44 bg-linear-to-b from-transparent" />
      <span className="prism-seam absolute inset-x-[10%] bottom-0 h-px opacity-60" />
    </div>
  )
})
