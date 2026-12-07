import { m, useReducedMotion as useMotionReduced } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { formatNumber, type Locale } from '@/i18n';
import { PRISM_EASE, PRISM_SPRING } from '@/shared/animations/presets';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';
import { cn } from '@/shared/utils/cn';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  locale: Locale;
  durationMs?: number;
  className?: string;
  suffixClassName?: string;
}

type CounterPhase = 'idle' | 'counting' | 'complete';

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  locale,
  durationMs = 1350,
  className,
  suffixClassName,
}: AnimatedCounterProps) {
  const mediaReduced = usePrefersReducedMotion();
  const motionReduced = useMotionReduced();
  const reducedMotion = Boolean(mediaReduced || motionReduced);

  const rootRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const isCompletedRef = useRef(false);
  const localeRef = useRef(locale);

  const target = Math.max(0, Math.round(value));
  const [phase, setPhase] = useState<CounterPhase>(
    reducedMotion || target <= 0 ? 'complete' : 'idle',
  );

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  const formattedFinal = formatNumber(target, locale);
  const initialDisplay =
    reducedMotion || target <= 0 ? formattedFinal : formatNumber(0, locale);

  useEffect(() => {
    const numberEl = numberRef.current;
    const rootEl = rootRef.current;
    if (!numberEl || !rootEl) return;

    if (reducedMotion || target <= 0) {
      hasAnimatedRef.current = true;
      isCompletedRef.current = true;
      numberEl.textContent = formatNumber(target, localeRef.current);
      return;
    }

    if (isCompletedRef.current) {
      numberEl.textContent = formatNumber(target, locale);
      return;
    }

    if (hasAnimatedRef.current) return;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setPhase('counting');

      const startTime = performance.now();
      let lastRendered = -1;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeOutQuart(progress);
        const current = Math.min(target, Math.max(0, Math.round(target * eased)));

        if (current !== lastRendered) {
          lastRendered = current;
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(current, localeRef.current);
          }
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isCompletedRef.current = true;
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(target, localeRef.current);
          }
          setPhase('complete');
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            runAnimation();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(rootEl);
    } else {
      runAnimation();
    }

    return () => {
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [durationMs, locale, reducedMotion, target]);

  const effectivePhase: CounterPhase = reducedMotion || target <= 0 ? 'complete' : phase;
  const isComplete = effectivePhase === 'complete';
  const isCounting = effectivePhase === 'counting';

  return (
    <span
      ref={rootRef}
      data-complete={isComplete ? 'true' : 'false'}
      data-phase={effectivePhase}
      className={cn('group/stat relative inline-grid place-items-center', className)}
    >
      {}
      <span className="sr-only">
        {prefix}
        {formattedFinal}
        {suffix}
      </span>

      {}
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

      {}
      <span
        aria-hidden="true"
        dir="ltr"
        className="stat-value pointer-events-none invisible col-start-1 row-start-1 select-none"
      >
        {prefix ? <span>{prefix}</span> : null}
        <span>{formattedFinal}</span>
        {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
      </span>

      {}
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

      {}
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
        className="pointer-events-none absolute inset-x-1 -bottom-1.5 h-[2px] origin-center rounded-full bg-[linear-gradient(90deg,transparent,#ff5a00_25%,#ffb000_75%,transparent)] will-change-transform"
      />
    </span>
  );
}
