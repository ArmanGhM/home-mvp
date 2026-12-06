import { startTransition, useEffect, useState } from 'react'
import type { HeroItem } from '../data/heroItems'
import { HeroVisual } from './HeroVisual'

/**
 * The cast is the heaviest part of the hero (four SVG figures, the prism, trails), but the LCP is the
 * headline. So the headline paints first and the cast mounts one frame later as a time-sliced transition.
 * The placeholder mirrors the visual's box exactly (stage ratio + caption + controls), so nothing moves.
 */
export function HeroVisualSlot({ items }: { items: HeroItem[] }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => startTransition(() => setReady(true)))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [])

  if (ready) return <HeroVisual items={items} />
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[36rem] lg:max-w-none">
      <div className="aspect-[1/0.86]" />
      <div className="mt-5 min-h-[11.5rem] min-[360px]:min-h-[9.5rem] sm:min-h-[8.5rem]" />
      <div className="mt-2 h-24 sm:h-11" />
    </div>
  )
}
