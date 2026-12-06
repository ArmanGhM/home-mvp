import { formatNumber } from '@/i18n'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'

export function HeroStats({ className }: { className?: string }) {
  const { t, locale } = useI18n()
  return (
    <dl className={cn('grid max-w-lg grid-cols-3 gap-x-4 border-t border-line pt-6 sm:gap-x-6', className)}>
      {siteConfig.stats.map((stat, i) => (
        <div key={stat.id} className={cn('flex flex-col-reverse gap-1', i > 0 && 'border-s border-line ps-4 sm:ps-6')}>
          <dt className="text-sm text-fg-subtle">{t.hero.stats[stat.id]}</dt>
          <dd dir="ltr" className="text-start text-3xl font-semibold tabular-nums text-fg sm:text-4xl">
            {formatNumber(stat.value, locale)}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  )
}
