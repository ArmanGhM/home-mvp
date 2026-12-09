import { Fragment, useId, type CSSProperties } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import * as m from 'motion/react-m'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '../../../shared/prism-design/components/icons/index'
import { MemberPhoto } from '../../../shared/prism-design/components/media/MemberPhoto'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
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

const SLIDE_ACCENTS = ['#FF6A14', '#FF7A28', '#E95812', '#F59A48'] as const

function StagePrismFrame({ uid, activeIndex }: { uid: string; activeIndex: number }) {
  return (
    <div aria-hidden="true" data-slide-index={activeIndex} className={sliderStyles.stagePrism}>
      <svg viewBox="0 0 440 276" preserveAspectRatio="xMidYMax meet" fill="none" focusable="false" className="size-full">
        <defs>
          <linearGradient id={`${uid}-s-tri-l`} x1="0.25" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.26" />
            <stop offset="0.72" stopColor="#e96320" stopOpacity="0.08" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-s-tri-r`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#ffaa54" stopOpacity="0.28" />
            <stop offset="0.7" stopColor="var(--slide-accent, #ff7628)" stopOpacity="0.085" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-s-back`} x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.1" />
            <stop offset="0.6" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.06" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-s-stroke`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#ffaa54" stopOpacity="0.62" />
            <stop offset="0.65" stopColor="var(--slide-accent, #ff6a14)" stopOpacity="0.26" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.04" />
          </linearGradient>
          <mask id={`${uid}-s-aperture`}>
            <rect width="440" height="276" fill="#fff" />
            <path d="M220 132 282 242H158Z" fill="#000" />
          </mask>
        </defs>

        {/* Secondary Offset Sapphire-Tinted Framing Triangle */}
        <path d="M220 34 388 266H52Z" fill={`url(#${uid}-s-back)`} />
        <path d="M220 34 388 266H52Z" stroke="#3b82f6" strokeOpacity="0.22" strokeWidth="0.75" />

        {/* Primary PRISM4 Split-Triangle Stage Backdrop Anchoring Portrait */}
        <g mask={`url(#${uid}-s-aperture)`}>
          <path d="M220 12 220 266H74Z" fill={`url(#${uid}-s-tri-l)`} />
          <path d="M220 12 366 266H220Z" fill={`url(#${uid}-s-tri-r)`} />
        </g>
        <path d="M220 12 366 266H74Z" stroke={`url(#${uid}-s-stroke)`} strokeWidth="1.15" />
        <line x1="220" y1="12" x2="220" y2="266" stroke={`url(#${uid}-s-stroke)`} strokeWidth="0.9" opacity="0.64" />
        <path d="M220 132 282 242H158Z" stroke={`url(#${uid}-s-stroke)`} strokeWidth="1" opacity="0.78" />

        {/* Architectural Pedestal Datum Line + Center Triangular Prism Notch */}
        <line x1="16" y1="266" x2="424" y2="266" stroke={`url(#${uid}-s-stroke)`} strokeWidth="0.85" opacity="0.6" />
        <path d="M220 258 226 266H214Z" fill="var(--slide-accent, #ff6a14)" fillOpacity="0.85" />
        <line x1="16" y1="266" x2="48" y2="266" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="392" y1="266" x2="424" y2="266" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1.2" />
      </svg>

      {/* Subtle Parallax Aperture Echo (GPU transform only on high-tier desktop) */}
      <svg viewBox="0 0 440 276" preserveAspectRatio="xMidYMax meet" fill="none" focusable="false" style={{ '--k': '5px' } as CSSProperties} className="px-layer absolute inset-0 size-full">
        <path d="M220 0 380 268H60Z" stroke="#ff944d" strokeOpacity="0.22" strokeWidth="0.8" />
        <path d="M220 118 290 242H150Z" stroke="#ffaa54" strokeOpacity="0.26" strokeWidth="0.8" />
      </svg>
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
    <LazyMotion features={domAnimation}>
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
                <span className={sliderStyles.stageCounterActive}>{formatNumber(index + 1, locale, 2)}</span>
                <span className={sliderStyles.stageCounterSep}>/</span>
                <span className={sliderStyles.stageCounterTotal}>{formatNumber(count, locale, 2)}</span>
              </div>
            </div>

            <StagePrismFrame uid={uid} activeIndex={index} />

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
                        blend
                        loading={i === 0 || active ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'low'}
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
