import { Fragment, useId, type CSSProperties } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '../../../shared/prism-design/components/icons/index'
import { MemberPhoto } from '../../../shared/prism-design/components/media/MemberPhoto'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { useSwipe } from '../../../shared/prism-design/hooks/useSwipe'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import type { HeroItem } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { useHeroSlider } from '../hooks/useHeroSlider'
import sliderStyles from './HeroVisual.module.css'

const SLIDE_ACCENTS = ['#FF6A14', '#F59A48', '#F59E0B', '#E95812'] as const

function StagePrismFrame({ uid, activeIndex, animateTransitions }: { uid: string; activeIndex: number; animateTransitions: boolean }) {
  const shiftX = animateTransitions ? (activeIndex - 1.5) * 4 : 0

  return (
    <div
      aria-hidden="true"
      data-slide-index={activeIndex}
      style={{ transform: `translate3d(${shiftX}px, 0, 0)` }}
      className={sliderStyles.stagePrism}
    >
      <svg viewBox="0 0 440 296" preserveAspectRatio="xMidYMax meet" fill="none" focusable="false" className="size-full">
        <defs>
          <linearGradient id={`${uid}-s-tri-l`} x1="0.22" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.34" />
            <stop offset="0.62" stopColor="#e96320" stopOpacity="0.14" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-s-tri-r`} x1="0.12" y1="0" x2="0.92" y2="1">
            <stop offset="0" stopColor="#fbbf24" stopOpacity="0.32" />
            <stop offset="0.58" stopColor="#f59a48" stopOpacity="0.15" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-s-amber-halo`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0" stopColor="#fbbf24" stopOpacity="0.24" />
            <stop offset="0.7" stopColor="#ff7628" stopOpacity="0.08" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-s-back`} x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="#f59e0b" stopOpacity="0.12" />
            <stop offset="0.55" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.08" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id={`${uid}-s-stroke`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#fbbf24" stopOpacity="0.76" />
            <stop offset="0.55" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.38" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.06" />
          </linearGradient>
          <mask id={`${uid}-s-aperture`}>
            <rect width="440" height="296" fill="#fff" />
            <path d="M220 144 286 262H154Z" fill="#000" />
          </mask>
        </defs>

        {/* Secondary Offset Warm Amber-Gold Framing Triangle */}
        <path d="M220 34 402 284H38Z" fill={`url(#${uid}-s-back)`} />
        <path d="M220 34 402 284H38Z" stroke="#f59e0b" strokeOpacity="0.28" strokeWidth="0.85" />

        {/* Side Yellow & Orange Geometric Accent Shards */}
        <path d="M68 188 124 274H24Z" fill="#fbbf24" fillOpacity="0.12" stroke="#fbbf24" strokeOpacity="0.4" strokeWidth="0.75" />
        <path d="M372 184 418 274H322Z" fill="#ff7628" fillOpacity="0.12" stroke="#ff944d" strokeOpacity="0.4" strokeWidth="0.75" />

        {/* Primary PRISM4 Split-Triangle Stage Backdrop Behind Transparent Cutout */}
        <g mask={`url(#${uid}-s-aperture)`}>
          <path d="M220 10 220 284H68Z" fill={`url(#${uid}-s-tri-l)`} />
          <path d="M220 10 372 284H220Z" fill={`url(#${uid}-s-tri-r)`} />
        </g>
        <path d="M220 42 344 284H96Z" fill={`url(#${uid}-s-amber-halo)`} />
        <path d="M220 10 372 284H68Z" stroke={`url(#${uid}-s-stroke)`} strokeWidth="1.25" />
        <line x1="220" y1="10" x2="220" y2="284" stroke={`url(#${uid}-s-stroke)`} strokeWidth="0.95" opacity="0.68" />
        <path d="M220 144 286 262H154Z" stroke="#fbbf24" strokeOpacity="0.62" strokeWidth="1" />

        {/* Architectural Pedestal Datum Line + Center Golden Prism Notch */}
        <line x1="14" y1="284" x2="426" y2="284" stroke={`url(#${uid}-s-stroke)`} strokeWidth="0.9" opacity="0.72" />
        <path d="M220 274 228 284H212Z" fill="#fbbf24" fillOpacity="0.9" />
        <line x1="14" y1="284" x2="54" y2="284" stroke="#fbbf24" strokeOpacity="0.62" strokeWidth="1.4" />
        <line x1="386" y1="284" x2="426" y2="284" stroke="#3b82f6" strokeOpacity="0.42" strokeWidth="1.2" />
      </svg>

      {/* Subtle Parallax Aperture Echo (GPU transform only on high-tier desktop) */}
      <div className="prism-ambient-float hidden size-full md:block">
        <svg viewBox="0 0 440 296" preserveAspectRatio="xMidYMax meet" fill="none" focusable="false" style={{ '--k': '5px' } as CSSProperties} className="px-layer absolute inset-0 size-full">
          <path d="M220 0 388 286H52Z" stroke="#fbbf24" strokeOpacity="0.26" strokeWidth="0.85" />
          <path d="M220 128 296 262H144Z" stroke="#ffaa54" strokeOpacity="0.32" strokeWidth="0.85" />
        </svg>
      </div>
    </div>
  )
}

export function HeroVisual({ items, tier = 'high' }: { items: HeroItem[]; tier?: PerformanceTier }) {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const rtl = dir === 'rtl'
  const uid = useId().replace(/:/g, '')
  const reducedMotion = usePrefersReducedMotion()
  const num = (n: number) => formatNumber(n, locale)
  const slider = useHeroSlider({ count: items.length, interval: 7500, rtl })

  const { index, direction, count, interval, isPlaying, running, canAutoplay, handlers } = slider

  const swipe = useSwipe({
    onSwipeLeft: rtl ? slider.prev : slider.next,
    onSwipeRight: rtl ? slider.next : slider.prev,
  })

  const current = items[index]
  if (!current) return null
  const { member, slide } = current
  const s = t.hero.slider

  const isLite = tier === 'lite'
  const animateTransitions = !reducedMotion && !isLite
  const activeAccent = SLIDE_ACCENTS[index % SLIDE_ACCENTS.length]
  const travelOffset = direction * (rtl ? -1 : 1) * 18

  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <section
          aria-roledescription="carousel"
          aria-label={s.label}
          style={
            {
              '--slide-accent': activeAccent,
              '--slide-travel': `${travelOffset}px`,
            } as CSSProperties
          }
          className={sliderStyles.sliderRoot}
          onPointerEnter={handlers.onPointerEnter}
          onPointerLeave={handlers.onPointerLeave}
          onFocus={handlers.onFocus}
          onBlur={handlers.onBlur}
          onKeyDown={handlers.onKeyDown}
        >
          {/* 1. Open Prismatic Portrait Stage + Compact Top Counter */}
          <div className={sliderStyles.stage} {...swipe}>
            <div className={sliderStyles.stageHeader}>
              <div aria-hidden="true" className={sliderStyles.stageBrand}>
                <PrismMark size={13} />
                <span className={sliderStyles.stageKicker}>{t.hero.visualLabels.studio}</span>
                <span className={sliderStyles.stageHairline} />
              </div>

              <div aria-hidden="true" data-testid="hero-slide-counter" className={sliderStyles.stageCounter}>
                <span className={sliderStyles.stageCounterSlot}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.span
                      key={index}
                      initial={animateTransitions ? { opacity: 0, y: 7 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      exit={animateTransitions ? { opacity: 0, y: -7 } : undefined}
                      transition={{ duration: animateTransitions ? 0.2 : 0, ease: PRISM_EASE }}
                      className={sliderStyles.stageCounterActive}
                    >
                      {formatNumber(index + 1, locale, 2)}
                    </m.span>
                  </AnimatePresence>
                </span>
                <span className={sliderStyles.stageCounterSep}>/</span>
                <span className={sliderStyles.stageCounterTotal}>{formatNumber(count, locale, 2)}</span>
              </div>
            </div>

            <StagePrismFrame uid={uid} activeIndex={index} animateTransitions={animateTransitions} />

            <div className={sliderStyles.portraitDeck}>
              {items.map((item, i) => {
                const active = i === index
                return (
                  <div key={item.slide.id} data-active={active} aria-hidden={!active} className={sliderStyles.portraitSlide}>
                    <div className={sliderStyles.portraitFrame}>
                      <span aria-hidden="true" className={sliderStyles.portraitGlow} />
                      <MemberPhoto
                        member={item.member}
                        accent={SLIDE_ACCENTS[i % SLIDE_ACCENTS.length]}
                        blend={false}
                        loading="eager"
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        sizes="(min-width: 1024px) 28vw, (min-width: 768px) 38vw, 72vw"
                        className={sliderStyles.portraitImg}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 2. Signature Glass Member Info Area & PRISM4 Geometric Navigation Controls */}
          <div className={sliderStyles.readout}>
            <div className={sliderStyles.memberInfoGlass}>
              <span aria-hidden="true" className={sliderStyles.glassTopAccent} />
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={slide.id}
                  initial={animateTransitions ? { opacity: 0, x: travelOffset } : false}
                  animate={{ opacity: 1, x: 0 }}
                  exit={animateTransitions ? { opacity: 0, x: -travelOffset * 0.65 } : undefined}
                  transition={{ duration: animateTransitions ? 0.28 : 0, ease: PRISM_EASE }}
                  className={sliderStyles.memberSlideContent}
                >
                  <div className={sliderStyles.readoutHeader}>
                    <div className="min-w-0">
                      <p className={sliderStyles.memberRoleRow}>
                        <span aria-hidden="true" className={sliderStyles.rolePrismBadge} />
                        <span className={sliderStyles.memberRole}>{member.role}</span>
                      </p>
                      <p className={sliderStyles.memberName}>{member.name}</p>
                    </div>
                    <SmartLink href={`/team/${encodeURIComponent(member.slug)}`} className={sliderStyles.profileLink}>
                      <span>{copy.hero.viewProfile}</span>
                      <ArrowUpRightIcon size={14} className="rtl:-scale-x-100" />
                    </SmartLink>
                  </div>

                  <p dir="auto" className={sliderStyles.caption}>
                    {slide.caption}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>

            <div className={sliderStyles.controlsRow}>
              <ul className={sliderStyles.focusList} aria-label={t.a11y.focusAreas}>
                {slide.focus.map((tag, tagIdx) => (
                  <Fragment key={tag}>
                    {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                    <li>{tag}</li>
                  </Fragment>
                ))}
              </ul>

              <div className={sliderStyles.navCluster}>
                <IconButton label={s.previous} variant="ghost" onClick={slider.prev} className={cn(sliderStyles.navButton, 'size-11 min-h-11 min-w-11 sm:size-9 sm:min-h-9 sm:min-w-9')}>
                  <ChevronLeftIcon size={16} className="rtl:-scale-x-100" />
                </IconButton>

                <fieldset className={sliderStyles.dotFieldset}>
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
                        className={sliderStyles.dotButton}
                      >
                        <span className={sliderStyles.dotTrack}>
                          {isActive ? (
                            canAutoplay && isPlaying ? (
                              <span
                                key={index}
                                className={cn('slider-progress', sliderStyles.dotFill)}
                                style={{
                                  animationDuration: `${interval}ms`,
                                  animationPlayState: running ? 'running' : 'paused',
                                }}
                              />
                            ) : (
                              <span className={sliderStyles.dotFill} />
                            )
                          ) : null}
                        </span>
                      </button>
                    )
                  })}
                </fieldset>

                <IconButton label={s.next} variant="ghost" onClick={slider.next} className={cn(sliderStyles.navButton, 'size-11 min-h-11 min-w-11 sm:size-9 sm:min-h-9 sm:min-w-9')}>
                  <ChevronRightIcon size={16} className="rtl:-scale-x-100" />
                </IconButton>

                {canAutoplay ? (
                  <IconButton
                    label={isPlaying ? s.pause : s.play}
                    variant="ghost"
                    aria-pressed={!isPlaying}
                    onClick={slider.toggle}
                    className={cn(sliderStyles.navButton, 'size-11 min-h-11 min-w-11 sm:size-9 sm:min-h-9 sm:min-w-9')}
                  >
                    {isPlaying ? <PauseIcon size={14} fill="currentColor" /> : <PlayIcon size={14} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />}
                  </IconButton>
                ) : null}
              </div>
            </div>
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
      </MotionConfig>
    </LazyMotion>
  )
}
