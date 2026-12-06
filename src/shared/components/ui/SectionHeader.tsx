import type { ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

export interface SectionHeaderProps {
  id?: string
  title: ReactNode
  description?: ReactNode
  /** Optional subtle editorial eyebrow line above the title. */
  eyebrow?: ReactNode
  /** Right-aligned slot, typically a "View all" link. */
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  /** English headings render in capitals (Persian has no case). */
  caps?: boolean
  className?: string
}

export function SectionHeader({
  id,
  title,
  description,
  eyebrow,
  action,
  as: Heading = 'h2',
  caps = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-3.5 inline-flex items-center gap-3 text-xs font-semibold text-accent-text sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
            <span>{eyebrow}</span>
          </p>
        ) : null}
        <Heading id={id} className={cn('text-title font-semibold text-fg', caps && 'caps-en')}>
          {title}
        </Heading>
        {description ? <p className="mt-4 max-w-xl text-lead text-fg-muted sm:mt-5">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
