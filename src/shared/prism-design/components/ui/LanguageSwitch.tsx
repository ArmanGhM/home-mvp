import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'

const chipBase =
  'inline-grid h-8.5 min-w-8 sm:min-w-8.5 lg:h-7.5 place-items-center rounded-lg px-2 text-[0.75rem] tracking-[0.04em] transition-[color,background-color,box-shadow,transform] duration-200'

const chipActive = 'bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] font-bold text-accent-fg shadow-[0_2px_10px_-2px_rgb(255_95_0/0.48),inset_0_1px_0_rgb(255_255_255/0.35)]'

const chipIdle = 'font-semibold text-fg-muted group-hover:text-fg'

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, toggleLocale, t } = useI18n()
  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.a11y.switchLanguage}
      title={t.a11y.switchLanguage}
      className={cn(
        'group inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-0.5 rounded-xl lg:h-10',
        'border-line-strong/80 bg-surface-raised/75 border p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]',
        'transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-95',
        'hover:border-accent/55 hover:bg-surface-raised hover:shadow-[0_6px_18px_-8px_rgb(255_114_0/0.32)]',
        className,
      )}
    >
      <span lang="fa" aria-hidden="true" className={cn(chipBase, locale === 'fa' ? chipActive : chipIdle)}>
        FA
      </span>
      <span lang="en" aria-hidden="true" className={cn(chipBase, locale === 'en' ? chipActive : chipIdle)}>
        EN
      </span>
    </button>
  )
}
