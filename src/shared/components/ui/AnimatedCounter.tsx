import { m, useReducedMotion as useMotionReduced } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { formatNumber, type Locale } from '@/i18n'
import { PRISM_EASE, PRISM_SPRING } from '@/shared/animations/presets'
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery'
import { cn } from '@/shared/utils/cn'

interface AnimatedCounterProps {
  /** Target numeric value to count up to (strictly starts from 0). */
  value: number
  /** Optional prefix (e.g. "$", "~"). */
  prefix?: string
  /** Optional suffix (e.g. "+", "%"). */
  suffix?: string
  /** Active locale for numeral script & thousand separators. */
  locale: Locale
  /** Consistent animation duration across counters in ms. */
  durationMs?: number
  className?: string
  suffixClassName?: string
}

type CounterPhase = 'idle' | 'counting' | 'complete'

/** Smooth deceleration curve: energetic start, calm lock onto final figure. */
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

/**
 * Isolated Hero count-up experience powered by Motion for React + requestAnimationFrame:
 * - Starts strictly at 0 and counts smoothly upward once to exact target `value`.
 * - Mutates digit DOM text via rAF (zero per-frame React re-renders); only transitions local
 *   phase (`idle` -> `counting` -> `complete`) to orchestrate scale, gradient tint, accent beam,
 *   and subtle completion halo.
 * - Reserves exact final bounding box via an invisible grid sizer + `tabular-nums` (zero CLS).
 * - Animates once during the initial page experience (never restarts on scroll or locale toggle).
 * - Immediately shows final values when `prefers-reduced-motion` is enabled.
 */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  locale,
  durationMs = 1350,
  className,
  suffixClassName,
}: AnimatedCounterProps) {
  const mediaReduced = usePrefersReducedMotion()
  const motionReduced = useMotionReduced()
  const reducedMotion = Boolean(mediaReduced || motionReduced)

  const rootRef = useRef<HTMLSpanElement>(null)
  const numberRef = useRef<HTMLSpanElement>(null)
  const hasAnimatedRef = useRef(false)
  const isCompletedRef = useRef(false)
  const localeRef = useRef(locale)

  const target = Math.max(0, Math.round(value))
  const [phase, setPhase] = useState<CounterPhase>(reducedMotion || target <= 0 ? 'complete' : 'idle')

  useEffect(() => {
    localeRef.current = locale
  }, [locale])

  const formattedFinal = formatNumber(target, locale)
  const initialDisplay = reducedMotion || target <= 0 ? formattedFinal : formatNumber(0, locale)

  useEffect(() => {
    const numberEl = numberRef.current
    const rootEl = rootRef.current
    if (!numberEl || !rootEl) return

    if (reducedMotion || target <= 0) {
      hasAnimatedRef.current = true
      isCompletedRef.current = true
      numberEl.textContent = formatNumber(target, localeRef.current)
      return
    }

    // Preserve final figure on locale switches without restarting the count-up
    if (isCompletedRef.current) {
      numberEl.textContent = formatNumber(target, locale)
      return
    }

    if (hasAnimatedRef.current) return

    let rafId = 0

    const runAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true
      setPhase('counting')

      const startTime = performance.now()
      let lastRendered = -1

      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / durationMs)
        const eased = easeOutQuart(progress)
        const current = Math.min(target, Math.max(0, Math.round(target * eased)))

        if (current !== lastRendered) {
          lastRendered = current
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(current, localeRef.current)
          }
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick)
        } else {
          isCompletedRef.current = true
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(target, localeRef.current)
          }
          setPhase('complete')
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    let observer: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect()
            runAnimation()
          }
        },
        { threshold: 0.15 },
      )
      observer.observe(rootEl)
    } else {
      runAnimation()
    }

    return () => {
      observer?.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [durationMs, locale, reducedMotion, target])

  const effectivePhase: CounterPhase = reducedMotion || target <= 0 ? 'complete' : phase
  const isComplete = effectivePhase === 'complete'
  const isCounting = effectivePhase === 'counting'

  return (
    <span
      ref={rootRef}
      data-complete={isComplete ? 'true' : 'false'}
      data-phase={effectivePhase}
      className={cn('group/stat relative inline-grid place-items-center', className)}
    >
      {/* Screen readers always receive the exact final figure immediately */}
      <span className="sr-only">
        {prefix}
        {formattedFinal}
        {suffix}
      </span>

      {/* Subtle optical completion pulse once the counter settles on its exact final value */}
      {!reducedMotion ? (
        <m.span
          aria-hidden="true"
          initial={false}
          animate={
            isComplete
              ? { opacity: [0, 0.55, 0], scale: [0.82, 1.24] }
              : { opacity: 0, scale: 0.82 }
          }
          transition={{ duration: 0.65, ease: PRISM_EASE }}
          className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-full bg-[radial-gradient(closest-side,rgb(255_114_0/0.35),transparent)]"
        />
      ) : null}

      {/* Invisible sizer locks exact final bounding box so digits stay dead-centered with zero CLS */}
      <span
        aria-hidden="true"
        dir="ltr"
        className="stat-value invisible pointer-events-none select-none col-start-1 row-start-1"
      >
        {prefix ? <span>{prefix}</span> : null}
        <span>{formattedFinal}</span>
        {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
      </span>

      {/* Motion-coordinated live numeric presentation */}
      <m.span
        aria-hidden="true"
        dir="ltr"
        initial={false}
        animate={
          reducedMotion
            ? { scale: 1, opacity: 1 }
            : isCounting
              ? { scale: 1.07, y: -1, opacity: 1 }
              : isComplete
                ? { scale: 1, y: 0, opacity: 1 }
                : { scale: 0.94, y: 2, opacity: 0.8 }
        }
        transition={PRISM_SPRING}
        className="stat-value relative col-start-1 row-start-1 will-change-transform"
      >
        {prefix ? <span>{prefix}</span> : null}
        <span
          ref={numberRef}
          className={cn(
            'transition-colors duration-300',
            isCounting && 'text-accent-text',
          )}
        >
          {initialDisplay}
        </span>
        {suffix ? (
          <m.span
            initial={false}
            animate={
              reducedMotion
                ? { opacity: 1, scale: 1 }
                : isComplete
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0.55, scale: 0.85 }
            }
            transition={{ duration: 0.3, ease: PRISM_EASE }}
            className={suffixClassName}
          >
            {suffix}
          </m.span>
        ) : null}
      </m.span>

      {/* Synchronized progress beam under digits: sweeps once on counting, settles on completion */}
      <m.span
        aria-hidden="true"
        initial={false}
        animate={
          reducedMotion
            ? { scaleX: 1, opacity: 0.35 }
            : isCounting
              ? { scaleX: 1, opacity: 0.9 }
              : isComplete
                ? { scaleX: 1, opacity: 0.28 }
                : { scaleX: 0, opacity: 0 }
        }
        transition={{
          scaleX: { duration: durationMs / 1000, ease: PRISM_EASE },
          opacity: { duration: 0.45, ease: PRISM_EASE },
        }}
        className="pointer-events-none absolute -bottom-1.5 inset-x-1 h-[2px] origin-center rounded-full bg-[linear-gradient(90deg,transparent,#ff5a00_25%,#ffb000_75%,transparent)] will-change-transform"
      />
    </span>
  )
}
