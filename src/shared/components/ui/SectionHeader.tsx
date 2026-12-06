import type { ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

export interface SectionHeaderProps {
  id?: string
  title: ReactNode
  description?: ReactNode
  /** Right-aligned slot, typically a "View all" link. */
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  /** English headings render in capitals (Persian has no case). */
  caps?: boolean
  className?: string
}

export function SectionHeader({ id, title, description, action, as: Heading = 'h2', caps = false, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        <Heading id={id} className={cn('text-title font-semibold text-fg', caps && 'caps-en')}>
          {title}
        </Heading>
        {description ? <p className="mt-4 text-lead text-fg-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
