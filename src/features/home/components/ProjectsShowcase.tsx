import { Fragment, memo, useId } from 'react'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useProjects, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMediaQuery } from '../../../shared/prism-design/hooks/useMediaQuery'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './ProjectsShowcase.module.css'

const MAX_HOME_PROJECTS = 4

function formatHost(url?: string): string | null {
  if (!url) return null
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

const ProjectsBackdrop = memo(function ProjectsBackdrop() {
  const uid = useId().replace(/:/g, '')

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none [contain:strict] rtl:-scale-x-100">
      {/* Desktop & Laptop Bold Angular PRISM4 Geometry (>= 1024px) */}
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full lg:block">
        <defs>
          <linearGradient id={`${uid}-p-plane`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--proj-plane-a)" />
            <stop offset="0.55" stopColor="var(--proj-plane-mid)" />
            <stop offset="1" stopColor="var(--proj-plane-b)" />
          </linearGradient>
          <linearGradient id={`${uid}-p-tri-back`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#ff944d" stopOpacity="0.16" />
            <stop offset="0.6" stopColor="#e96320" stopOpacity="0.06" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-p-tri-l`} x1="0.08" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.34" />
            <stop offset="0.54" stopColor="#ff7628" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ff944d" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-p-tri-r`} x1="0.05" y1="0" x2="0.92" y2="1">
            <stop offset="0" stopColor="#ffbe6b" stopOpacity="0.44" />
            <stop offset="0.52" stopColor="#e96320" stopOpacity="0.2" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id={`${uid}-p-bar`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#e96320" stopOpacity="0.36" />
            <stop offset="0.65" stopColor="#ffb35c" stopOpacity="0.18" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-p-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.72" />
            <stop offset="0.58" stopColor="#e96320" stopOpacity="0.34" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`${uid}-p-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.26" />
            <stop offset="0.65" stopColor="#60a5fa" stopOpacity="0.11" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.015" />
          </linearGradient>
          <pattern id={`${uid}-p-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.2" fill="var(--proj-dot)" />
          </pattern>
          <mask id={`${uid}-p-aperture`}>
            <rect width="1440" height="860" fill="#fff" />
            <path d="M1212 214 1334 432H1090Z" fill="#000" />
          </mask>
          <mask id={`${uid}-p-dot-wedge`}>
            <path d="M1212 -44 1212 504H896Z" fill="#fff" />
            <path d="M1212 214 1334 432H1090Z" fill="#000" />
          </mask>
        </defs>

        {/* Diagonal Structural Split Plane & Drafting Construction Vectors */}
        <polygon points="-40,652 1480,144 1480,880 -40,880" fill={`url(#${uid}-p-plane)`} />
        <line x1="-40" y1="652" x2="1480" y2="144" stroke="var(--proj-rule)" strokeWidth="1.15" />
        <line x1="0" y1="184" x2="1440" y2="184" stroke="var(--proj-rule)" strokeWidth="0.8" />
        <line x1="640" y1="42" x2="1212" y2="42" stroke={`url(#${uid}-p-stroke)`} strokeWidth="0.95" />
        <line x1="896" y1="504" x2="1480" y2="504" stroke="var(--proj-rule)" strokeWidth="0.75" strokeDasharray="5 7" />

        {/* Layered Supporting Cropped Triangle Silhouette Behind Main Apex */}
        <path d="M1056 -84 1404 516H708Z" fill={`url(#${uid}-p-tri-back)`} stroke="var(--proj-rule)" strokeWidth="0.95" />
        <line x1="1056" y1="-84" x2="1056" y2="516" stroke="var(--proj-rule)" strokeWidth="0.75" />

        {/* Monumental Upper-End PRISM4 Split-Triangle Signature + Masked Dot-Matrix Plane */}
        <g mask={`url(#${uid}-p-dot-wedge)`}>
          <rect x="888" y="-50" width="336" height="560" fill={`url(#${uid}-p-dots)`} />
        </g>
        <g mask={`url(#${uid}-p-aperture)`}>
          <path d="M1212 -44 1212 504H896Z" fill={`url(#${uid}-p-tri-l)`} />
          <path d="M1212 -44 1528 504H1212Z" fill={`url(#${uid}-p-tri-r)`} />
        </g>
        <path d="M1212 -44 1528 504H896Z" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.4" />
        <line x1="1212" y1="-44" x2="1212" y2="504" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.05" opacity="0.84" />
        <path d="M1212 214 1334 432H1090Z" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.15" />

        {/* Cropped Lower-End Corner Prism Slice & Intersecting Tilted Orange Bar */}
        <polygon points="884,186 1060,124 1078,172 902,234" fill={`url(#${uid}-p-bar)`} stroke="#ff944d" strokeOpacity="0.48" strokeWidth="0.95" />
        <path d="M1344 654 1480 886H1208Z" fill={`url(#${uid}-p-tri-back)`} stroke="#ff944d" strokeOpacity="0.34" strokeWidth="0.95" />

        {/* Architectural Rectangles & Precision Corner Squares (Upper-Start) */}
        <rect x="52" y="84" width="110" height="332" rx="2" fill="var(--proj-rect)" stroke="var(--proj-rule)" strokeWidth="1" />
        <rect x="122" y="132" width="88" height="88" rx="1.5" stroke={`url(#${uid}-p-stroke)`} strokeWidth="1.1" />
        <rect x="122" y="132" width="13" height="13" fill="#e96320" fillOpacity="0.72" />
        <rect x="197" y="207" width="13" height="13" fill="#ffaa54" fillOpacity="0.62" />

        {/* Restrained Lower-Start Sapphire Diagonal Wedge & Dual Counterpoint Triangles */}
        <polygon points="-28,876 352,556 504,876" fill={`url(#${uid}-p-blue)`} />
        <path d="M158 544 298 794H18Z" fill={`url(#${uid}-p-blue)`} stroke="#3b82f6" strokeOpacity="0.46" strokeWidth="1.15" />
        <path d="M158 628 228 752H88Z" stroke="#60a5fa" strokeOpacity="0.38" strokeWidth="0.95" />
        <line x1="158" y1="544" x2="438" y2="544" stroke="#60a5fa" strokeOpacity="0.36" strokeWidth="0.9" />

        {/* Purposeful Subtle Kinetic Wireframes (Compositor Transform + Opacity Only) */}
        <g className={sectionStyles.prismFloatSlow}>
          <path d="M1212 -18 1502 492H922Z" stroke="#ff944d" strokeOpacity="0.36" strokeWidth="1" />
          <path d="M1212 198 1348 442H1076Z" stroke="#ffb35c" strokeOpacity="0.4" strokeWidth="0.9" />
        </g>
        <g className={sectionStyles.prismFloatCounter}>
          <rect x="108" y="118" width="116" height="116" rx="1.5" stroke="#ff8533" strokeOpacity="0.32" strokeWidth="0.9" />
          <path d="M158 524 314 804H2Z" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="0.95" />
        </g>
      </svg>

      {/* Dedicated Tablet Architectural Composition (768px - 1023px) */}
      <svg viewBox="0 0 900 960" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="hidden size-full md:block lg:hidden">
        <defs>
          <linearGradient id={`${uid}-pt-plane`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--proj-plane-a)" />
            <stop offset="1" stopColor="var(--proj-plane-b)" />
          </linearGradient>
          <linearGradient id={`${uid}-pt-tri-l`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.32" />
            <stop offset="0.65" stopColor="#ff7628" stopOpacity="0.12" />
            <stop offset="1" stopColor="#ff944d" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-pt-tri-r`} x1="0.05" y1="0" x2="0.95" y2="1">
            <stop offset="0" stopColor="#ffbe6b" stopOpacity="0.4" />
            <stop offset="0.6" stopColor="#e96320" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ff7628" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-pt-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.68" />
            <stop offset="0.7" stopColor="#e96320" stopOpacity="0.24" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id={`${uid}-pt-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.24" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.02" />
          </linearGradient>
          <pattern id={`${uid}-pt-dots`} width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.1" fill="var(--proj-dot)" />
          </pattern>
          <mask id={`${uid}-pt-aperture`}>
            <rect width="900" height="960" fill="#fff" />
            <path d="M744 134 824 278H664Z" fill="#000" />
          </mask>
          <mask id={`${uid}-pt-dot-wedge`}>
            <path d="M744 -28 744 334H534Z" fill="#fff" />
            <path d="M744 134 824 278H664Z" fill="#000" />
          </mask>
        </defs>

        <polygon points="-20,710 920,256 920,980 -20,980" fill={`url(#${uid}-pt-plane)`} />
        <line x1="-20" y1="710" x2="920" y2="256" stroke="var(--proj-rule)" strokeWidth="1" />
        <line x1="0" y1="168" x2="900" y2="168" stroke="var(--proj-rule)" strokeWidth="0.75" />

        <path d="M640 -48 866 346H414Z" stroke="var(--proj-rule)" strokeWidth="0.85" />
        <g mask={`url(#${uid}-pt-dot-wedge)`}>
          <rect x="526" y="-32" width="224" height="372" fill={`url(#${uid}-pt-dots)`} />
        </g>
        <g mask={`url(#${uid}-pt-aperture)`}>
          <path d="M744 -28 744 334H534Z" fill={`url(#${uid}-pt-tri-l)`} />
          <path d="M744 -28 954 334H744Z" fill={`url(#${uid}-pt-tri-r)`} />
        </g>
        <path d="M744 -28 954 334H534Z" stroke={`url(#${uid}-pt-stroke)`} strokeWidth="1.2" />
        <line x1="744" y1="-28" x2="744" y2="334" stroke={`url(#${uid}-pt-stroke)`} strokeWidth="0.9" />
        <path d="M744 134 824 278H664Z" stroke={`url(#${uid}-pt-stroke)`} strokeWidth="1" />

        <rect x="34" y="74" width="76" height="236" rx="2" fill="var(--proj-rect)" stroke="var(--proj-rule)" strokeWidth="0.9" />
        <rect x="86" y="108" width="60" height="60" rx="1.5" stroke={`url(#${uid}-pt-stroke)`} strokeWidth="0.95" />
        <rect x="86" y="108" width="10" height="10" fill="#e96320" fillOpacity="0.68" />

        <polygon points="-20,972 246,722 362,972" fill={`url(#${uid}-pt-blue)`} />
        <path d="M124 676 232 872H16Z" fill={`url(#${uid}-pt-blue)`} stroke="#3b82f6" strokeOpacity="0.4" strokeWidth="1.05" />
        <path d="M124 742 178 838H70Z" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="0.85" />

        <g className={sectionStyles.prismFloatSlow}>
          <path d="M744 -8 938 326H550Z" stroke="#ff944d" strokeOpacity="0.3" strokeWidth="0.9" />
        </g>
        <g className={sectionStyles.prismFloatCounter}>
          <path d="M124 660 244 878H4Z" stroke="#60a5fa" strokeOpacity="0.28" strokeWidth="0.85" />
        </g>
      </svg>

      {/* Recomposed Lightweight Mobile Geometry (< 768px, Static) */}
      <svg viewBox="0 0 420 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false" className="block size-full md:hidden">
        <defs>
          <linearGradient id={`${uid}-pm-plane`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--proj-plane-a)" />
            <stop offset="1" stopColor="var(--proj-plane-b)" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-warm-l`} x1="0.1" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#d45212" stopOpacity="0.3" />
            <stop offset="0.65" stopColor="#ff7628" stopOpacity="0.11" />
            <stop offset="1" stopColor="#ff8533" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-warm-r`} x1="0.1" y1="0" x2="0.88" y2="1">
            <stop offset="0" stopColor="#ffbe6b" stopOpacity="0.36" />
            <stop offset="0.68" stopColor="#e96320" stopOpacity="0.13" />
            <stop offset="1" stopColor="#ff8533" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb35c" stopOpacity="0.62" />
            <stop offset="1" stopColor="#e96320" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={`${uid}-pm-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.24" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.02" />
          </linearGradient>
          <pattern id={`${uid}-pm-dots`} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1" fill="var(--proj-dot)" />
          </pattern>
          <mask id={`${uid}-pm-aperture`}>
            <rect width="420" height="760" fill="#fff" />
            <path d="M324 102 378 198H270Z" fill="#000" />
          </mask>
          <mask id={`${uid}-pm-dot-wedge`}>
            <path d="M324 -20 324 252H172Z" fill="#fff" />
            <path d="M324 102 378 198H270Z" fill="#000" />
          </mask>
        </defs>

        <polygon points="-20,564 440,264 440,780 -20,780" fill={`url(#${uid}-pm-plane)`} />
        <line x1="-20" y1="564" x2="440" y2="264" stroke="var(--proj-rule)" strokeWidth="1" />

        <g mask={`url(#${uid}-pm-dot-wedge)`}>
          <rect x="170" y="-24" width="160" height="280" fill={`url(#${uid}-pm-dots)`} />
        </g>
        <g mask={`url(#${uid}-pm-aperture)`}>
          <path d="M324 -20 324 252H172Z" fill={`url(#${uid}-pm-warm-l)`} />
          <path d="M324 -20 476 252H324Z" fill={`url(#${uid}-pm-warm-r)`} />
        </g>
        <path d="M324 -20 476 252H172Z" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="1.1" />
        <line x1="324" y1="-20" x2="324" y2="252" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.9" opacity="0.72" />
        <path d="M324 102 378 198H270Z" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.95" opacity="0.88" />

        <rect x="20" y="68" width="54" height="54" rx="1.5" stroke={`url(#${uid}-pm-stroke)`} strokeWidth="0.95" opacity="0.6" />
        <rect x="20" y="68" width="9" height="9" fill="#e96320" fillOpacity="0.68" />

        <path d="M88 564 184 736H-8Z" fill={`url(#${uid}-pm-blue)`} stroke="#3b82f6" strokeOpacity="0.38" strokeWidth="1" />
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

  const countLabel = fmt(totalCount === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(totalCount, locale) })
  const [titleLead, titleAccent] = splitHeadingAccent(t.projects.title)

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className={cn('isolate cv-auto', sectionStyles.section)}>
      <div aria-hidden="true" className={sectionStyles.atmosphere} />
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

          <div className="shrink-0">
            <Button to="/projects" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
              {t.projects.viewAll}
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal kind="fadeUp" delay={70} className="min-w-0">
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
                const liveHost = formatHost(meta?.links.live)

                return (
                  <div
                    key={project.id}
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
                      <article className={cn(sectionStyles.card, 'group')}>
                        {/* Uniform Studio Preview Stage */}
                        <div className={sectionStyles.mediaStage}>
                          <SmartLink href={project.href} tabIndex={-1} aria-hidden="true" className={sectionStyles.viewportShell}>
                            <div className={sectionStyles.viewportChrome}>
                              <span className={sectionStyles.chromeFacet}>
                                <LayersIcon size={13} className="text-accent-text shrink-0" />
                                <span dir="ltr" className={sectionStyles.chromeHost}>
                                  {liveHost ?? project.id}
                                </span>
                              </span>
                              <ArrowUpRightIcon size={13} className="text-fg-muted shrink-0 rtl:-scale-x-100" />
                            </div>

                            <div className={sectionStyles.viewportMedia}>
                              <CoverImage
                                src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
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
                              <div className={sectionStyles.viewportScrim} />
                              <span className={sectionStyles.viewportActionIcon}>
                                <ArrowUpRightIcon size={15} className="rtl:-scale-x-100" />
                              </span>
                            </div>
                          </SmartLink>
                        </div>

                        {/* Project Details, Numbered Development Stages & Metadata */}
                        <div className={sectionStyles.cardBody}>
                          <div className={sectionStyles.cardOverview}>
                            <div className={sectionStyles.metaLine}>
                              <span aria-hidden="true" className={sectionStyles.cardTriangleMark} />
                              <span className={styles.indexNumeral}>{formatNumber(idx + 1, locale, 2)}</span>
                              <span aria-hidden="true">·</span>
                              <span className={sectionStyles.badgeText}>{copy.badge}</span>
                            </div>

                            <h3 dir="auto" className={sectionStyles.projectTitle}>
                              <SmartLink href={project.href} className={sectionStyles.projectTitleLink}>
                                {project.title}
                              </SmartLink>
                            </h3>

                            <p dir="auto" className={sectionStyles.projectSummary}>
                              {project.summary}
                            </p>

                            {meta && meta.learnings.length > 0 ? (
                              <div className={sectionStyles.milestonesBlock}>
                                <span className={sectionStyles.detailHeading}>{copy.milestonesLabel}</span>
                                <ol className={sectionStyles.milestonesList}>
                                  {meta.learnings.map((item, stageIdx) => (
                                    <li key={item} className={sectionStyles.milestoneItem}>
                                      <span className={sectionStyles.milestoneNumeral}>{formatNumber(stageIdx + 1, locale, 2)}</span>
                                      <span aria-hidden="true" className={sectionStyles.milestoneDash}>
                                        —
                                      </span>
                                      <span dir="auto" className={sectionStyles.milestoneText}>
                                        {item}
                                      </span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            ) : null}
                          </div>

                          <div className={sectionStyles.cardFooter}>
                            {contributors.length > 0 ? (
                              <div className={sectionStyles.contributorRow}>
                                <span className={sectionStyles.detailHeading}>{copy.contributorLabel}:</span>
                                <div className={sectionStyles.contributorsList}>
                                  {contributors.map((member, mIdx) => (
                                    <Fragment key={member.id}>
                                      {mIdx > 0 ? <span aria-hidden="true">·</span> : null}
                                      <SmartLink
                                        href={`/team/${encodeURIComponent(member.slug)}`}
                                        className="text-fg hover:text-accent-text inline-flex items-center gap-1.5 font-semibold transition-colors"
                                      >
                                        <Avatar name={member.name} size={22} />
                                        <span>{member.name}</span>
                                      </SmartLink>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {project.technologies.length > 0 ? (
                              <div className={sectionStyles.stackRow}>
                                <span className={sectionStyles.detailHeading}>{copy.stackLabel}:</span>
                                <ul className={sectionStyles.techList} aria-label={t.a11y.technologies}>
                                  {project.technologies.map((tech, techIdx) => (
                                    <Fragment key={tech}>
                                      {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                                      <li dir="ltr">{tech}</li>
                                    </Fragment>
                                  ))}
                                </ul>
                              </div>
                            ) : null}

                            <div className={sectionStyles.actionsRow}>
                              <Button to={project.href} size="sm" withArrow className={cn(styles.gradientPrimaryBtn, 'min-h-11 px-4 text-xs sm:min-h-10 sm:text-sm')}>
                                {t.projects.explore}
                              </Button>

                              {meta?.links.live ? (
                                <a
                                  href={meta.links.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={cn(
                                    styles.gradientOutlineBtn,
                                    'text-fg inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-transform active:scale-[0.98] sm:min-h-10 sm:text-sm',
                                  )}
                                >
                                  <span>{copy.visitLive}</span>
                                  <ArrowUpRightIcon size={14} className="text-accent-text rtl:-scale-x-100" />
                                </a>
                              ) : null}

                              {meta?.links.repository ? (
                                <a
                                  href={meta.links.repository}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${copy.visitRepo}: ${project.title}`}
                                  className="text-fg-muted hover:text-fg inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-semibold transition-colors sm:min-h-10 sm:text-sm"
                                >
                                  <GithubIcon size={15} />
                                  <span>{copy.visitRepo}</span>
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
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
        )}
      </Reveal>
    </Section>
  )
}
