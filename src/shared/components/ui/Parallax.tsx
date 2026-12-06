import { useEffect, useRef, type ReactNode } from 'react'
import { registerParallax } from '@/shared/animations/scrollReveal'

interface ParallaxProps {
  /** Travel in px each way. */
  distance?: number
  /** `section`: scrub against the nearest <section> (e.g. the hero) instead of the element itself. */
  scope?: 'self' | 'section'
  className?: string
  children: ReactNode
}

/** Scroll-scrubbed parallax wrapper (GSAP ScrollTrigger, desktop + motion-OK only; static otherwise). */
export function Parallax({ distance = 40, scope = 'self', className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const trigger = scope === 'section' ? (el.closest('section') ?? el) : el
    return registerParallax(el, { distance, trigger, start: scope === 'section' ? 'top top' : 'top bottom' })
  }, [distance, scope])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
