import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'

const chipBase = 'relative z-10 inline-grid h-8.5 min-w-8 sm:min-w-8.5 lg:h-7.5 place-items-center rounded-lg px-2 text-[0.75rem] tracking-[0.04em] transition-colors duration-200'

const chipActive = 'font-bold text-accent-fg'

const chipIdle = 'font-semibold text-fg-muted group-hover:text-fg'

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, dir, toggleLocale, t } = useI18n()
  const isEn = locale === 'en'
  const offsetPct = isEn ? (dir === 'rtl' ? -100 : 100) : 0

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.a11y.switchLanguage}
      title={t.a11y.switchLanguage}
      className={cn(
        'group inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-xl lg:h-10',
        'border-line-strong/80 bg-surface/85 dark:bg-surface-raised/80 border p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]',
        'transition-[border-color,background-color,transform] duration-200 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none',
        'hover:border-accent/45 hover:bg-surface dark:hover:bg-surface-raised',
        className,
      )}
    >
      <span className="relative grid grid-cols-2 items-center">
        <span
          aria-hidden="true"
          style={{ transform: `translate3d(${offsetPct}%, 0, 0)` }}
          className="pointer-events-none absolute inset-y-0 inset-inline-start-0 w-1/2 rounded-lg bg-[linear-gradient(135deg,var(--accent),var(--accent-bright))] shadow-[0_2px_8px_-2px_rgb(255_90_0/0.45)] transition-transform duration-250 ease-[var(--ease-out-expo)] will-change-transform motion-reduce:transition-none"
        />
        <span lang="fa" aria-hidden="true" className={cn(chipBase, !isEn ? chipActive : chipIdle)}>
          FA
        </span>
        <span lang="en" aria-hidden="true" className={cn(chipBase, isEn ? chipActive : chipIdle)}>
          EN
        </span>
      </span>
    </button>
  )
}
