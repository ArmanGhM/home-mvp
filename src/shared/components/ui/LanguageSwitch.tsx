import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'

const chip = 'inline-grid h-8 min-w-9 place-items-center rounded-full px-2 text-[0.8125rem] font-semibold'

/**
 * FA / EN switch. On small screens only the language you can switch *to* is shown,
 * which keeps the header compact; from `sm` up both codes show with the active one lit.
 */
export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, toggleLocale, t } = useI18n()
  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={cn(
        'inline-flex h-11 shrink-0 items-center gap-0.5 rounded-full border border-line-strong bg-surface/60 px-1.5 backdrop-blur transition hover:border-accent',
        className,
      )}
    >
      <span lang="fa" className={cn(chip, locale === 'fa' ? 'bg-accent text-accent-fg max-sm:hidden' : 'text-fg-muted')}>
        FA
      </span>
      <span lang="en" className={cn(chip, locale === 'en' ? 'bg-accent text-accent-fg max-sm:hidden' : 'text-fg-muted')}>
        EN
      </span>
      {/* The accessible name is the visible "FA EN" plus this sentence (WCAG 2.5.3 label-in-name). */}
      <span className="sr-only">{t.a11y.switchLanguage}</span>
    </button>
  )
}
