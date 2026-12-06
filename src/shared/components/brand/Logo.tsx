import { Link } from 'react-router-dom'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'
import { PrismMark } from './PrismMark'

interface LogoProps {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  const { t } = useI18n()
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`PRISM4, ${t.nav.home}`}
      className={cn('group inline-flex min-h-11 items-center gap-2.5 rounded-control', className)}
    >
      <PrismMark size={30} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span dir="ltr" className="text-xl font-semibold tracking-tight text-fg sm:text-[1.375rem]">
        PRISM<span className="text-accent-text">4</span>
      </span>
    </Link>
  )
}
