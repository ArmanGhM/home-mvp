import { Link } from 'react-router'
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
    <Link to="/" onClick={onClick} aria-label={`PRISM4, ${t.nav.home}`} className={cn('group inline-flex min-h-11 items-center gap-2 rounded-xl py-1 sm:gap-2.5', className)}>
      <span className="border-line-strong/80 bg-surface-raised/85 group-hover:border-accent/55 relative grid size-8.5 place-items-center overflow-hidden rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_18px_-8px_rgb(255_90_0/0.4)] min-[375px]:size-9">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_176_0/0.14)_0%,transparent_54%,rgb(107_124_255/0.14)_100%)]" />
        <PrismMark size={22} className="relative z-10" />
      </span>
      <span dir="ltr" className="text-fg text-[1.15rem] font-semibold tracking-[-0.03em] min-[375px]:text-[1.22rem] sm:text-[1.35rem]">
        PRISM<span className="text-gradient">4</span>
      </span>
    </Link>
  )
}
