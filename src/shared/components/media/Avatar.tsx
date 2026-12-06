import { cn } from '@/shared/utils/cn'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/** Small circular initials avatar (e.g. article authors). Decorative: the name is always rendered next to it. */
export function Avatar({ name, size = 28, className }: { name: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={cn('inline-grid shrink-0 place-items-center rounded-full bg-accent-soft font-semibold text-accent-text', className)}
    >
      {initials(name)}
    </span>
  )
}
