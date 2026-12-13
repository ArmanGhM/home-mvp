import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { resolveProjectLinks } from '../../../shared/data/project-links'
import { projectText } from '../../../shared/data/project-text'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { ProjectSpecimenMotif } from '../../../shared/components/ProjectSpecimenMotif'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowRightIcon, ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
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
                    const { liveUrl, repoUrl, liveHost } = resolveProjectLinks(meta?.links)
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
                                  alt={meta ? projectText(meta, locale === 'en').alt : project.title}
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

                              <div className={sectionStyles.actionsRow} data-has-live={liveUrl ? 'true' : 'false'} data-has-repo={repoUrl ? 'true' : 'false'}>
                                {liveUrl ? (
                                  <>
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
                                      <ArrowUpRightIcon size={12} className="shrink-0 rtl:-scale-x-100" />
                                    </m.a>

                                    <SmartLink href={project.href} className={sectionStyles.detailInlineLink}>
                                      <span>{copy.exploreAction}</span>
                                      <ArrowRightIcon size={14} className={sectionStyles.detailLinkArrow} />
                                    </SmartLink>
                                  </>
                                ) : (
                                  <SmartLink href={project.href} className={sectionStyles.detailPrimaryLink}>
                                    <span>{copy.exploreAction}</span>
                                    <ArrowRightIcon size={14} className={sectionStyles.detailLinkArrow} />
                                  </SmartLink>
                                )}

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
                                    className={sectionStyles.repoIconLink}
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
