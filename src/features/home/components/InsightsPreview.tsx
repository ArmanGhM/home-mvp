import { memo, useEffect, useId, useRef, type CSSProperties } from 'react'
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

/** Editorial Folio & Compass Line-Art Ornament (Distinct from Projects' Split Prism Pyramid) */
const InsightsEditorialArtwork = memo(function InsightsEditorialArtwork() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className={sectionStyles.headerArtwork}>
      <svg viewBox="0 0 248 140" fill="none" focusable="false" className={sectionStyles.headerArtworkSvg}>
        <defs>
          <linearGradient id={`${uid}-folio-warm`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.22" />
            <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.1" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-folio-rule`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.88" />
            <stop offset="0.58" stopColor="#f59a48" stopOpacity="0.52" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Orthogonal Folio Margins */}
        <rect x="20" y="14" width="208" height="112" rx="4" stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <line x1="88" y1="14" x2="88" y2="126" stroke="var(--edit-line)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="20" y1="48" x2="228" y2="48" stroke="var(--edit-line)" strokeWidth="0.75" />

        {/* Structured Folio Page Plates */}
        <rect x="34" y="28" width="96" height="84" rx="2" fill={`url(#${uid}-folio-warm)`} stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <rect x="34" y="28" width="46" height="3.2" fill={`url(#${uid}-folio-rule)`} />
        <line x1="46" y1="62" x2="116" y2="62" stroke="var(--edit-line-strong)" strokeWidth="0.8" />
        <line x1="46" y1="74" x2="108" y2="74" stroke="var(--edit-line)" strokeWidth="0.75" />
        <line x1="46" y1="86" x2="96" y2="86" stroke="var(--edit-line)" strokeWidth="0.75" />

        {/* Editorial Compass Arcs & Cobalt Ink Accent */}
        <path d="M 142 26 A 84 84 0 0 1 214 110" stroke="var(--edit-arc)" strokeWidth="1.05" />
        <path d="M 154 44 A 60 60 0 0 1 206 106" stroke="#60a5fa" strokeOpacity="0.42" strokeWidth="0.9" />
        <circle cx="150" cy="96" r="14" stroke="#e96320" strokeOpacity="0.45" strokeWidth="0.85" />

        {/* Swiss Registration Crosshair + Subtle PRISM4 Notch */}
        <g stroke="var(--edit-crosshair)" strokeWidth="0.95">
          <path d="M88 41v14M81 48h14" />
          <circle cx="88" cy="48" r="3.6" />
        </g>
        <path d="M188 18 197 34H179Z" fill="#e96320" fillOpacity="0.18" stroke="#e96320" strokeOpacity="0.65" strokeWidth="0.9" />
      </svg>
    </div>
  )
})

const InsightsBackdrop = memo(function InsightsBackdrop() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none [contain:strict] rtl:-scale-x-100">
      {/* Desktop & Tablet Swiss-Editorial Publication Grid & Folio Architecture (Static, Clean Craft) */}
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full md:block">
        <defs>
          <linearGradient id={`${uid}-i-bar`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.84" />
            <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.56" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id={`${uid}-i-bar-h`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.86" />
            <stop offset="0.68" stopColor="#f59a48" stopOpacity="0.48" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-i-blue-plate`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.14" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Orthogonal 4-Column Publication Grid & Horizontal Baseline Rules */}
        <line x1="84" y1="0" x2="84" y2="760" stroke="var(--edit-line)" strokeWidth="0.85" />
        <line x1="456" y1="0" x2="456" y2="760" stroke="var(--edit-line)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="984" y1="0" x2="984" y2="760" stroke="var(--edit-line)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="1356" y1="0" x2="1356" y2="760" stroke="var(--edit-line)" strokeWidth="0.85" />

        <line x1="0" y1="58" x2="1440" y2="58" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="166" x2="1440" y2="166" stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <line x1="0" y1="586" x2="1440" y2="586" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="696" x2="1440" y2="696" stroke="var(--edit-line)" strokeWidth="0.8" />

        {/* Layered Offset Rectangular Publication Plates */}
        <rect x="44" y="88" width="224" height="316" rx="2" fill="var(--edit-plate-a)" stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="44" y="88" width="6" height="122" fill={`url(#${uid}-i-bar)`} />
        <rect x="68" y="114" width="176" height="92" rx="1" stroke="var(--edit-line)" strokeWidth="0.75" />

        <rect x="984" y="34" width="336" height="164" rx="2" fill="var(--edit-plate-b)" stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="984" y="34" width="144" height="4" fill={`url(#${uid}-i-bar-h)`} />
        <rect x="974" y="24" width="356" height="184" rx="2" stroke="#f59a48" strokeOpacity="0.22" strokeWidth="0.8" />

        <rect x="1064" y="478" width="318" height="236" rx="2" fill="var(--edit-plate-a)" stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="1128" y="524" width="164" height="116" rx="2" fill={`url(#${uid}-i-blue-plate)`} stroke="#3b82f6" strokeOpacity="0.34" strokeWidth="0.9" />
        <rect x="1052" y="466" width="342" height="260" rx="2" stroke="#60a5fa" strokeOpacity="0.18" strokeWidth="0.8" />

        {/* Concentric Editorial Compass Arcs (Strict Visual Distinction from Projects) */}
        <path d="M 1116 58 A 240 240 0 0 0 1356 298" stroke="var(--edit-arc)" strokeWidth="1.05" />
        <path d="M 1188 58 A 168 168 0 0 0 1356 226" stroke="#f59a48" strokeOpacity="0.34" strokeWidth="0.9" />
        <path d="M 1148 58 A 208 208 0 0 0 1356 266" stroke="#e8b36a" strokeOpacity="0.24" strokeWidth="0.8" />
        <path d="M 84 466 A 230 230 0 0 1 314 696" stroke="var(--edit-arc)" strokeWidth="1.05" />
        <path d="M 84 538 A 158 158 0 0 1 242 696" stroke="#60a5fa" strokeOpacity="0.3" strokeWidth="0.85" />
        <path d="M 84 498 A 198 198 0 0 1 282 696" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="0.75" />

        {/* Swiss Print Registration Crosshairs (+) */}
        <g stroke="var(--edit-crosshair)" strokeWidth="1">
          <path d="M84 157v18M75 166h18" />
          <circle cx="84" cy="166" r="4.5" />
          <path d="M456 157v18M447 166h18" />
          <path d="M984 577v18M975 586h18" />
          <circle cx="984" cy="586" r="4.5" />
          <path d="M1356 157v18M1347 166h18" />
        </g>

        {/* Modest PRISM4 Brand Reference Triangle Notch on Editorial Baseline */}
        <path d="M456 140 470 166H442Z" fill="#e96320" fillOpacity="0.16" stroke="#e96320" strokeOpacity="0.58" strokeWidth="0.95" />
        <line x1="456" y1="140" x2="456" y2="166" stroke="#f59a48" strokeOpacity="0.65" strokeWidth="0.75" />
      </svg>

      {/* Clean Recomposed Mobile Swiss-Editorial Geometry (< 768px, Static) */}
      <svg viewBox="0 0 420 740" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="block size-full md:hidden">
        <defs>
          <linearGradient id={`${uid}-im-bar`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.82" />
            <stop offset="1" stopColor="#f59a48" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={`${uid}-im-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.14" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <line x1="24" y1="0" x2="24" y2="740" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="396" y1="0" x2="396" y2="740" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="148" x2="420" y2="148" stroke="var(--edit-line-strong)" strokeWidth="0.85" />
        <line x1="0" y1="628" x2="420" y2="628" stroke="var(--edit-line)" strokeWidth="0.75" />

        <rect x="16" y="42" width="136" height="148" rx="2" fill="var(--edit-plate-a)" stroke="var(--edit-line-strong)" strokeWidth="0.85" />
        <rect x="16" y="42" width="76" height="3.5" fill={`url(#${uid}-im-bar)`} />

        <path d="M 304 42 A 92 92 0 0 0 396 134" stroke="var(--edit-arc)" strokeWidth="0.95" />
        <path d="M 24 536 A 92 92 0 0 1 116 628" stroke="#60a5fa" strokeOpacity="0.28" strokeWidth="0.85" />

        <path d="M210 130 220 148H200Z" fill="#e96320" fillOpacity="0.16" stroke="#e96320" strokeOpacity="0.52" strokeWidth="0.85" />
        <g stroke="var(--edit-crosshair)" strokeWidth="0.9">
          <path d="M24 141v14M17 148h14" />
          <path d="M396 621v14M389 628h14" />
        </g>

        <rect x="268" y="556" width="128" height="104" rx="2" fill={`url(#${uid}-im-blue)`} stroke="#3b82f6" strokeOpacity="0.3" strokeWidth="0.85" />
      </svg>
    </div>
  )
})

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
      <InsightsBackdrop />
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

          <div className={sectionStyles.headerEndGroup}>
            <InsightsEditorialArtwork />
            <div className="shrink-0">
              <Button to="/blog" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
                {t.insights.viewAll}
              </Button>
            </div>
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
