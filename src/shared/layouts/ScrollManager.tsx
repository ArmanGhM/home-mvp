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
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => {
          const target = document.getElementById(decodeURIComponent(hash.slice(1)))
          if (target) target.scrollIntoView()
          else window.scrollTo({ top: 0, behavior: 'instant' })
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
