import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react'
import { Fragment, useCallback, useRef, useState, type KeyboardEvent } from 'react'
import { PRISM_EASE, PRISM_VIEWPORT, TOUCH_CARD_TAP } from '../../../shared/prism-design/animations/presets'
import { ArrowRightIcon, ArrowUpRightIcon, BookOpenIcon, ChevronLeftIcon, ChevronRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useArticles } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useSwipe } from '../../../shared/prism-design/hooks/useSwipe'
import { fmt, formatDate, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'

const loadFeatures = () => import('../../../shared/prism-design/animations/motionFeatures').then((module) => module.default)

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: PRISM_EASE },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -24 : 24,
    transition: { duration: 0.24, ease: PRISM_EASE },
  }),
}

export function InsightsPreview() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const articles = useArticles()
  const count = articles.length
  const rtl = dir === 'rtl'
  const reducedMotion = useReducedMotion()

  const [state, setState] = useState({ index: 0, direction: 1 })
  const safeIndex = count > 0 ? Math.min(state.index, count - 1) : 0
  const activeArticle = articles[safeIndex]
  const thumbRefs = useRef<(HTMLLIElement | null)[]>([])

  const totalMinutes = articles.reduce((sum, article) => sum + article.readingMinutes, 0)

  const syncThumbScroll = useCallback(
    (nextIndex: number) => {
      const node = thumbRefs.current[nextIndex]
      if (!node || typeof node.scrollIntoView !== 'function') return
      node.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'nearest',
      })
    },
    [reducedMotion],
  )

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (count === 0) return
      const bounded = Math.max(0, Math.min(nextIdx, count - 1))
      setState((prev) => {
        if (bounded === prev.index) return prev
        const rawDir = bounded > prev.index ? 1 : -1
        return { index: bounded, direction: rtl ? -rawDir : rawDir }
      })
      syncThumbScroll(bounded)
    },
    [count, rtl, syncThumbScroll],
  )

  const goPrev = useCallback(() => {
    if (safeIndex <= 0) return
    goToSlide(safeIndex - 1)
  }, [goToSlide, safeIndex])

  const goNext = useCallback(() => {
    if (safeIndex >= count - 1) return
    goToSlide(safeIndex + 1)
  }, [count, goToSlide, safeIndex])

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => {
      if (rtl) goPrev()
      else goNext()
    },
    onSwipeRight: () => {
      if (rtl) goNext()
      else goPrev()
    },
    threshold: 44,
  })

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (count < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      if (rtl) goPrev()
      else goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      if (rtl) goNext()
      else goPrev()
    } else if (event.key === 'Home') {
      event.preventDefault()
      goToSlide(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goToSlide(count - 1)
    }
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <Section id="insights" labelledBy="insights-title" className={cn('cv-auto isolate overflow-x-clip', styles.sectionGradientInsights)}>
        <SectionBackdrop variant="insights" />

        {/* Editorial Magazine Masthead */}
        <Reveal kind="clipReveal" className="min-w-0">
          <div className="border-line relative border-y py-5 sm:py-6">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_90_0/0.72),rgb(255_176_0/0.62),transparent)]" />
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-2xl min-w-0">
                <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                  <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
                  <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
                  <span>{t.nav.insights}</span>
                </p>
                <h2 id="insights-title" className="text-title caps-en text-fg mt-2.5 font-semibold break-words sm:mt-3">
                  {t.insights.title}
                </h2>
                <p className="text-lead text-fg-muted mt-2.5 max-w-xl break-words">{t.insights.description}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6 lg:shrink-0">
                {count > 0 ? (
                  <dl className="flex items-center gap-5 sm:gap-6">
                    <div className="min-w-0">
                      <dt className="text-fg-subtle text-[11px] font-medium">{copy.insights.countLabel}</dt>
                      <dd className="text-fg mt-0.5 text-lg font-semibold tabular-nums sm:text-xl">{formatNumber(count, locale, 2)}</dd>
                    </div>
                    <div className="border-line min-w-0 border-s ps-5 sm:ps-6">
                      <dt className="text-fg-subtle text-[11px] font-medium">{copy.insights.readingTimeLabel}</dt>
                      <dd className="text-gradient mt-0.5 text-lg font-semibold tabular-nums sm:text-xl">{formatNumber(totalMinutes, locale, 2)}</dd>
                    </div>
                  </dl>
                ) : null}

                <Button to="/blog" variant="secondary" size="sm" withArrow>
                  {t.insights.viewAll}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {!activeArticle ? (
          <Reveal delay={60} kind="prismRise" className="mt-7 min-w-0 sm:mt-9">
            <div className="border-line-strong/80 bg-surface/65 relative grid items-center gap-5 overflow-hidden rounded-2xl border px-5 py-6 sm:px-6 sm:py-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-7">
              <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
              <span aria-hidden="true" className="outline-num hidden text-4xl leading-none font-semibold tabular-nums md:block lg:text-5xl">
                00
              </span>
              <div className="flex min-w-0 items-start gap-4">
                <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text grid size-11 shrink-0 place-items-center rounded-full border">
                  <BookOpenIcon size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-heading text-fg font-semibold break-words">{t.insights.emptyTitle}</h3>
                  <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">{t.insights.emptyDescription}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <m.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={PRISM_VIEWPORT}
            transition={{ duration: 0.5, ease: PRISM_EASE }}
            role="region"
            aria-roledescription="carousel"
            aria-label={copy.insights.carouselLabel}
            onKeyDown={handleKeyDown}
            {...swipeHandlers}
            className="mt-7 min-w-0 touch-pan-y sm:mt-9"
          >
            {/* Carousel Navigation Bar & Slide Readout */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="text-accent-text tabular-nums">{formatNumber(safeIndex + 1, locale, 2)}</span>
                <span className="text-fg-subtle">{copy.insights.slideOf}</span>
                <span className="text-fg tabular-nums">{formatNumber(count, locale, 2)}</span>
                <span aria-hidden="true" className="bg-line-strong hidden h-3 w-px sm:inline-block" />
                <span className="text-fg-muted hidden truncate sm:inline">{activeArticle.category}</span>
              </div>

              {count > 1 ? (
                <div className="flex items-center gap-2">
                  <IconButton label={copy.insights.prevSlide} variant="outline" disabled={safeIndex === 0} onClick={goPrev} className={cn(safeIndex === 0 && 'pointer-events-none opacity-40')}>
                    <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
                  </IconButton>
                  <IconButton
                    label={copy.insights.nextSlide}
                    variant="outline"
                    disabled={safeIndex === count - 1}
                    onClick={goNext}
                    className={cn(safeIndex === count - 1 && 'pointer-events-none opacity-40')}
                  >
                    <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
                  </IconButton>
                </div>
              ) : null}
            </div>

            {/* Active Editorial Slide Stage */}
            <div className={cn(styles.editorialCarouselStage, 'min-w-0')}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.82),rgb(255_176_0/0.72),rgb(107_124_255/0.42),transparent)]"
              />

              <AnimatePresence mode="wait" custom={state.direction} initial={false}>
                <m.article
                  key={activeArticle.id}
                  custom={state.direction}
                  variants={reducedMotion ? undefined : slideVariants}
                  initial={reducedMotion ? false : 'enter'}
                  animate="center"
                  exit={reducedMotion ? undefined : 'exit'}
                  className={cn(
                    'group/article relative grid min-w-0 lg:grid-cols-12 lg:items-stretch',
                    'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
                  )}
                >
                  {/* Visual Cover Frame */}
                  <div className="border-line bg-surface-raised relative aspect-[16/10] w-full overflow-hidden border-b lg:col-span-7 lg:aspect-auto lg:min-h-[24rem] lg:border-e lg:border-b-0">
                    <CoverImage
                      src={activeArticle.image ? { src: activeArticle.image } : resolveImage('articles', activeArticle.id)}
                      variant={activeArticle.cover}
                      loading="lazy"
                      sizes="(min-width: 1024px) 54vw, (min-width: 768px) 90vw, 94vw"
                      className="size-full object-cover transition-transform duration-500 group-hover/article:scale-[1.03]"
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_18%_96%,rgb(255_176_0/0.22),transparent)]" />

                    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                          {copy.insights.coverStoryLabel} · {formatNumber(safeIndex + 1, locale, 2)}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">{activeArticle.category}</p>
                      </div>
                      <span className="shrink-0 text-2xl leading-none font-semibold text-white/80 tabular-nums sm:text-3xl">{formatNumber(safeIndex + 1, locale, 2)}</span>
                    </div>
                  </div>

                  {/* Editorial Narrative Column */}
                  <div className="flex min-w-0 flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-5 lg:p-9">
                    <div className="min-w-0">
                      <div className="text-fg-subtle flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
                        <span className="text-accent-text font-semibold">{activeArticle.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={activeArticle.publishedAt}>{formatDate(activeArticle.publishedAt, locale)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{fmt(t.insights.minRead, { n: formatNumber(activeArticle.readingMinutes, locale) })}</span>
                      </div>

                      <h3 className="text-title text-fg group-hover/article:text-accent-text mt-3.5 font-semibold break-words transition-colors duration-200 sm:text-[1.9rem]">
                        <SmartLink href={activeArticle.href} className="outline-none">
                          {activeArticle.title}
                        </SmartLink>
                      </h3>

                      <p className="text-lead text-fg-muted mt-3.5 line-clamp-3 leading-relaxed break-words">{activeArticle.excerpt}</p>
                    </div>

                    <div className="border-line/80 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                      <span className="text-fg-muted flex min-w-0 items-center gap-2.5 text-xs font-medium sm:text-sm">
                        <Avatar name={activeArticle.author} />
                        <span className="truncate">{activeArticle.author}</span>
                      </span>

                      <Button to={activeArticle.href} size="md" withArrow className="w-full min-[420px]:w-auto">
                        {t.insights.read}
                      </Button>
                    </div>
                  </div>
                </m.article>
              </AnimatePresence>
            </div>

            {/* Interactive Slide Selector Queue / Magazine Index */}
            {count > 1 ? (
              <div className="mt-5 sm:mt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <p className="text-fg-subtle font-semibold">{copy.insights.latestLabel}</p>
                  <p className="text-fg-subtle">{copy.insights.swipeHint}</p>
                </div>

                <ul className="no-scrollbar max-lg:-mx-[var(--spacing-gutter)] max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-3.5 max-lg:overflow-x-auto max-lg:px-[var(--spacing-gutter)] max-lg:pb-2 lg:grid lg:grid-cols-4 lg:gap-3.5">
                  {articles.map((article, idx) => {
                    const active = idx === safeIndex
                    return (
                      <m.li
                        key={article.id}
                        ref={(el) => {
                          thumbRefs.current[idx] = el
                        }}
                        whileTap={reducedMotion ? undefined : TOUCH_CARD_TAP}
                        data-active={active}
                        className={cn(
                          styles.editorialSlideThumb,
                          'flex min-w-0 flex-col justify-between p-3.5 max-lg:w-[min(78vw,17.5rem)] max-lg:shrink-0 max-lg:snap-start',
                          !active && 'opacity-78 hover:opacity-100',
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
                            <span className="text-accent-text font-semibold tabular-nums">{formatNumber(idx + 1, locale, 2)}</span>
                            <span className="text-fg-subtle truncate">
                              {article.category} · {fmt(t.insights.minRead, { n: formatNumber(article.readingMinutes, locale) })}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-start gap-3">
                            <div className="border-line bg-surface-raised relative aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-lg border">
                              <CoverImage
                                src={article.image ? { src: article.image } : resolveImage('articles', article.id)}
                                variant={article.cover}
                                loading="lazy"
                                sizes="64px"
                                className="size-full object-cover"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => goToSlide(idx)}
                              aria-pressed={active}
                              aria-label={`${copy.insights.chooseSlide}: ${article.title}`}
                              className="text-fg hover:text-accent-text line-clamp-2 text-start text-xs leading-snug font-semibold break-words transition-colors sm:text-[0.8125rem]"
                            >
                              {article.title}
                            </button>
                          </div>
                        </div>

                        <div className="border-line/70 mt-3 flex items-center justify-between gap-2 border-t pt-2.5 text-[11px] font-medium">
                          <span className="text-fg-subtle truncate">{article.author}</span>
                          <SmartLink href={article.href} className="text-accent-text hover:text-fg inline-flex shrink-0 items-center gap-1 font-semibold transition-colors">
                            <Fragment>
                              <span>{t.insights.read}</span>
                              <ArrowUpRightIcon size={12} aria-hidden="true" className="rtl:-scale-x-100" />
                            </Fragment>
                          </SmartLink>
                        </div>

                        {active ? (
                          <span aria-hidden="true" className="mt-2 block h-0.5 w-full rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)]" />
                        ) : (
                          <span aria-hidden="true" className="bg-line mt-2 block h-px w-full opacity-40" />
                        )}
                      </m.li>
                    )
                  })}
                </ul>
              </div>
            ) : null}

            {/* Quiet visual affordance line with accessible direct arrow link */}
            <div className="mt-5 flex justify-end">
              <SmartLink href="/blog" className="text-fg-muted hover:text-accent-text inline-flex items-center gap-1.5 text-xs font-semibold transition-colors">
                <span>{t.insights.viewAll}</span>
                <ArrowRightIcon size={14} aria-hidden="true" className="rtl:-scale-x-100" />
              </SmartLink>
            </div>
          </m.div>
        )}
      </Section>
    </LazyMotion>
  )
}
