import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import type { RevealKind } from '../../animations/presets'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'

interface RevealProps {
  kind?: RevealKind
  delay?: number
  className?: string
  children: ReactNode
}

type RevealListener = () => void

let sharedObserver: IntersectionObserver | null = null
const revealListeners = new WeakMap<Element, RevealListener>()

const noopSubscribe = () => () => {}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return null
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const notify = revealListeners.get(entry.target)
          if (notify) {
            revealListeners.delete(entry.target)
            sharedObserver?.unobserve(entry.target)
            notify()
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -32px 0px' },
    )
  }
  return sharedObserver
}

export function Reveal({ kind = 'fadeUp', delay = 0, className, children }: RevealProps) {
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
  const reducedMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (reducedMotion || revealed) return
    const node = ref.current
    const observer = getSharedObserver()
    if (!node || !observer) {
      const id = window.requestAnimationFrame(() => setRevealed(true))
      return () => window.cancelAnimationFrame(id)
    }
    if (node.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      const id = window.requestAnimationFrame(() => setRevealed(true))
      return () => window.cancelAnimationFrame(id)
    }
    revealListeners.set(node, () => setRevealed(true))
    observer.observe(node)
    return () => {
      revealListeners.delete(node)
      observer.unobserve(node)
    }
  }, [reducedMotion, revealed])

  if (isHydrated && reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={ref}
      data-reveal={kind}
      data-revealed={revealed ? 'true' : 'false'}
      style={delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
      className={cn('prism-reveal', className)}
    >
      {children}
    </div>
  )
}
