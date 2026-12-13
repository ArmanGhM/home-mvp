import { Fragment, memo, useEffect, useId, useRef, type CSSProperties } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { ProjectSpecimenMotif } from '../../../shared/components/ProjectSpecimenMotif'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { useProjects, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMediaQuery } from '../../../shared/prism-design/hooks/useMediaQuery'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './ProjectsShowcase.module.css'

const MAX_HOME_PROJECTS = 6
const MAX_VISIBLE_HOME_TAGS = 4

function isValidHttpUrl(url?: string): url is string {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function formatHost(url?: string): string | null {
  if (!isValidHttpUrl(url)) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

function splitHeadingAccent(title: string): [lead: string, accent: string] {
  const idx = title.lastIndexOf(' ')
  if (idx <= 0 || idx === title.length - 1) return ['', title]
  return [title.slice(0, idx + 1), title.slice(idx + 1)]
}

/** Crisp inline broadcast/live icon — warm orange accent, zero pulsing circle clutter. */
function LiveSignalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="8" cy="8" r="2.1" fill="currentColor" />
      <path d="M4.6 11.4a4.8 4.8 0 0 1 0-6.8m6.8 0a4.8 4.8 0 0 1 0 6.8" stroke="currentColor" strokeOpacity="0.82" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M2.5 13.5a7.8 7.8 0 0 1 0-11m11 0a7.8 7.8 0 0 1 0 11" stroke="currentColor" strokeOpacity="0.46" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

/** Custom lightweight PRISM4 studio refractive prism artwork (replaces heavy/generic decorative visuals). */
const ProjectsPrismArtwork = memo(function ProjectsPrismArtwork() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className={sectionStyles.headerArtwork}>
      <svg viewBox="0 0 260 156" fill="none" focusable="false" className={sectionStyles.headerArtworkSvg}>
        <defs>
          <linearGradient id={`${uid}-art-l`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#ff6a14" stopOpacity="0.46" />
            <stop offset="0.65" stopColor="#ff944d" stopOpacity="0.2" />
            <stop offset="1" stopColor="#ffb35c" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`${uid}-art-r`} x1="0.15" y1="0" x2="0.95" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.54" />
            <stop offset="0.55" stopColor="#e96320" stopOpacity="0.28" />
            <stop offset="1" stopColor="#b84510" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`${uid}-art-blue`} x1="0" y1="0.1" x2="1" y2="0.9">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.32" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`${uid}-art-edge`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffaa54" stopOpacity="0.88" />
            <stop offset="0.6" stopColor="#ff7628" stopOpacity="0.52" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Precision Studio Grid Plane & Architectural Framing */}
        <rect x="18" y="18" width="224" height="120" rx="10" stroke="var(--proj-rule)" strokeWidth="0.85" />
        <line x1="18" y1="58" x2="242" y2="58" stroke="var(--proj-rule)" strokeWidth="0.65" strokeDasharray="3 5" />
        <line x1="18" y1="102" x2="242" y2="102" stroke="var(--proj-rule)" strokeWidth="0.65" strokeDasharray="3 5" />
        <line x1="130" y1="8" x2="130" y2="148" stroke="var(--proj-rule)" strokeWidth="0.75" />

        {/* Secondary Blue Refraction Facet (Restrained Cobalt Accent) */}
        <polygon points="82,128 130,36 46,96" fill={`url(#${uid}-art-blue)`} stroke="#60a5fa" strokeOpacity="0.38" strokeWidth="0.95" />

        {/* Layered Primary Warm Orange / Amber Split Prism */}
        <g className="prism-ambient-float">
          <polygon points="130,18 130,130 66,130" fill={`url(#${uid}-art-l)`} />
          <polygon points="130,18 198,130 130,130" fill={`url(#${uid}-art-r)`} />
          <polygon points="130,18 198,130 66,130" stroke={`url(#${uid}-art-edge)`} strokeWidth="1.25" />

          {/* Inner Refracted Aperture Triangle & Diagonal Light Beam */}
          <polygon points="130,62 160,112 100,112" fill="var(--surface)" fillOpacity="0.32" stroke="#ffb35c" strokeOpacity="0.72" strokeWidth="1" />
          <line x1="34" y1="126" x2="224" y2="28" stroke={`url(#${uid}-art-edge)`} strokeOpacity="0.62" strokeWidth="0.95" />
          <circle cx="130" cy="18" r="2.6" fill="#ff944d" />
          <circle cx="198" cy="130" r="2.2" fill="#f59a48" />
          <circle cx="66" cy="130" r="2.2" fill="#60a5fa" />
        </g>
      </svg>
    </div>
  )
})

const ProjectsBackdrop = memo(function ProjectsBackdrop() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none [contain:strict] rtl:-scale-x-100">
      {/* Desktop & Tablet Energetic PRISM4 Triangular Studio Geometry (Static, Zero Continuous Drift) */}
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full md:block">
        <defs>
          <linearGradient id={`${uid}-p-plane`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--proj-plane-a)" />
            <stop offset="1" stopColor="var(--proj-plane-b)" />
          </linearGradient>
          <linearGradient id={`${uid}-p-tri-l`} x1="0.1" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.28" />
            <stop offset="0.58" stopColor="#ff7628" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ff944d" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-p-tri-r`} x1="0.05" y1="0" x2="0.92" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.38" />
            <stop offset="0.52" stopColor="#e96320" stopOpacity="0.18" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-p-bar`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.3" />
            <stop offset="0.65" stopColor="#ffb35c" stopOpacity="0.18" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-p-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff944d" stopOpacity="0.68" />
            <stop offset="0.6" stopColor="#e96320" stopOpacity="0.32" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id={`${uid}-p-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.2" />
            <stop offset="0.65" stopColor="#60a5fa" stopOpacity="0.08" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.01" />
          </linearGradient>
          <pattern id={`${uid}-p-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.15" fill="var(--proj-dot)" />
          </pattern>
          <mask id={`${uid}-p-aperture`}>
            <rect width="1440" height="860" fill="#fff" />
            <path d="M1204 216 1324 430H1084Z" fill="#000" />
          </mask>
          <mask id={`${uid}-p-dot-wedge`}>
            <path d="M1204 -42 1204 494H894Z" fill="#fff" />
            <path d="M1204 216 1324 430H1084Z" fill="#000" />
          </mask>
        </defs>

        {/* Diagonal Architectural Structural Plane & Bold Dividing Vector */}
        <polygon points="-40,660 1480,144 1480,880 -40,880" fill={`url(#${uid}-p-plane)`} />
        <line x1="-40" y1="660" x2="1480" y2="144" stroke="var(--proj-rule)" strokeWidth="1.1" />
        <line x1="0" y1="184" x2="1440" y2="184" stroke="var(--proj-rule)" strokeWidth="0.8" />
        <line x1="654" y1="42" x2="1204" y2="42" stroke={`url(#${uid}-p-stroke)`} strokeWidth="0.9" />

        {/* Back Cropped Supporting Triangle Silhouette for Architectural Depth */}
        <path d="M1076 -72 1396 494H756Z" stroke="var(--proj-rule)" strokeWidth="0.95" />
        <line x1="1076" y1="-72" x2="1076" y2="494" stroke="var(--proj-rule)" strokeWidth="0.7" />

        {/* Monumental 3-Facet Upper-End PRISM4 Split Triangle + Masked Dot-Matrix Facet */}
        <g mask={`url(#${uid}-p-dot-wedge)`}>
          <rect x="880" y="-48" width="340" height="550" fill={`url(#${uid}-p-dots)`} />
        </g>
        <g mask={`url(#${uid}-p-aperture)`}>
          <path d="M1204 -42 1204 494H894Z" fill={`url(#${uid}-p-tri-l)`} />
          <path d="M1204 -42 1514 494H1204Z" fill={`url(#${uid}-p-tri-r)`} />
        </g>
        <path d="M1204 -42 1514 494H894Z" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.35" />
        <line x1="1204" y1="-42" x2="1204" y2="494" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1" opacity="0.8" />
        <path d="M1204 216 1324 430H1084Z" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.1" />

        {/* Diagonal Tilted Bar & Architectural Square/Column Anchors */}
        <polygon points="884,186 1054,126 1072,174 902,234" fill={`url(#${uid}-p-bar)`} stroke="#ff944d" strokeOpacity="0.45" strokeWidth="0.9" />
        <rect x="52" y="84" width="106" height="328" rx="2" fill="var(--proj-rect)" stroke="var(--proj-rule)" strokeWidth="0.95" />
        <rect x="122" y="132" width="84" height="84" rx="1.5" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.05" />
        <rect x="122" y="132" width="12" height="12" fill="#e96320" fillOpacity="0.7" />
        <rect x="194" y="204" width="12" height="12" fill="#f59a48" fillOpacity="0.58" />

        {/* Lower-Start Sapphire Diagonal Wedge & Counterpoint Split Triangle */}
        <polygon points="-24,876 346,568 486,876" fill={`url(#${uid}-p-blue)`} />
        <path d="M156 544 294 792H18Z" fill={`url(#${uid}-p-blue)`} stroke="#3b82f6" strokeOpacity="0.38" strokeWidth="1.1" />
        <path d="M156 628 224 750H88Z" stroke="#60a5fa" strokeOpacity="0.34" strokeWidth="0.9" />
        <line x1="156" y1="544" x2="432" y2="544" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="0.85" />
      </svg>

      {/* Recomposed Mobile Architectural Geometry (< 768px, Static) */}
      <svg viewBox="0 0 420 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="block size-full md:hidden">
        <defs>
          <linearGradient id={`${uid}-pm-plane`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--proj-plane-a)" />
            <stop offset="1" stopColor="var(--proj-plane-b)" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-warm`} x1="0.12" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.28" />
            <stop offset="0.68" stopColor="#ff8533" stopOpacity="0.11" />
            <stop offset="1" stopColor="#ff8533" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff944d" stopOpacity="0.58" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.18" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.02" />
          </linearGradient>
          <pattern id={`${uid}-pm-dots`} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1" fill="var(--proj-dot)" />
          </pattern>
          <mask id={`${uid}-pm-dot-wedge`}>
            <path d="M324 -20 324 252H172Z" fill="#fff" />
          </mask>
        </defs>

        <polygon points="-20,560 440,260 440,780 -20,780" fill={`url(#${uid}-pm-plane)`} />
        <line x1="-20" y1="560" x2="440" y2="260" stroke="var(--proj-rule)" strokeWidth="0.95" />

        <g mask={`url(#${uid}-pm-dot-wedge)`}>
          <rect x="170" y="-24" width="160" height="280" fill={`url(#${uid}-pm-dots)`} />
        </g>
        <path d="M324 -20 476 252H172Z" fill={`url(#${uid}-pm-warm)`} stroke={`url(#${uid}-pm-stroke)`} strokeWidth="1.05" />
        <line x1="324" y1="-20" x2="324" y2="252" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.85" opacity="0.68" />
        <path d="M324 102 378 198H270Z" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.95" opacity="0.84" />

        <rect x="20" y="68" width="56" height="56" rx="1.5" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.9" opacity="0.54" />
        <rect x="20" y="68" width="9" height="9" fill="#e96320" fillOpacity="0.62" />

        <path d="M88 564 184 736H-8Z" fill={`url(#${uid}-pm-blue)`} stroke="#3b82f6" strokeOpacity="0.32" strokeWidth="0.95" />
      </svg>
    </div>
  )
})

export function ProjectsShowcase() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale].projects
  const allProjects = useProjects()
  const projects = allProjects.slice(0, MAX_HOME_PROJECTS)
  const team = useTeam()
  const totalCount = allProjects.length
  const count = projects.length
  const rtl = dir === 'rtl'
  const isMobile = useMediaQuery('(max-width: 767px)')
  const carouselActive = isMobile && count > 1

  const { trackRef, setItemRef, activeIndex, isDragging, prev, next, scrollToIndex, trackProps, onKeyDown } = useCarousel({
    count,
    rtl,
    enabled: carouselActive,
  })

  const sectionWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return
    const urls = projects.map((project) => project.image ?? resolveImage('projects', project.id)?.src).filter((src): src is string => Boolean(src))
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

    const fallbackTimer = window.setTimeout(warmCovers, 350)
    return () => {
      observer?.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [projects])

  const countLabel = fmt(totalCount === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(totalCount, locale) })
  const [titleLead, titleAccent] = splitHeadingAccent(t.projects.title)

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className={cn('isolate', sectionStyles.section)}>
      <div ref={sectionWrapRef} aria-hidden="true" className={sectionStyles.atmosphere} />
      <ProjectsBackdrop />
      <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-90')} />

      <Reveal kind="clipReveal" className="min-w-0">
        <div className={sectionStyles.header}>
          <div className={sectionStyles.headerLead}>
            <p className={sectionStyles.eyebrow}>
              <span aria-hidden="true" className={sectionStyles.eyebrowTriangle} />
              <span aria-hidden="true" className={sectionStyles.eyebrowRule} />
              <span className={styles.gradientTextAccent}>{t.nav.projects}</span>
              {totalCount > 0 ? (
                <>
                  <span aria-hidden="true" className="text-fg-muted">
                    ·
                  </span>
                  <span className="text-fg-muted font-medium tabular-nums">{countLabel}</span>
                </>
              ) : null}
            </p>
            <h2 id="projects-title" className={sectionStyles.sectionTitle}>
              {titleLead ? <span className={sectionStyles.titleLead}>{titleLead}</span> : null}
              <span className={sectionStyles.titleAccent}>{titleAccent}</span>
            </h2>
            <p className={sectionStyles.sectionSubtitle}>{t.projects.description}</p>
          </div>

          <div className={sectionStyles.headerEndGroup}>
            <ProjectsPrismArtwork />
            <div className="shrink-0">
              <Button to="/projects" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
                {t.projects.viewAll}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal kind="fadeUp" className="min-w-0">
        {count === 0 ? (
          <div className="border-line-strong/80 bg-surface/80 relative grid items-center gap-4 rounded-xl border p-5 sm:p-6 md:grid-cols-[1.25fr_0.75fr]">
            <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />
            <div className="flex min-w-0 items-start gap-4">
              <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text grid size-10 shrink-0 place-items-center rounded-lg border">
                <LayersIcon size={18} />
              </span>
              <div className="min-w-0">
                <h3 className="text-heading text-fg font-semibold break-words">{t.projects.emptyTitle}</h3>
                <p className="text-fg-muted mt-1 max-w-2xl text-sm leading-relaxed sm:text-[0.92rem]">{t.projects.emptyDescription}</p>
              </div>
            </div>
          </div>
        ) : (
          <LazyMotion features={motionFeatures}>
            <MotionConfig reducedMotion="user">
              <div
                role={carouselActive ? 'region' : undefined}
                aria-roledescription={carouselActive ? 'carousel' : undefined}
                aria-label={carouselActive ? t.projects.title : undefined}
                onKeyDown={carouselActive ? onKeyDown : undefined}
                className={sectionStyles.carouselShell}
              >
                <div ref={trackRef} {...(carouselActive ? trackProps : {})} data-count={count} data-dragging={isDragging ? 'true' : 'false'} className={cn(sectionStyles.track, 'no-scrollbar')}>
                  {projects.map((project, idx) => {
                    const meta = canonicalProjects.find((p) => p.id === project.id)
                    const contributors = meta ? team.filter((member) => meta.memberIds.includes(member.id)) : []
                    const liveUrl = isValidHttpUrl(meta?.links.live) ? meta.links.live : undefined
                    const repoUrl = isValidHttpUrl(meta?.links.repository) ? meta.links.repository : undefined
                    const liveHost = formatHost(liveUrl)
                    const visibleTags = project.technologies.slice(0, MAX_VISIBLE_HOME_TAGS)
                    const hiddenTagCount = Math.max(0, project.technologies.length - visibleTags.length)
                    const resolvedCover = project.image ? { src: project.image } : resolveImage('projects', project.id)

                    return (
                      <div
                        key={project.id}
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
                        <article className={cn(sectionStyles.card, 'group')}>
                          {/* Architectural Project Preview Stage (Preserves Real Screenshots or Bespoke Specimen Artwork) */}
                          <SmartLink href={project.href} tabIndex={-1} aria-hidden="true" className={sectionStyles.stageLink}>
                            <div className={sectionStyles.viewportChrome}>
                              <span className={sectionStyles.chromeFacet}>
                                <LayersIcon size={12} className="text-accent-text shrink-0" />
                                <span dir="ltr" className={sectionStyles.chromeHost}>
                                  {liveHost ?? project.id}
                                </span>
                              </span>

                              <span className={sectionStyles.chromeRight}>
                                {liveUrl ? (
                                  <span className={sectionStyles.chromeLiveTag}>
                                    <LiveSignalIcon />
                                    <span>{copy.liveBadge}</span>
                                  </span>
                                ) : null}
                                <ArrowUpRightIcon size={13} className={sectionStyles.chromeArrow} />
                              </span>
                            </div>

                            <div className={sectionStyles.viewportMedia}>
                              {resolvedCover || !meta ? (
                                <CoverImage
                                  src={resolvedCover}
                                  variant={project.cover}
                                  loading="lazy"
                                  sizes={
                                    count === 1
                                      ? '(min-width: 1024px) 44vw, 92vw'
                                      : count === 2 || count === 4
                                        ? '(min-width: 768px) 45vw, 85vw'
                                        : '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw'
                                  }
                                  className={sectionStyles.viewportImage}
                                />
                              ) : (
                                <div className={sectionStyles.specimenStage}>
                                  <ProjectSpecimenMotif project={meta} />
                                  <span dir="auto" className={sectionStyles.specimenStageTitle}>
                                    {project.title}
                                  </span>
                                </div>
                              )}
                              <div className={sectionStyles.viewportScrim} />
                              <span className={sectionStyles.viewportActionIcon}>
                                <ArrowUpRightIcon size={15} className="rtl:-scale-x-100" />
                              </span>
                            </div>
                          </SmartLink>

                          {/* Clean Card Hierarchy: Category + Index + Title + Description + Stack + Dual Actions (No Development Stages) */}
                          <div className={sectionStyles.cardBody}>
                            <div className={sectionStyles.cardOverview}>
                              <div className={sectionStyles.metaLine}>
                                <span aria-hidden="true" className={sectionStyles.cardTriangleMark} />
                                <span className={styles.indexNumeral}>{formatNumber(idx + 1, locale, 2)}</span>
                                <span aria-hidden="true">·</span>
                                <span className={sectionStyles.badgeText}>{copy.badge}</span>
                                <span aria-hidden="true">·</span>
                                <span className={sectionStyles.deliveryType}>{liveUrl ? copy.liveBadge : copy.repoBadge}</span>
                              </div>

                              <h3 dir="auto" className={sectionStyles.projectTitle}>
                                <SmartLink href={project.href} className={sectionStyles.projectTitleLink}>
                                  {project.title}
                                </SmartLink>
                              </h3>

                              <p dir="auto" className={sectionStyles.projectSummary}>
                                {project.summary}
                              </p>

                              {visibleTags.length > 0 ? (
                                <ul className={sectionStyles.techList} aria-label={t.a11y.technologies}>
                                  {visibleTags.map((tech, techIdx) => (
                                    <Fragment key={tech}>
                                      {techIdx > 0 ? (
                                        <li aria-hidden="true" className={sectionStyles.techSep}>
                                          ·
                                        </li>
                                      ) : null}
                                      <li dir="ltr">{tech}</li>
                                    </Fragment>
                                  ))}
                                  {hiddenTagCount > 0 ? (
                                    <>
                                      <li aria-hidden="true" className={sectionStyles.techSep}>
                                        ·
                                      </li>
                                      <li dir="ltr" className={sectionStyles.techMore}>
                                        +{formatNumber(hiddenTagCount, locale)}
                                      </li>
                                    </>
                                  ) : null}
                                </ul>
                              ) : null}
                            </div>

                            <footer className={sectionStyles.cardFooter}>
                              {contributors.length > 0 ? (
                                <div className={sectionStyles.contributorRow}>
                                  <div className={sectionStyles.contributorsList}>
                                    {contributors.map((member, mIdx) => (
                                      <Fragment key={member.id}>
                                        {mIdx > 0 ? (
                                          <span aria-hidden="true" className={sectionStyles.techSep}>
                                            ·
                                          </span>
                                        ) : null}
                                        <SmartLink href={`/team/${encodeURIComponent(member.slug)}`} className={sectionStyles.contributorLink}>
                                          <Avatar name={member.name} size={22} />
                                          <span className="truncate">{member.name}</span>
                                        </SmartLink>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              ) : null}

                              <div className={sectionStyles.actionsRow}>
                                <Button to={project.href} variant="secondary" size="sm" withArrow className={sectionStyles.detailActionBtn}>
                                  {copy.exploreAction}
                                </Button>

                                {liveUrl ? (
                                  <m.a
                                    href={liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={fmt(copy.visitLiveAria, { title: project.title })}
                                    whileHover={{ y: -1.5 }}
                                    whileTap={{ scale: 0.975 }}
                                    transition={{ duration: 0.16, ease: PRISM_EASE }}
                                    className={sectionStyles.liveDemoBtn}
                                  >
                                    <LiveSignalIcon />
                                    <span>{copy.visitLive}</span>
                                    <ArrowUpRightIcon size={13} className="shrink-0 rtl:-scale-x-100" />
                                  </m.a>
                                ) : null}

                                {repoUrl ? (
                                  <m.a
                                    href={repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${copy.visitRepo}: ${project.title}`}
                                    title={copy.visitRepo}
                                    whileHover={{ y: -1 }}
                                    whileTap={{ scale: 0.96 }}
                                    transition={{ duration: 0.16, ease: PRISM_EASE }}
                                    className={sectionStyles.repoIconBtn}
                                  >
                                    <GithubIcon size={15} />
                                  </m.a>
                                ) : null}
                              </div>
                            </footer>
                          </div>
                        </article>
                      </div>
                    )
                  })}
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
                        {projects.map((project, i) => (
                          <button
                            key={project.id}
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
