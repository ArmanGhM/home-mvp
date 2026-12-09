import { memo, useId } from 'react'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowRightIcon, BookOpenIcon, ChevronLeftIcon, ChevronRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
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

const InsightsBackdrop = memo(function InsightsBackdrop() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none [contain:strict] rtl:-scale-x-100">
      {/* Desktop & Laptop Swiss-Editorial Grid & Folio Architecture (>= 1024px) */}
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full lg:block">
        <defs>
          <linearGradient id={`${uid}-i-plate-warm`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.14" />
            <stop offset="0.55" stopColor="#f59a48" stopOpacity="0.065" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.015" />
          </linearGradient>
          <linearGradient id={`${uid}-i-plate-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f59a48" stopOpacity="0.12" />
            <stop offset="0.65" stopColor="#c68a43" stopOpacity="0.06" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-i-arc-fill`} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#ff944d" stopOpacity="0.1" />
            <stop offset="1" stopColor="#e8b36a" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-i-bar`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.86" />
            <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.6" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={`${uid}-i-bar-h`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="#f59a48" stopOpacity="0.54" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-i-blue-plate`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.18" />
            <stop offset="0.65" stopColor="#60a5fa" stopOpacity="0.08" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.015" />
          </linearGradient>
        </defs>

        {/* Structured 5-Column Swiss-Editorial Grid & Horizontal Folio Baselines */}
        <line x1="84" y1="0" x2="84" y2="760" stroke="var(--edit-line)" strokeWidth="0.9" />
        <line x1="396" y1="0" x2="396" y2="760" stroke="var(--edit-line)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="720" y1="0" x2="720" y2="760" stroke="var(--edit-line)" strokeWidth="0.65" strokeDasharray="2 8" />
        <line x1="1044" y1="0" x2="1044" y2="760" stroke="var(--edit-line)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="1356" y1="0" x2="1356" y2="760" stroke="var(--edit-line)" strokeWidth="0.9" />

        <line x1="0" y1="58" x2="1440" y2="58" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="166" x2="1440" y2="166" stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <line x1="0" y1="586" x2="1440" y2="586" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="696" x2="1440" y2="696" stroke="var(--edit-line)" strokeWidth="0.8" />

        {/* Offset Editorial Folio Plates with Controlled Translucent Gradients */}
        <rect x="44" y="88" width="232" height="320" rx="2" fill={`url(#${uid}-i-plate-warm)`} stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="44" y="88" width="6" height="128" fill={`url(#${uid}-i-bar)`} />
        <rect x="68" y="114" width="184" height="96" rx="1" fill="var(--edit-plate-a)" stroke="var(--edit-line)" strokeWidth="0.8" />
        <rect x="276" y="144" width="120" height="22" fill={`url(#${uid}-i-plate-gold)`} stroke="var(--edit-line)" strokeWidth="0.7" />

        <rect x="972" y="34" width="352" height="164" rx="2" fill={`url(#${uid}-i-plate-gold)`} stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="972" y="34" width="144" height="4" fill={`url(#${uid}-i-bar-h)`} />

        <rect x="1052" y="476" width="332" height="238" rx="2" fill="var(--edit-plate-a)" stroke="var(--edit-line-strong)" strokeWidth="0.95" />
        <rect x="1118" y="520" width="178" height="124" rx="2" fill={`url(#${uid}-i-blue-plate)`} stroke="#3b82f6" strokeOpacity="0.38" strokeWidth="0.95" />

        {/* Subtle Curved Compass Forms & Partial Quadrant Arc */}
        <path d="M 1108 58 A 248 248 0 0 0 1356 306 L 1356 58 Z" fill={`url(#${uid}-i-arc-fill)`} />
        <path d="M 1108 58 A 248 248 0 0 0 1356 306" stroke="var(--edit-arc)" strokeWidth="1.1" />
        <path d="M 1180 58 A 176 176 0 0 0 1356 234" stroke="#f59a48" strokeOpacity="0.38" strokeWidth="0.95" />
        <path d="M 84 460 A 236 236 0 0 1 320 696" stroke="var(--edit-arc)" strokeWidth="1.1" />
        <path d="M 84 532 A 164 164 0 0 1 248 696" stroke="#60a5fa" strokeOpacity="0.34" strokeWidth="0.9" />

        {/* Editorial Registration Crosshairs (+) */}
        <g stroke="var(--edit-crosshair)" strokeWidth="1">
          <path d="M84 157v18M75 166h18" />
          <circle cx="84" cy="166" r="4.5" />
          <path d="M396 157v18M387 166h18" />
          <path d="M1044 577v18M1035 586h18" />
          <circle cx="1044" cy="586" r="4.5" />
          <path d="M1356 157v18M1347 166h18" />
        </g>

        {/* Minimal Secondary PRISM4 Triangular Folio Reference Marks */}
        <path d="M456 140 470 166H442Z" fill="#e96320" fillOpacity="0.2" stroke="#e96320" strokeOpacity="0.62" strokeWidth="0.95" />
        <line x1="456" y1="140" x2="456" y2="166" stroke="#f59a48" strokeOpacity="0.68" strokeWidth="0.8" />
        <path d="M1044 598 1052 586H1036Z" fill="#e96320" fillOpacity="0.16" stroke="#f59a48" strokeOpacity="0.45" strokeWidth="0.8" />

        {/* Calm Editorial Motion Layer (>= 768px) */}
        <g className={sectionStyles.editorialFloatA}>
          <rect x="962" y="24" width="372" height="184" rx="2" stroke="#f59a48" strokeOpacity="0.28" strokeWidth="0.85" />
          <path d="M 1144 58 A 212 212 0 0 0 1356 270" stroke="#e8b36a" strokeOpacity="0.32" strokeWidth="0.85" />
        </g>
        <g className={sectionStyles.editorialFloatB}>
          <rect x="1040" y="464" width="356" height="262" rx="2" stroke="#60a5fa" strokeOpacity="0.25" strokeWidth="0.85" />
          <path d="M 84 494 A 202 202 0 0 1 286 696" stroke="#60a5fa" strokeOpacity="0.28" strokeWidth="0.8" />
        </g>
      </svg>

      {/* Dedicated Tablet Editorial Grid Composition (768px - 1023px) */}
      <svg viewBox="0 0 900 960" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full md:block lg:hidden">
        <defs>
          <linearGradient id={`${uid}-it-plate-warm`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.14" />
            <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.06" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-it-plate-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f59a48" stopOpacity="0.11" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-it-bar`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.82" />
            <stop offset="1" stopColor="#f59a48" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id={`${uid}-it-bar-h`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.86" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-it-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.16" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <line x1="52" y1="0" x2="52" y2="960" stroke="var(--edit-line)" strokeWidth="0.85" />
        <line x1="450" y1="0" x2="450" y2="960" stroke="var(--edit-line)" strokeWidth="0.7" strokeDasharray="4 6" />
        <line x1="848" y1="0" x2="848" y2="960" stroke="var(--edit-line)" strokeWidth="0.85" />

        <line x1="0" y1="62" x2="900" y2="62" stroke="var(--edit-line)" strokeWidth="0.75" />
        <line x1="0" y1="176" x2="900" y2="176" stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <line x1="0" y1="762" x2="900" y2="762" stroke="var(--edit-line)" strokeWidth="0.75" />
        <line x1="0" y1="888" x2="900" y2="888" stroke="var(--edit-line)" strokeWidth="0.75" />

        <rect x="26" y="86" width="188" height="248" rx="2" fill={`url(#${uid}-it-plate-warm)`} stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <rect x="26" y="86" width="5" height="98" fill={`url(#${uid}-it-bar)`} />

        <rect x="598" y="40" width="246" height="136" rx="2" fill={`url(#${uid}-it-plate-gold)`} stroke="var(--edit-line-strong)" strokeWidth="0.9" />
        <rect x="598" y="40" width="108" height="3.5" fill={`url(#${uid}-it-bar-h)`} />

        <path d="M 678 62 A 170 170 0 0 0 848 232" stroke="var(--edit-arc)" strokeWidth="1" />
        <path d="M 52 722 A 166 166 0 0 1 218 888" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="0.9" />

        <g stroke="var(--edit-crosshair)" strokeWidth="0.95">
          <path d="M52 168v16M44 176h16" />
          <path d="M848 168v16M840 176h16" />
          <path d="M450 754v16M442 762h16" />
        </g>

        <path d="M320 154 332 176H308Z" fill="#e96320" fillOpacity="0.18" stroke="#e96320" strokeOpacity="0.58" strokeWidth="0.9" />

        <rect x="646" y="690" width="202" height="146" rx="2" fill={`url(#${uid}-it-blue)`} stroke="#3b82f6" strokeOpacity="0.34" strokeWidth="0.9" />

        <g className={sectionStyles.editorialFloatA}>
          <path d="M 708 62 A 140 140 0 0 0 848 202" stroke="#e8b36a" strokeOpacity="0.28" strokeWidth="0.8" />
        </g>
        <g className={sectionStyles.editorialFloatB}>
          <rect x="636" y="680" width="222" height="166" rx="2" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="0.8" />
        </g>
      </svg>

      {/* Clean Recomposed Mobile Swiss-Editorial Geometry (< 768px, Static) */}
      <svg viewBox="0 0 420 740" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="block size-full md:hidden">
        <defs>
          <linearGradient id={`${uid}-im-plate`} x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.14" />
            <stop offset="1" stopColor="#c68a43" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-im-bar`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.86" />
            <stop offset="1" stopColor="#f59a48" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={`${uid}-im-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.16" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <line x1="24" y1="0" x2="24" y2="740" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="396" y1="0" x2="396" y2="740" stroke="var(--edit-line)" strokeWidth="0.8" />
        <line x1="0" y1="148" x2="420" y2="148" stroke="var(--edit-line-strong)" strokeWidth="0.85" />
        <line x1="0" y1="628" x2="420" y2="628" stroke="var(--edit-line)" strokeWidth="0.75" />

        <rect x="16" y="42" width="136" height="148" rx="2" fill={`url(#${uid}-im-plate)`} stroke="var(--edit-line-strong)" strokeWidth="0.85" />
        <rect x="16" y="42" width="78" height="3.5" fill={`url(#${uid}-im-bar)`} />

        <path d="M 304 42 A 92 92 0 0 0 396 134" stroke="var(--edit-arc)" strokeWidth="1" />
        <path d="M 24 536 A 92 92 0 0 1 116 628" stroke="#60a5fa" strokeOpacity="0.3" strokeWidth="0.85" />

        <path d="M210 130 220 148H200Z" fill="#e96320" fillOpacity="0.18" stroke="#e96320" strokeOpacity="0.56" strokeWidth="0.85" />
        <g stroke="var(--edit-crosshair)" strokeWidth="0.9">
          <path d="M24 141v14M17 148h14" />
          <path d="M396 621v14M389 628h14" />
        </g>

        <rect x="268" y="556" width="128" height="104" rx="2" fill={`url(#${uid}-im-blue)`} stroke="#3b82f6" strokeOpacity="0.32" strokeWidth="0.85" />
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

  return (
    <Section id="insights" labelledBy="insights-title" className={cn('isolate cv-auto', sectionStyles.section)}>
      <div aria-hidden="true" className={sectionStyles.atmosphere} />
      <InsightsBackdrop />
      <div aria-hidden="true" className={cn(sectionStyles.editorialRuleFrame, 'hidden lg:block')} />
      <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />

      {/* Editorial Publication Header */}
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

      <Reveal kind="fadeUp" delay={70} className="min-w-0">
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
                  <div className={sectionStyles.cardFrame}>
                    <article className={cn(sectionStyles.articleCard, 'group')}>
                      <span aria-hidden="true" className={sectionStyles.cardTopAccent} />

                      {/* Full-bleed 16:9 Editorial Visual Plate */}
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
                        {/* Integrated Category Ribbon anchored cleanly to the card seam */}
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

                          <div className={sectionStyles.cardFooter}>
                            <div className={sectionStyles.authorBlock}>
                              <Avatar name={item.author} size={26} className={sectionStyles.authorAvatar} />
                              <div className="min-w-0">
                                <span className={sectionStyles.authorName}>{item.author}</span>
                                <time dateTime={item.publishedAt} className={sectionStyles.publishDate}>
                                  {formatDate(item.publishedAt, locale)}
                                </time>
                              </div>
                            </div>

                            <span aria-hidden="true" className={sectionStyles.readCue}>
                              <span>{t.insights.read}</span>
                              <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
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
        )}
      </Reveal>
    </Section>
  )
}
