import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { flushDeferred } from '@/shared/utils/deferQueue'

/**
 * Scrolls to the hash target (if any) or to the top on navigation; React Router doesn't do this itself.
 * A hash link first mounts every deferred section so the target's position is final before we scroll.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      flushDeferred()
      let inner = 0
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => {
          const targetId = decodeURIComponent(hash.slice(1))
          const target = document.getElementById(targetId)
          if (target) {
            target.scrollIntoView({
              behavior: reducedMotion ? 'auto' : 'smooth',
              block: 'start',
            })
            if (targetId === 'main-content') {
              target.focus({ preventScroll: true })
            }
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' })
          }
        })
      })
      return () => {
        cancelAnimationFrame(outer)
        cancelAnimationFrame(inner)
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
