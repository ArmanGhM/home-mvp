import type { ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'
import { Container, type ContainerProps } from './Container'

export interface SectionProps {
  id?: string
  /** `id` of the heading that names this section (for landmark navigation). */
  labelledBy?: string
  tone?: 'base' | 'alt'
  size?: ContainerProps['size']
  className?: string
  innerClassName?: string
  children: ReactNode
}

/** Vertical rhythm + background tone for a page section. `alt` adds a tinted band with hairline edges. */
export function Section({ id, labelledBy, tone = 'base', size, className, innerClassName, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'relative py-section',
        tone === 'alt' && 'border-y border-line bg-canvas-alt',
        className,
      )}
    >
      <Container size={size} className={innerClassName}>
        {children}
      </Container>
    </section>
  )
}
