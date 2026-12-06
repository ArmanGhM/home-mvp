import { m } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { PRISM_SNAPPY_SPRING } from '@/shared/animations/presets'
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/components/icons'
import { IconButton } from '@/shared/components/ui/IconButton'
import { fmt, formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'
import { useCarousel } from './useCarousel'

interface CarouselProps<T> {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T, index: number) => ReactNode
  label: string
  /** Number of visible columns on desktop (lg+). Defaults to 3. */
  columns?: 2 | 3
  className?: string
}

const SLIDE_WIDTHS: Record<2 | 3, string> = {
  2: 'w-[86%] sm:w-[72%] md:w-[calc((100%-1.5rem)/2)]',
  3: 'w-[84%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]',
}

/**
 * Reusable, accessible multi-item Carousel:
 * - Native CSS scroll-snap for mobile swipe + desktop pointer drag
 * - Motion layoutId spring indicator gliding across active pagination markers
 * - Previous / Next buttons, 44px touch pagination targets, and tabular slide counter
 * - Full RTL / LTR awareness and prefers-reduced-motion support
 */
export function Carousel<T>({ items, getKey, renderItem, label, columns = 3, className }: CarouselProps<T>) {
  const uid = useId()
  const { t, dir, locale } = useI18n()
  const rtl = dir === 'rtl'
  const count = items.length
  const { trackRef, setItemRef, activeIndex, isDragging, prev, next, scrollToIndex, trackProps, onKeyDown } = useCarousel({ count, rtl })

  if (count === 0) return null

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn('relative', className)}
    >
      {/* Scroll-snap viewport (-mt-2 + pt-2 preserves card hover lift without vertical edge clipping) */}
      <div
        ref={trackRef}
        {...trackProps}
        className={cn(
          'no-scrollbar -mt-2 flex gap-5 overflow-x-auto pt-2 pb-3 lg:gap-6',
          isDragging ? 'cursor-grabbing select-none' : 'snap-x snap-mandatory cursor-grab',
        )}
      >
        {items.map((item, index) => (
          <div
            key={getKey(item)}
            ref={setItemRef(index)}
            aria-roledescription="slide"
            aria-label={fmt(t.carousel.status, { current: formatNumber(index + 1, locale), total: formatNumber(count, locale) })}
            className={cn('shrink-0 snap-start', SLIDE_WIDTHS[columns])}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>

      {/* Controls bar: Status + Gliding Pagination + Prev/Next */}
      {count > 1 ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium tabular-nums text-fg-subtle">
              {fmt(t.carousel.status, {
                current: formatNumber(activeIndex + 1, locale, 2),
                total: formatNumber(count, locale, 2),
              })}
            </span>

            <div className="flex items-center">
              {items.map((item, i) => {
                const active = i === activeIndex
                return (
                  <button
                    key={getKey(item)}
                    type="button"
                    onClick={() => scrollToIndex(i)}
                    aria-label={fmt(t.carousel.goTo, { n: formatNumber(i + 1, locale) })}
                    aria-current={active ? 'true' : undefined}
                    className="group/dot flex h-11 min-w-7 items-center justify-center px-1"
                  >
                    <span
                      className={cn(
                        'relative block h-1.5 rounded-full bg-fg/20 transition-[width,background-color] duration-300',
                        active ? 'w-8' : 'w-2 group-hover/dot:bg-fg/40',
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId={`${uid}-active-dot`}
                          aria-hidden="true"
                          transition={PRISM_SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)] shadow-[0_2px_10px_-2px_rgb(255_95_0/0.6)]"
                        />
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <IconButton label={t.carousel.previous} variant="outline" onClick={prev}>
              <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
            </IconButton>
            <IconButton label={t.carousel.next} variant="outline" onClick={next}>
              <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
            </IconButton>
          </div>
        </div>
      ) : null}
    </section>
  )
}
