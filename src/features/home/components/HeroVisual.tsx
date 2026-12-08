import { m, useReducedMotion } from 'motion/react'
import { Fragment, useId, type CSSProperties } from 'react'
import { PRISM_EASE, PRISM_SNAPPY_SPRING } from '../../../shared/prism-design/animations/presets'
import { GlassPrism } from '../../../shared/prism-design/components/brand/GlassPrism'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '../../../shared/prism-design/components/icons/index'
import { MemberPhoto } from '../../../shared/prism-design/components/media/MemberPhoto'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { useSwipe } from '../../../shared/prism-design/hooks/useSwipe'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import type { HeroItem } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { useHeroSlider } from '../hooks/useHeroSlider'
import styles from '../pages/Home.module.css'

const BASE_SCALE = [0.94, 1, 0.97, 0.91]
const LIFT = ['1%', '-1%', '0%', '2%']

function FacetLines() {
  const uid = useId().replace(/:/g, '')
  const gradId = `${uid}-facet-line`

  return (
    <svg viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" className="pointer-events-none absolute inset-0 size-full opacity-65">
      <defs>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="300" y1="18" x2="600" y2="480">
          <stop offset="0" stopColor="var(--prism-secondary)" stopOpacity="0.72" />
          <stop offset="0.55" stopColor="var(--accent)" stopOpacity="0.3" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Suspended architectural prism wireframe & coordinate rays */}
      <polygon points="300,18 536,422 64,422" stroke={`url(#${gradId})`} strokeWidth="0.9" opacity="0.55" />
      <line x1="300" y1="18" x2="36" y2="480" stroke={`url(#${gradId})`} strokeWidth="0.9" />
      <line x1="300" y1="18" x2="564" y2="480" stroke={`url(#${gradId})`} strokeWidth="0.9" />
      <line x1="300" y1="18" x2="300" y2="480" stroke={`url(#${gradId})`} strokeWidth="0.7" opacity="0.6" />
    </svg>
  )
}

export function HeroVisual({ items, tier = 'high' }: { items: HeroItem[]; tier?: PerformanceTier }) {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const rtl = dir === 'rtl'
  const reducedMotion = useReducedMotion()
  const num = (n: number) => formatNumber(n, locale)
  const slider = useHeroSlider({ count: items.length, interval: 6500, rtl })
  const swipe = useSwipe({
    onSwipeLeft: rtl ? slider.prev : slider.next,
    onSwipeRight: rtl ? slider.next : slider.prev,
  })
  const { index, count, interval, isPlaying, running, canAutoplay, handlers } = slider
  const current = items[index]
  if (!current) return null
  const { member, slide } = current
  const s = t.hero.slider

  const isHigh = tier === 'high'
  const isLite = tier === 'lite'

  return (
    <section
      aria-roledescription="carousel"
      aria-label={s.label}
      style={
        {
          '--slide-glow': `color-mix(in srgb, ${slide.accent} 58%, transparent)`,
        } as CSSProperties
      }
      className="relative mx-auto w-full max-w-[30rem] min-w-0 lg:max-w-none [transition:--slide-glow_900ms_ease]"
      onPointerEnter={handlers.onPointerEnter}
      onPointerLeave={handlers.onPointerLeave}
      onFocus={handlers.onFocus}
      onBlur={handlers.onBlur}
      onKeyDown={handlers.onKeyDown}
    >
      {/* 1. Suspended Open Prismatic Stage (No Heavy Box Border) */}
      <div
        className="hero-scale-in relative aspect-[1/0.8] w-full min-w-0 touch-pan-y overflow-hidden sm:aspect-[1/0.74] md:aspect-[1/0.72] lg:aspect-[1/0.68] xl:aspect-[1/0.72]"
        style={{ '--d': '180ms' } as CSSProperties}
        {...swipe}
      >
        {/* Architectural Corner Coordinate Reticles */}
        <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute top-0 start-0 z-30 size-3.5 border-s border-t" />
        <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute top-0 end-0 z-30 size-3.5 border-e border-t" />

        <div aria-hidden="true" className={cn(styles.heroStageGrid, 'pointer-events-none absolute inset-0 opacity-75')} />
        <div aria-hidden="true" className={cn(styles.prismBeam, 'pointer-events-none absolute inset-0 opacity-95')} />

        {/* Top Studio Coordinate Strip */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 px-3.5 pt-2.5 pb-4 md:px-4">
          <div className="min-w-0">
            <p className={cn(styles.gradientTextAccent, 'text-[10px] font-semibold tracking-wider uppercase sm:text-[11px]')}>{t.hero.visualLabels.studio}</p>
            <p className="text-fg mt-0.5 text-[11px] font-semibold max-sm:hidden">{t.hero.visualLabels.vision}</p>
          </div>
          <div className="shrink-0 text-end">
            <p className="text-fg text-[11px] font-semibold tabular-nums sm:text-xs">
              {num(index + 1)} / {num(count)}
            </p>
            <p className="text-fg-muted mt-0.5 text-[10px] font-medium max-sm:hidden">{copy.hero.blueprintTag}</p>
          </div>
        </div>

        <div className={cn('pointer-events-none absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,var(--slide-glow),transparent_70%)]', isHigh && 'px-layer [--k:8px]')} />

        <div className={cn('pointer-events-none absolute inset-x-[4%] top-[6%] bottom-0', isHigh && 'px-layer [--k:4px]')}>
          <GlassPrism draw={isHigh} className="size-full" />
        </div>

        {!isLite ? <FacetLines /> : null}

        <ul className={cn('absolute inset-0', isHigh && 'px-layer [--k:3px]')}>
          {items.map((item, i) => {
            const active = i === index
            const style = {
              '--x': `${(i - (count - 1) / 2) * 16}%`,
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
                  aria-label={fmt(s.show, {
                    name: item.member.name,
                    role: item.member.role,
                  })}
                  aria-current={active ? 'true' : undefined}
                  style={style}
                  className={cn('cast-member cast-fade absolute bottom-0 aspect-[4/5] w-[41%] sm:w-[39%]', active ? 'cursor-default' : 'cursor-pointer')}
                >
                  <MemberPhoto
                    member={item.member}
                    accent={item.slide.accent}
                    blend
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 30vw, 46vw"
                    className="size-full object-contain object-bottom"
                  />
                </button>
              </li>
            )
          })}
        </ul>

        <div aria-hidden="true" className="from-canvas via-canvas/35 pointer-events-none absolute inset-x-0 bottom-0 z-25 h-12 bg-linear-to-t to-transparent" />
      </div>

      {/* 2. Grounded Architectural Dock (Hairline-Bound Plinth) */}
      <div className={cn(styles.introRailSurface, 'border-line-strong/80 relative border-y')}>
        <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />

        {/* 4-Member Interactive Roster Strip */}
        <div role="group" aria-label={copy.hero.rosterLabel} className="border-line/70 grid grid-cols-2 border-b min-[460px]:grid-cols-4">
          {items.map((item, i) => {
            const active = i === index
            return (
              <button
                key={item.member.id}
                type="button"
                onClick={() => slider.goTo(i)}
                aria-pressed={active}
                className={cn(
                  'group/member relative flex min-h-11 min-w-0 items-center gap-1.5 px-2.5 py-1.5 text-start transition-colors duration-200 min-[460px]:min-h-10 min-[460px]:flex-col min-[460px]:items-start min-[460px]:justify-center min-[460px]:gap-0.5 min-[460px]:px-2.5 min-[460px]:py-2',
                  'border-line/60 max-[459px]:nth-[odd]:border-e max-[459px]:nth-[-n+2]:border-b min-[460px]:not-last:border-e',
                  active
                    ? 'bg-[linear-gradient(135deg,rgb(233_99_32/0.12),rgb(245_154_72/0.06),transparent)] dark:bg-[linear-gradient(135deg,rgb(255_118_40/0.16),rgb(255_170_84/0.07),transparent)]'
                    : 'hover:bg-fg/[0.035]',
                )}
              >
                <span className={cn('shrink-0 text-[11px] font-bold tracking-wider tabular-nums', active ? styles.indexNumeral : 'text-accent-text/90 group-hover/member:text-accent-text')}>
                  {formatNumber(i + 1, locale, 2)}
                </span>
                <span className={cn('min-w-0 flex-1 truncate text-[11px] font-semibold min-[460px]:w-full', active ? 'text-fg' : 'text-fg-muted group-hover/member:text-fg')}>{item.member.name}</span>
                {active ? (
                  reducedMotion || isLite ? (
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]" />
                  ) : (
                    <m.span
                      layoutId="hero-roster-active"
                      aria-hidden="true"
                      transition={PRISM_SNAPPY_SPRING}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
                    />
                  )
                ) : null}
              </button>
            )
          })}
        </div>

        {/* Active Perspective Editorial Readout */}
        <m.div
          key={slide.id}
          initial={reducedMotion || isLite ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: PRISM_EASE }}
          className="px-3.5 py-3 sm:px-4 sm:py-3.5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <div className="min-w-0">
              <p className="text-fg text-base font-semibold sm:text-[1.0625rem]">{member.name}</p>
              <p className="text-accent-text mt-0.5 text-xs font-medium">{member.role}</p>
            </div>
            <SmartLink
              href={`/team/${encodeURIComponent(member.slug)}`}
              className={cn(styles.gradientTextAccent, 'inline-flex shrink-0 items-center gap-1 py-0.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-80')}
            >
              <span>{copy.hero.viewProfile}</span>
              <ArrowUpRightIcon size={13} className="text-accent-text rtl:-scale-x-100" />
            </SmartLink>
          </div>

          <p className="text-fg-muted mt-1.5 text-xs leading-relaxed sm:text-[0.82rem]">{slide.caption}</p>

          <div className="border-line/60 mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t pt-2">
            <ul className="text-fg-subtle flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium" aria-label={t.a11y.focusAreas}>
              {slide.focus.map((tag, tagIdx) => (
                <Fragment key={tag}>
                  {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                  <li>{tag}</li>
                </Fragment>
              ))}
            </ul>

            <div className="ms-auto flex items-center gap-1">
              <IconButton label={s.previous} variant="outline" onClick={slider.prev} className={cn(styles.gradientOutlineBtn, 'size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8')}>
                <ChevronLeftIcon size={15} className="rtl:-scale-x-100" />
              </IconButton>

              <fieldset className="flex items-center">
                <legend className="sr-only">{s.choose}</legend>
                {items.map((item, i) => {
                  const isActive = i === index
                  return (
                    <button
                      key={item.slide.id}
                      type="button"
                      onClick={() => slider.goTo(i)}
                      aria-label={fmt(s.slideLabel, {
                        current: num(i + 1),
                        total: num(count),
                        name: item.member.name,
                      })}
                      aria-current={isActive ? 'true' : undefined}
                      className="group/dot flex h-10 min-w-7 items-center justify-center px-0.5 sm:min-w-6"
                    >
                      <span
                        className={cn(
                          'bg-fg/15 relative block h-1 overflow-hidden rounded-full transition-[width,background-color] duration-300',
                          isActive ? 'w-7 sm:w-8' : 'group-hover/dot:bg-fg/30 w-2.5 sm:w-3',
                        )}
                      >
                        {isActive ? (
                          canAutoplay && isPlaying ? (
                            <span
                              key={index}
                              className="slider-progress absolute inset-0 rounded-full bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
                              style={{
                                animationDuration: `${interval}ms`,
                                animationPlayState: running ? 'running' : 'paused',
                              }}
                            />
                          ) : (
                            <span className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]" />
                          )
                        ) : null}
                      </span>
                    </button>
                  )
                })}
              </fieldset>

              <IconButton label={s.next} variant="outline" onClick={slider.next} className={cn(styles.gradientOutlineBtn, 'size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8')}>
                <ChevronRightIcon size={15} className="rtl:-scale-x-100" />
              </IconButton>

              {canAutoplay ? (
                <IconButton
                  label={isPlaying ? s.pause : s.play}
                  variant="ghost"
                  aria-pressed={!isPlaying}
                  onClick={slider.toggle}
                  className="size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8"
                >
                  {isPlaying ? <PauseIcon size={14} fill="currentColor" /> : <PlayIcon size={14} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />}
                </IconButton>
              ) : null}
            </div>
          </div>
        </m.div>
      </div>

      <p className="sr-only" aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        {fmt(s.announce, {
          current: num(index + 1),
          total: num(count),
          name: member.name,
          role: member.role,
        })}
      </p>
    </section>
  )
}
