import { useEffect, useRef, type ReactNode } from 'react'
import { registerReveal } from '@/shared/animations/scrollReveal'
import type { RevealKind } from '@/shared/animations/presets'

interface RevealProps {
  kind?: RevealKind
  /** Stagger in ms. */
  delay?: number
  className?: string
  children: ReactNode
}

/**
 * Scroll reveal powered by GSAP ScrollTrigger (loaded lazily after first interaction).
 * Content is visible by default: the element is only hidden once GSAP is ready and the
 * element is still below the fold, so nothing depends on a script loading.
 */
export function Reveal({ kind = 'fadeUp', delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    return el ? registerReveal(el, { kind, delay }) : undefined
  }, [kind, delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
