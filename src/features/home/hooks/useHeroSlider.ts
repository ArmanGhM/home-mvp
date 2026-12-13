import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'

interface HeroSliderOptions {
  count: number
  interval?: number
  autoplay?: boolean
  rtl?: boolean
}

function subscribeDocumentVisibility(onStoreChange: () => void) {
  if (typeof document === 'undefined') return () => {}
  document.addEventListener('visibilitychange', onStoreChange)
  return () => document.removeEventListener('visibilitychange', onStoreChange)
}

function getDocumentHidden(): boolean {
  return typeof document !== 'undefined' && document.hidden
}

export function normalizeSlideIndex(index: number, count: number): number {
  return count > 0 && Number.isInteger(index) ? ((index % count) + count) % count : 0
}

function isKeyboardFocus(target: EventTarget): boolean {
  if (!(target instanceof Element)) return false
  try {
    return target.matches(':focus-visible')
  } catch {
    return true
  }
}

export function useHeroSlider({
  count: rawCount,
  interval: rawInterval = 6500,
  autoplay = true,
  rtl = false,
}: HeroSliderOptions) {
  const count = Number.isFinite(rawCount) ? Math.max(0, Math.trunc(rawCount)) : 0
  const interval = Number.isFinite(rawInterval) ? Math.max(1, rawInterval) : 6500
  const reducedMotion = usePrefersReducedMotion()
  const [{ rawIndex, direction }, setSlideState] = useState<{
    rawIndex: number
    direction: 1 | -1
  }>({
    rawIndex: 0,
    direction: 1,
  })
  const index = normalizeSlideIndex(rawIndex, count)
  const [userPaused, setUserPaused] = useState(!autoplay)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const pageHidden = useSyncExternalStore(
    subscribeDocumentVisibility,
    getDocumentHidden,
    () => false,
  )

  const canAutoplay = count > 1 && !reducedMotion
  const isPlaying = canAutoplay && !userPaused
  const running = isPlaying && !hovered && !focused && !pageHidden

  const next = useCallback(
    () =>
      setSlideState(({ rawIndex: previous }) => ({
        rawIndex: normalizeSlideIndex(normalizeSlideIndex(previous, count) + 1, count),
        direction: 1,
      })),
    [count],
  )
  const prev = useCallback(
    () =>
      setSlideState(({ rawIndex: previous }) => ({
        rawIndex: normalizeSlideIndex(normalizeSlideIndex(previous, count) - 1, count),
        direction: -1,
      })),
    [count],
  )
  const goTo = useCallback(
    (i: number) =>
      setSlideState(({ rawIndex: previous, direction: currentDir }) => {
        const current = normalizeSlideIndex(previous, count)
        const target = normalizeSlideIndex(i, count)
        if (target === current || count <= 1) return { rawIndex: target, direction: currentDir }
        const forwardDist = (target - current + count) % count
        const backwardDist = (current - target + count) % count
        return { rawIndex: target, direction: forwardDist <= backwardDist ? 1 : -1 }
      }),
    [count],
  )
  const toggle = useCallback(() => setUserPaused((paused) => !paused), [])

  // Cleanup records elapsed time; a new slide/count/interval starts a new countdown.
  const timer = useRef({ key: '', remaining: interval })
  useEffect(() => {
    const key = `${index}:${count}:${interval}`
    if (timer.current.key !== key) timer.current = { key, remaining: interval }
    if (!running) return
    const startedAt = Date.now()
    const id = window.setTimeout(next, Math.max(timer.current.remaining, 0))
    return () => {
      window.clearTimeout(id)
      timer.current.remaining = Math.max(0, timer.current.remaining - (Date.now() - startedAt))
    }
  }, [running, index, count, interval, next])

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
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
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

  return {
    index,
    direction,
    count,
    interval,
    next,
    prev,
    goTo,
    toggle,
    isPlaying,
    running,
    canAutoplay,
    handlers,
  }
}

export type HeroSliderState = ReturnType<typeof useHeroSlider>
