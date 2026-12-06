import { type CSSProperties } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '@/shared/components/icons'
import { GlassPrism } from '@/shared/components/brand/GlassPrism'
import { MemberPhoto } from '@/shared/components/media/MemberPhoto'
import { Badge } from '@/shared/components/ui/Badge'
import { IconButton } from '@/shared/components/ui/IconButton'
import { fmt, formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import { useSwipe } from '@/shared/hooks/useSwipe'
import { cn } from '@/shared/utils/cn'
import type { HeroItem } from '../data/heroItems'
import { useHeroSlider } from '../hooks/useHeroSlider'

/** Per-member base scale and baseline lift: a slightly irregular line-up reads as people, not as a grid. */
const BASE_SCALE = [0.95, 1, 0.97, 0.91]
const LIFT = ['1%', '-1%', '0%', '2%']

/** Faint light trails crossing the composition. Static strokes, drawn once. */
function Trails() {
  return (
    <svg viewBox="0 0 600 520" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" className="pointer-events-none absolute inset-0 size-full opacity-60">
      <defs>
        <linearGradient id="hv-trail" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="0">
          <stop offset="0" stopColor="#ffb000" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffb000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M-20 400C150 320 360 270 640 120" stroke="url(#hv-trail)" strokeWidth="1" />
      <path d="M-20 460C190 400 430 350 640 240" stroke="url(#hv-trail)" strokeWidth="0.8" />
      <path d="M40 80C220 150 420 120 640 40" stroke="url(#hv-trail)" strokeWidth="0.8" />
      <circle cx="486" cy="188" r="2.5" fill="#ffb000" />
      <circle cx="132" cy="352" r="2" fill="#ff7200" />
    </svg>
  )
}

/**
 * The hero cast: four members lit from behind and set directly on a glass prism,
 * with no card or frame. The active slide's member steps forward (transform + filter
 * only); the glow behind them takes that member's accent. Owns the slider state, so
 * slide changes re-render only this subtree.
 */
export function HeroVisual({ items }: { items: HeroItem[] }) {
  const { t, dir, locale } = useI18n()
  const rtl = dir === 'rtl'
  const num = (n: number) => formatNumber(n, locale)
  const slider = useHeroSlider({ count: items.length, interval: 6500, rtl })
  const swipe = useSwipe({ onSwipeLeft: rtl ? slider.prev : slider.next, onSwipeRight: rtl ? slider.next : slider.prev })
  const { index, count, interval, isPlaying, running, canAutoplay, handlers } = slider
  const current = items[index]
  if (!current) return null
  const { member, slide } = current
  const s = t.hero.slider

  return (
    // Arrow/Home/End keys are handled here because keydown bubbles up from whichever slider
    // control (or member) currently has focus. The section itself is not a tab stop.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-label={s.label}
      style={{ '--slide-glow': `color-mix(in srgb, ${slide.accent} 56%, transparent)` } as CSSProperties}
      className="relative [transition:--slide-glow_900ms_ease]"
      onPointerEnter={handlers.onPointerEnter}
      onPointerLeave={handlers.onPointerLeave}
      onFocus={handlers.onFocus}
      onBlur={handlers.onBlur}
      onKeyDown={handlers.onKeyDown}
    >
      {/* Stage */}
      <div className="hero-scale-in relative mx-auto aspect-[1/0.86] w-full max-w-[36rem] touch-pan-y lg:max-w-none" style={{ '--d': '350ms' } as CSSProperties} {...swipe}>
        {/* Ambient glow in the active member's accent */}
        <div className="px-layer pointer-events-none absolute -inset-[28%] rounded-full bg-[radial-gradient(closest-side,var(--slide-glow),transparent_72%)] [--k:9px]" />

        <div className="px-layer pointer-events-none absolute inset-x-[4%] bottom-0 top-[2%] [--k:5px]">
          <GlassPrism draw className="size-full" />
        </div>
        <Trails />

        {/* Floating accents: desktop/tablet only */}
        <span aria-hidden="true" className="animate-float absolute start-[4%] top-[10%] size-4 rotate-45 border border-accent/60 will-change-transform max-md:hidden" />
        <span aria-hidden="true" className="animate-float absolute end-[3%] top-[34%] size-2.5 rounded-full bg-accent-bright shadow-[0_0_14px_rgb(255_114_0/0.9)] will-change-transform [animation-delay:-3s] max-md:hidden" />
        <span aria-hidden="true" className="animate-float absolute start-[1%] bottom-[30%] size-7 rounded-full border border-prism-300/40 will-change-transform [animation-delay:-6s] max-md:hidden" />

        <ul className="px-layer absolute inset-0 [--k:3px]">
          {items.map((item, i) => {
            const active = i === index
            const style = {
              '--x': `${(i - (count - 1) / 2) * 22}%`,
              '--s': BASE_SCALE[i] ?? 1,
              '--ty': LIFT[i] ?? '0%',
              zIndex: 20 - Math.abs(i - index),
            } as CSSProperties
            return (
              <li key={item.slide.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  data-active={active}
                  onClick={() => slider.goTo(i)}
                  aria-label={fmt(s.show, { name: item.member.name, role: item.member.role })}
                  aria-current={active ? 'true' : undefined}
                  style={style}
                  className={cn('cast-member cast-fade absolute bottom-0 aspect-[4/5] w-[56%] sm:w-[54%]', active ? 'cursor-default' : 'cursor-pointer')}
                >
                  <MemberPhoto
                    member={item.member}
                    accent={item.slide.accent}
                    blend
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 1024px) 28vw, 56vw"
                    className="size-full object-contain object-bottom"
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Caption: swaps per slide (key restarts the entrance animation). Fixed min-height, so no layout shift. */}
      <div key={slide.id} className="caption-in mx-auto mt-5 min-h-[11.5rem] max-w-md text-center min-[360px]:min-h-[9.5rem] sm:min-h-[8.5rem]">
        <p className="text-heading font-semibold text-fg">{member.name}</p>
        <p className="mt-0.5 text-sm font-medium text-accent-text">{member.role}</p>
        <p className="mt-3 text-sm text-fg-muted">{slide.caption}</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2" aria-label={t.a11y.focusAreas}>
          {slide.focus.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </div>

      {/* Announces slide changes politely, but only when autoplay isn't driving them */}
      <p className="sr-only" aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        {fmt(s.announce, { current: num(index + 1), total: num(count), name: member.name, role: member.role })}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:gap-x-3">
        <IconButton label={s.previous} variant="outline" onClick={slider.prev}>
          <ChevronLeftIcon className="rtl:-scale-x-100" />
        </IconButton>

        <fieldset className="flex min-w-0 items-center max-sm:order-first max-sm:w-full max-sm:justify-center">
          <legend className="sr-only">{s.choose}</legend>
          {items.map((item, i) => {
            const isActive = i === index
            return (
              <button
                key={item.slide.id}
                type="button"
                onClick={() => slider.goTo(i)}
                aria-label={fmt(s.slideLabel, { current: num(i + 1), total: num(count), name: item.member.name })}
                aria-current={isActive ? 'true' : undefined}
                className="group/dot flex h-11 w-11 items-center justify-center sm:w-auto sm:px-1"
              >
                <span
                  className={cn(
                    'relative block h-1 overflow-hidden rounded-full bg-fg/15 transition-[width,background-color] duration-300',
                    isActive ? 'w-10 sm:w-14' : 'w-4 group-hover/dot:bg-fg/30 sm:w-6',
                  )}
                >
                  {isActive ? (
                    canAutoplay && isPlaying ? (
                      <span
                        key={index}
                        className="slider-progress absolute inset-0 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)]"
                        style={{ animationDuration: `${interval}ms`, animationPlayState: running ? 'running' : 'paused' }}
                      />
                    ) : (
                      <span className="absolute inset-0 rounded-full bg-accent" />
                    )
                  ) : null}
                </span>
              </button>
            )
          })}
        </fieldset>

        <IconButton label={s.next} variant="outline" onClick={slider.next}>
          <ChevronRightIcon className="rtl:-scale-x-100" />
        </IconButton>

        {canAutoplay ? (
          <IconButton label={isPlaying ? s.pause : s.play} variant="ghost" aria-pressed={!isPlaying} onClick={slider.toggle}>
            {isPlaying ? <PauseIcon size={16} fill="currentColor" /> : <PlayIcon size={16} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />}
          </IconButton>
        ) : null}
      </div>
    </section>
  )
}
