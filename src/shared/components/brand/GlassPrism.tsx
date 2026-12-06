import { useId } from 'react'
import { cn } from '@/shared/utils/cn'

interface GlassPrismProps {
  className?: string
  /** Draws the outline in once on mount (CSS stroke-dashoffset, one-time). */
  draw?: boolean
}

/**
 * The PRISM4 triangle as translucent glass: gradient edge, two tinted facets,
 * an inner cut and a faint sheen. Pure SVG gradients, no filters or blur.
 */
export function GlassPrism({ className, draw = false }: GlassPrismProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 600 520"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={cn('overflow-visible', className)}
    >
      <defs>
        <linearGradient id={`${uid}-edge`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5a00" />
          <stop offset="0.55" stopColor="#ff7200" />
          <stop offset="1" stopColor="#ffb000" />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ff5a00" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ffb000" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffb000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M300 24 580 500H300Z" fill={`url(#${uid}-r)`} />
      <path d="M300 24 20 500H300Z" fill={`url(#${uid}-l)`} />
      <path d="M300 24 190 222 360 222Z" fill={`url(#${uid}-sheen)`} />
      <path d="M300 130 470 440H130Z" stroke="#ffb066" strokeOpacity="0.16" />
      <path d="M300 24V500" stroke="#ffb066" strokeOpacity="0.1" />
      <path
        d="M300 24 580 500H20Z"
        stroke={`url(#${uid}-edge)`}
        strokeWidth="1.6"
        strokeLinejoin="round"
        className={draw ? 'draw' : undefined}
        style={draw ? ({ '--len': 1700, '--d': '500ms' } as React.CSSProperties) : undefined}
      />
    </svg>
  )
}
