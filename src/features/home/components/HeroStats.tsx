import { formatNumber } from '@/i18n'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'

/** Architectural proof strip under the Hero CTAs with subtle spectral rule and tabular numerals. */
export function HeroStats({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  return (
    <div className={cn('relative max-w-lg pt-6', className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgb(255_90_0/0.65),rgb(255_176_0/0.3)_45%,var(--line)_75%,transparent)] rtl:bg-[linear-gradient(270deg,rgb(255_90_0/0.65),rgb(255_176_0/0.3)_45%,var(--line)_75%,transparent)]"
      />
      <dl className="grid grid-cols-3 gap-x-4 sm:gap-x-6">
        {siteConfig.stats.map((stat, i) => (
          <div key={stat.id} className={cn('flex flex-col-reverse gap-1.5', i > 0 && 'border-s border-line ps-4 sm:ps-6')}>
            <dt className="text-xs font-medium text-fg-subtle sm:text-sm">{t.hero.stats[stat.id]}</dt>
            <dd dir="ltr" className="text-start text-3xl font-semibold tracking-tight tabular-nums text-fg sm:text-4xl">
              {formatNumber(stat.value, locale)}
              <span className="text-accent-text">{stat.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
