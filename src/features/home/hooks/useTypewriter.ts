import { useEffect, useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery'

export interface UseTypewriterOptions {
  phrases: readonly string[]
  typeSpeedMs?: number
  deleteSpeedMs?: number
  pauseAfterTypeMs?: number
  pauseBeforeNextMs?: number
}

/**
 * Splits a string into grapheme clusters (via Intl.Segmenter when available)
 * and merges trailing Persian ZWNJ (\u200C) onto the preceding cluster so neither
 * RTL Persian nor LTR English ever wastes a frame on an invisible joiner.
 */
function splitGraphemes(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locales?: string | string[],
      options?: { granularity?: 'grapheme' | 'word' | 'sentence' },
    ) => { segment: (input: string) => Iterable<{ segment: string }> }
  }

  const raw = IntlWithSegmenter.Segmenter
    ? Array.from(new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment)
    : Array.from(text)

  const merged: string[] = []
  for (const unit of raw) {
    if (unit === '\u200C' && merged.length > 0) {
      merged[merged.length - 1] += unit
    } else {
      merged.push(unit)
    }
  }
  return merged
}

/**
 * Lightweight, leak-free typewriter state machine:
 * - Types character-by-character -> pauses -> deletes character-by-character -> cycles.
 * - Pauses cleanly when `document.hidden` is true.
 * - Falls back to static `phrases[0]` when `prefers-reduced-motion` is enabled.
 */
export function useTypewriter({
  phrases,
  typeSpeedMs = 64,
  deleteSpeedMs = 34,
  pauseAfterTypeMs = 1900,
  pauseBeforeNextMs = 320,
}: UseTypewriterOptions) {
  const reducedMotion = usePrefersReducedMotion()
  const clustersList = useMemo(() => phrases.map(splitGraphemes), [phrases])
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting' | 'gap'>('typing')

  useEffect(() => {
    if (reducedMotion || clustersList.length === 0) return

    const currentClusters = clustersList[phraseIndex % clustersList.length] ?? []
    let timerId: number | undefined

    const schedule = () => {
      if (timerId !== undefined) window.clearTimeout(timerId)
      if (document.hidden) return

      if (phase === 'typing') {
        if (charCount < currentClusters.length) {
          const nextChar = currentClusters[charCount] ?? ''
          const jitter = nextChar === ' ' ? -16 : nextChar === '.' ? 90 : 0
          timerId = window.setTimeout(() => setCharCount((c) => c + 1), Math.max(24, typeSpeedMs + jitter))
        } else {
          setPhase('pausing')
        }
      } else if (phase === 'pausing') {
        timerId = window.setTimeout(() => setPhase('deleting'), pauseAfterTypeMs)
      } else if (phase === 'deleting') {
        if (charCount > 0) {
          timerId = window.setTimeout(() => setCharCount((c) => c - 1), deleteSpeedMs)
        } else {
          setPhase('gap')
        }
      } else {
        timerId = window.setTimeout(() => {
          setPhraseIndex((idx) => (idx + 1) % clustersList.length)
          setPhase('typing')
        }, pauseBeforeNextMs)
      }
    }

    schedule()

    const onVisibility = () => {
      if (document.hidden) {
        if (timerId !== undefined) window.clearTimeout(timerId)
      } else {
        schedule()
      }
    }

    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [charCount, clustersList, deleteSpeedMs, pauseAfterTypeMs, pauseBeforeNextMs, phase, phraseIndex, reducedMotion, typeSpeedMs])

  const safeIndex = phraseIndex % Math.max(1, phrases.length)
  const activeFullPhrase = phrases[safeIndex] ?? phrases[0] ?? ''
  const activeClusters = clustersList[safeIndex] ?? []
  const displayText = reducedMotion ? (phrases[0] ?? '') : activeClusters.slice(0, charCount).join('')

  return {
    displayText,
    activeFullPhrase: reducedMotion ? (phrases[0] ?? '') : activeFullPhrase,
    isStatic: reducedMotion,
    isTypingOrDeleting: !reducedMotion && (phase === 'typing' || phase === 'deleting'),
  }
}
