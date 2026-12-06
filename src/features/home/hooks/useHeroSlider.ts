import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery'

interface HeroSliderOptions {
  count: number
  /** Time each slide stays active, in ms. */
  interval?: number
  autoplay?: boolean
  /** Right-to-left layouts: ArrowLeft goes forward, ArrowRight goes back. */
  rtl?: boolean
}

function isKeyboardFocus(target: EventTarget): boolean {
  if (!(target instanceof Element)) return false
  try {
    return target.matches(':focus-visible')
  } catch {
    return true
  }
}

/**
 * Slider state machine.
 *
 * Autoplay is a single timeout re-armed by an effect and cleared on cleanup. It
 * pauses (keeping the remaining time, so the CSS progress bar stays in sync)
 * while the pointer is over the slider, while keyboard focus is inside it, when
 * the tab is hidden, when the user pauses it, and never runs under reduced motion.
 */
export function useHeroSlider({ count, interval = 6500, autoplay = true, rtl = false }: HeroSliderOptions) {
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(!autoplay)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [pageHidden, setPageHidden] = useState(() => typeof document !== 'undefined' && document.hidden)

  const canAutoplay = count > 1 && !reducedMotion
  const isPlaying = canAutoplay && !userPaused
  const running = isPlaying && !hovered && !focused && !pageHidden

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])
  const toggle = useCallback(() => setUserPaused((paused) => !paused), [])

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const remaining = useRef(interval)
  const startedAt = useRef(0)

  // A new slide always gets the full interval. (Declared before the timer effect so it runs first.)
  useEffect(() => {
    remaining.current = interval
  }, [index, interval])

  useEffect(() => {
    if (!running) return
    startedAt.current = Date.now()
    const id = window.setTimeout(next, Math.max(remaining.current, 0))
    return () => {
      window.clearTimeout(id)
      remaining.current -= Date.now() - startedAt.current
    }
  }, [running, index, next])

  const handlers = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse') setHovered(true)
    },
    onPointerLeave: () => setHovered(false),
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (isKeyboardFocus(event.target)) setFocused(true)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      switch (event.key) {
        case 'ArrowRight':
          if (rtl) prev()
          else next()
          break
        case 'ArrowLeft':
          if (rtl) next()
          else prev()
          break
        case 'Home':
          goTo(0)
          break
        case 'End':
          goTo(count - 1)
          break
        default:
          return
      }
      event.preventDefault()
    },
  }

  return { index, count, interval, next, prev, goTo, toggle, isPlaying, running, canAutoplay, handlers }
}

export type HeroSliderState = ReturnType<typeof useHeroSlider>
