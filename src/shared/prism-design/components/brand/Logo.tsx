import { LocaleLink } from '../../../components/LocaleLink'
import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'
import { PrismMark } from './PrismMark'

interface LogoProps {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  const { t } = useI18n()
  return (
    <LocaleLink
      to="/"
      onClick={onClick}
      aria-label={`PRISM4, ${t.nav.home}`}
      className={cn('group inline-flex min-h-11 items-center gap-2.5 rounded-xl py-1 pe-1.5 transition-transform duration-150 active:scale-[0.97] motion-reduce:transform-none sm:gap-3', className)}
    >
      <span className="border-accent/25 dark:border-accent/35 group-hover:border-accent/65 relative grid size-9 place-items-center overflow-hidden rounded-xl border bg-[linear-gradient(145deg,rgb(255_118_40/0.12),rgb(255_255_255/0.85))] shadow-[inset_0_1px_0_rgb(255_255_255/0.22)] transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_20px_-10px_rgb(255_118_40/0.45)] motion-reduce:transform-none motion-reduce:transition-none min-[375px]:size-[2.35rem] dark:bg-[linear-gradient(145deg,rgb(255_118_40/0.18),rgb(22_22_30/0.92))]">
        <PrismMark
          size={22}
          className="relative z-10 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.06] group-hover:rotate-[3deg] motion-reduce:transition-none motion-reduce:transform-none"
        />
      </span>
      <span dir="ltr" className="text-fg inline-flex items-baseline text-[1.18rem] font-bold tracking-[-0.035em] transition-colors duration-200 min-[375px]:text-[1.25rem] sm:text-[1.375rem]">
        <span>PRISM</span>
        <span className="text-gradient ms-[0.015em] font-extrabold">4</span>
      </span>
    </LocaleLink>
  )
}
