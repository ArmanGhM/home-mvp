import { startTransition, useEffect, useRef, useState, type ReactNode } from 'react'
import { enqueueDeferred, isDeferFlushed } from '@/shared/utils/deferQueue'

interface DeferredProps {
  /** A section's own `id`, kept on the placeholder so `#hash` links still land. Omit for list items. */
  id?: string
  /** Placeholder sizing as Tailwind classes (usually responsive `min-h-[..]`), so the page doesn't jump when the content mounts. */
  className: string
  children: ReactNode
}

/** Renders `children` shortly after first paint (queued), or immediately when it nears the viewport. */
export function Deferred({ id, className, children }: DeferredProps) {
  const [ready, setReady] = useState(false)
  const holder = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ready) return
    // Time-sliced mount: React renders the section in ~5ms chunks and yields between them, so
    // input and animation stay responsive. A hash link flushes urgently (target must exist now).
    const mount = () => (isDeferFlushed() ? setReady(true) : startTransition(() => setReady(true)))
    const stopQueue = enqueueDeferred(mount)
    let observer: IntersectionObserver | undefined
    const node = holder.current
    if (node && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && mount(), { rootMargin: '800px 0px' })
      observer.observe(node)
    }
    return () => {
      stopQueue()
      observer?.disconnect()
    }
  }, [ready])

  if (ready) return <>{children}</>
  return <div ref={holder} id={id} aria-hidden="true" className={className} />
}
