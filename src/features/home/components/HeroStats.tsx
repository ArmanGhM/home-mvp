import { m, useReducedMotion } from 'framer-motion';
import { PRISM_EASE } from '@/shared/animations/presets';
import { AnimatedCounter } from '@/shared/components/ui/AnimatedCounter';
import { siteConfig } from '@/shared/data/site';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';

export function HeroStats({ className }: { className?: string }) {
  const { t, locale } = useI18n();
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn('relative max-w-xl', className)}>
      <div className="prism-frame rounded-2xl p-px">
        <dl className="glass-panel divide-line relative grid grid-cols-3 divide-x overflow-hidden rounded-[calc(1rem-1px)] rtl:divide-x-reverse">
          {}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_105_0/0.75),rgb(255_176_0/0.65),rgb(107_124_255/0.45),transparent)]"
          />

          {siteConfig.stats.map((stat, i) => (
            <m.div
              key={stat.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 + i * 0.09, ease: PRISM_EASE }}
              className="flex min-h-[5.5rem] flex-col-reverse items-center justify-center gap-2 px-1.5 py-4 text-center sm:min-h-[6.5rem] sm:px-5 sm:py-5"
            >
              <dt className="text-fg-muted text-center text-[0.7rem] leading-snug font-medium min-[390px]:text-xs sm:text-[0.8125rem]">
                {t.hero.stats[stat.id]}
              </dt>
              <dd className="stat-value text-fg w-full text-2xl font-semibold tracking-tight min-[390px]:text-3xl sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  locale={locale}
                  suffixClassName="text-accent-text"
                />
              </dd>
            </m.div>
          ))}
        </dl>
      </div>
    </div>
  );
}
