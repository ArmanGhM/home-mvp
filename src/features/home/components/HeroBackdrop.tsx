import { memo } from 'react'
import { Parallax } from '@/shared/components/ui/Parallax'

/**
 * Layered, cheap hero atmosphere: ambient orange/amber radial lighting,
 * architectural grid, floating geometric prisms, and subtle film grain.
 * Gradients and SVG only — zero CSS blur filters or canvas engines.
 */
export const HeroBackdrop = memo(function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft ambient amber & orange radial illumination + subtle conic prism ray */}
      <div
        className="absolute inset-0 opacity-65 dark:opacity-95 max-md:hidden"
        style={{
          backgroundImage:
            'conic-gradient(from 215deg at 76% 24%, rgb(255 176 0 / 0.14), rgb(255 90 0 / 0.06) 24%, transparent 50%)',
        }}
      />
      <div className="px-layer absolute -top-56 start-[18%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.16),transparent)] opacity-60 [--k:5px] dark:opacity-90 max-md:hidden" />
      <div className="px-layer absolute -bottom-72 -start-72 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.28),transparent)] opacity-50 [--k:-6px] dark:opacity-100 max-md:hidden" />

      <Parallax distance={50} scope="section" className="absolute inset-0 overflow-hidden [contain:layout_paint]">
        <div className="bg-grid absolute inset-0 max-md:hidden" />
        <svg viewBox="0 0 400 360" fill="none" className="animate-float absolute -end-24 top-16 hidden w-[36rem] will-change-transform md:block">
          <path d="M200 8 392 352H8Z" className="stroke-accent/30" />
          <path d="M200 92 330 322H70Z" className="stroke-accent/15" />
          <line x1="200" y1="8" x2="200" y2="352" className="stroke-prism-300/15" />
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
