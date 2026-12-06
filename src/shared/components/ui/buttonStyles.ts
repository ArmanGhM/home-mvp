import { cn } from '@/shared/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-fg shadow-cta hover:bg-accent-hover hover:shadow-glow',
  secondary: 'border border-line-strong bg-surface/60 text-fg backdrop-blur hover:border-accent hover:text-accent-text',
  ghost: 'text-fg-muted hover:bg-fg/5 hover:text-fg',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-11 gap-1.5 px-4 text-sm md:h-9',
  md: 'h-11 gap-2 px-5 text-[0.9375rem]',
  lg: 'h-[3.25rem] gap-2.5 px-7 text-base',
}

/** Class names for anything that should look like a button (e.g. a custom link). */
export function buttonStyles(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', fullWidth = false, className?: string) {
  return cn(
    'group/btn inline-flex shrink-0 items-center justify-center rounded-control font-semibold whitespace-nowrap select-none',
    'transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className,
  )
}
