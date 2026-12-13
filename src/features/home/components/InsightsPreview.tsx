import { useEffect, useRef, type CSSProperties } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowRightIcon, BookOpenIcon, ChevronLeftIcon, ChevronRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_EDITORIAL_EASE } from '../../../shared/prism-design/animations/presets'
import { useArticles } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMediaQuery } from '../../../shared/prism-design/hooks/useMediaQuery'
import { fmt, formatDate, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './InsightsPreview.module.css'

const MAX_HOME_ARTICLES = 4

function splitHeadingAccent(title: string): [lead: string, accent: string] {
  const idx = title.lastIndexOf(' ')
  if (idx <= 0 || idx === title.length - 1) return ['', title]
  return [title.slice(0, idx + 1), title.slice(idx + 1)]
}

export function InsightsPreview() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale].insights
  const allArticles = useArticles()
  const articles = allArticles.slice(0, MAX_HOME_ARTICLES)
  const totalCount = allArticles.length
  const count = articles.length
  const rtl = dir === 'rtl'
  const isMobile = useMediaQuery('(max-width: 767px)')
  const carouselActive = isMobile && count > 1

  const { trackRef, setItemRef, activeIndex, isDragging, prev, next, scrollToIndex, trackProps, onKeyDown } = useCarousel({
    count,
    rtl,
    enabled: carouselActive,
  })

  const countLabel = fmt(totalCount === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(totalCount, locale) })
  const [titleLead, titleAccent] = splitHeadingAccent(t.insights.title)
  const sectionWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return
    const urls = articles.map((item) => item.image ?? resolveImage('articles', item.id)?.src).filter((src): src is string => Boolean(src))
    if (urls.length === 0) return

    let warmed = false
    const warmCovers = () => {
      if (warmed) return
      warmed = true
      for (const src of urls) {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
      }
    }

    const node = sectionWrapRef.current
    let observer: IntersectionObserver | undefined
    if (node && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            warmCovers()
            observer?.disconnect()
          }
        },
        { rootMargin: '2200px 0px' },
      )
      observer.observe(node)
    }

    const fallbackTimer = window.setTimeout(warmCovers, 450)
    return () => {
      observer?.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [articles])

  return (
    <Section id="insights" labelledBy="insights-title" className={cn('isolate', sectionStyles.section)}>
      <div ref={sectionWrapRef} aria-hidden="true" className={sectionStyles.atmosphere} />
      <div aria-hidden="true" className={cn(sectionStyles.editorialRuleFrame, 'hidden lg:block')} />
      <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />

      {/* Editorial Publication Masthead */}
      <Reveal kind="clipReveal" className="min-w-0">
        <div className={sectionStyles.header}>
          <div className={sectionStyles.headerLead}>
            <p className={sectionStyles.eyebrow}>
              <span aria-hidden="true" className={sectionStyles.eyebrowDiamond} />
              <span aria-hidden="true" className={sectionStyles.eyebrowRule} />
              <span className={styles.gradientTextAccent}>{t.nav.insights}</span>
              {totalCount > 0 ? (
                <>
                  <span aria-hidden="true" className="text-fg-muted">
                    ·
                  </span>
                  <span className="text-fg-muted font-medium tabular-nums">{countLabel}</span>
                </>
              ) : null}
            </p>
            <h2 id="insights-title" className={cn(sectionStyles.sectionTitle, 'caps-en')}>
              {titleLead ? <span className={sectionStyles.titleLead}>{titleLead}</span> : null}
              <span className={sectionStyles.titleAccent}>{titleAccent}</span>
            </h2>
            <p className={sectionStyles.sectionSubtitle}>{t.insights.description}</p>
          </div>

          <div className="shrink-0">
            <Button to="/blog" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
              {t.insights.viewAll}
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal kind="fadeUp" className="min-w-0">
        {count === 0 ? (
          <div className="border-line-strong/80 bg-surface/75 relative grid items-center gap-4 overflow-hidden rounded-xl border p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-5">
            <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />
            <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text grid size-10 shrink-0 place-items-center rounded-lg border">
              <BookOpenIcon size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-heading text-fg font-semibold break-words">{t.insights.emptyTitle}</h3>
              <p className="text-fg-muted mt-1 max-w-2xl text-sm leading-relaxed sm:text-[0.92rem]">{t.insights.emptyDescription}</p>
            </div>
          </div>
        ) : (
          <LazyMotion features={motionFeatures}>
            <MotionConfig reducedMotion="user">
              <div
                role={carouselActive ? 'region' : undefined}
                aria-roledescription={carouselActive ? 'carousel' : undefined}
                aria-label={carouselActive ? t.insights.title : undefined}
                onKeyDown={carouselActive ? onKeyDown : undefined}
                className={sectionStyles.carouselShell}
              >
                <div ref={trackRef} {...(carouselActive ? trackProps : {})} data-count={count} data-dragging={isDragging ? 'true' : 'false'} className={cn(sectionStyles.track, 'no-scrollbar')}>
                  {articles.map((item, idx) => (
                    <div
                      key={item.id}
                      ref={setItemRef(idx)}
                      style={{ '--card-idx': idx } as CSSProperties}
                      aria-roledescription={carouselActive ? 'slide' : undefined}
                      aria-label={
                        carouselActive
                          ? fmt(t.carousel.status, {
                              current: formatNumber(idx + 1, locale),
                              total: formatNumber(count, locale),
                            })
                          : undefined
                      }
                      className={sectionStyles.slide}
                    >
                      <article className={cn(sectionStyles.articleCard, 'group')}>
                        <span aria-hidden="true" className={sectionStyles.cardTopAccent} />

                        {/* Full-bleed Editorial Visual Plate */}
                        <div className={sectionStyles.mediaPlate}>
                          <CoverImage
                            src={item.image ? { src: item.image } : resolveImage('articles', item.id)}
                            variant={item.cover}
                            alt={locale === 'en' ? `Editorial illustration for ${item.title}` : `تصویر مفهومی مقاله «${item.title}»`}
                            loading="lazy"
                            sizes={
                              count === 4
                                ? '(min-width: 1280px) 23vw, (min-width: 768px) 45vw, 84vw'
                                : count === 3 || count === 5
                                  ? '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 84vw'
                                  : '(min-width: 768px) 45vw, 84vw'
                            }
                            className={sectionStyles.mediaImg}
                          />
                          <div aria-hidden="true" className={sectionStyles.mediaVignette} />
                        </div>

                        {/* Card Content Column (Category Seam + Body + Editorial Footer) */}
                        <div className={sectionStyles.cardContent}>
                          <div className={sectionStyles.categoryStrip}>
                            <span className={sectionStyles.categoryLabel}>
                              <span aria-hidden="true" className={sectionStyles.categoryFacet} />
                              <span className="truncate">{item.category}</span>
                            </span>

                            <span className={sectionStyles.stripMeta}>
                              <span className={styles.indexNumeral}>{formatNumber(idx + 1, locale, 2)}</span>
                              <span aria-hidden="true">·</span>
                              <span className="whitespace-nowrap tabular-nums">{fmt(t.insights.minRead, { n: formatNumber(item.readingMinutes, locale) })}</span>
                            </span>
                          </div>

                          <div className={sectionStyles.cardBody}>
                            <div className="min-w-0">
                              <h3 dir="auto" className={sectionStyles.articleTitle}>
                                <SmartLink href={item.href} className={sectionStyles.cardLink}>
                                  <span className={sectionStyles.cardTitleText}>{item.title}</span>
                                </SmartLink>
                              </h3>

                              <p dir="auto" className={sectionStyles.articleExcerpt}>
                                {item.excerpt}
                              </p>
                            </div>

                            <footer className={sectionStyles.cardFooter}>
                              <div className={sectionStyles.authorBlock}>
                                <Avatar name={item.author} size={26} className={sectionStyles.authorAvatar} />
                                <div className="min-w-0">
                                  <span className={sectionStyles.authorName}>{item.author}</span>
                                  <time dateTime={item.publishedAt} className={sectionStyles.publishDate}>
                                    {formatDate(item.publishedAt, locale)}
                                  </time>
                                </div>
                              </div>

                              <m.span aria-hidden="true" whileHover={{ x: rtl ? -2 : 2 }} transition={{ duration: 0.16, ease: PRISM_EDITORIAL_EASE }} className={sectionStyles.readCue}>
                                <span>{t.insights.read}</span>
                                <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                              </m.span>
                            </footer>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>

                {count > 1 ? (
                  <div className={sectionStyles.carouselBar}>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="text-fg-muted shrink-0 text-xs font-medium tabular-nums">
                        {fmt(t.carousel.status, {
                          current: formatNumber(activeIndex + 1, locale, 2),
                          total: formatNumber(count, locale, 2),
                        })}
                      </span>
                      <div className={sectionStyles.carouselDots}>
                        {articles.map((item, i) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToIndex(i)}
                            aria-label={fmt(t.carousel.goTo, { n: formatNumber(i + 1, locale) })}
                            aria-current={i === activeIndex ? 'true' : undefined}
                            className={sectionStyles.carouselDotBtn}
                          >
                            <span aria-hidden="true" className={sectionStyles.carouselDot} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={sectionStyles.carouselArrows}>
                      <IconButton label={t.carousel.previous} variant="outline" size="sm" onClick={prev}>
                        <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
                      </IconButton>
                      <IconButton label={t.carousel.next} variant="outline" size="sm" onClick={next}>
                        <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
                      </IconButton>
                    </div>
                  </div>
                ) : null}
              </div>
            </MotionConfig>
          </LazyMotion>
        )}
      </Reveal>
    </Section>
  )
}
