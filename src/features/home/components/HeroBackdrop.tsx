import { memo } from 'react'
import { Parallax } from '@/shared/components/ui/Parallax'

/**
 * Layered, cheap hero atmosphere: charcoal base (the page), an amber glow, an
 * architectural grid, two outlined prisms and a touch of grain. Gradients and
 * SVG only: no blur filters, no canvas. The main orange glow lives in
 * <HeroVisual/> because it follows the active slide's accent.
 * Memoised: it never changes, so slide changes don't re-render it.
 */
export const HeroBackdrop = memo(function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="px-layer absolute -bottom-72 -start-72 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.28),transparent)] opacity-50 [--k:-6px] dark:opacity-100 max-md:hidden" />

      <Parallax distance={50} scope="section" className="absolute inset-0 overflow-hidden [contain:layout_paint]">
        <div className="bg-grid absolute inset-0 max-md:hidden" />
        <svg viewBox="0 0 400 360" fill="none" className="animate-float absolute -end-24 top-16 hidden w-[36rem] will-change-transform md:block">
          <path d="M200 8 392 352H8Z" className="stroke-accent/30" />
          <path d="M200 92 330 322H70Z" className="stroke-accent/15" />
        </svg>
        <svg viewBox="0 0 120 108" fill="none" className="animate-float absolute bottom-28 start-[46%] hidden w-24 will-change-transform [animation-delay:-5s] lg:block">
          <path d="M60 4 116 104H4Z" className="stroke-accent/40" />
          <path d="M60 4v100" className="stroke-accent/20" />
        </svg>
      </Parallax>

      <div className="bg-grain absolute inset-0 opacity-[0.05] dark:opacity-[0.08] max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-canvas" />
    </div>
  )
})
