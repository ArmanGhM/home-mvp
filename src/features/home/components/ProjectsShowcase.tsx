import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react'
import { Fragment, useState, type KeyboardEvent } from 'react'
import { BUTTON_TAP, PRISM_EASE, PRISM_VIEWPORT, TOUCH_CARD_TAP } from '../../../shared/prism-design/animations/presets'
import { ChevronLeftIcon, ChevronRightIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useProjects } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'

const loadFeatures = () => import('../../../shared/prism-design/animations/motionFeatures').then((module) => module.default)

export function ProjectsShowcase() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const projects = useProjects()
  const count = projects.length
  const rtl = dir === 'rtl'
  const reducedMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)

  const safeIndex = count > 0 ? Math.min(selectedIndex, count - 1) : 0
  const activeProject = projects[safeIndex]

  const prevProject = () => setSelectedIndex((idx) => (idx - 1 + count) % count)
  const nextProject = () => setSelectedIndex((idx) => (idx + 1) % count)

  const handleSelectorKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (count < 2) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      if (rtl) prevProject()
      else nextProject()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      if (rtl) nextProject()
      else prevProject()
    }
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <Section id="projects" labelledBy="projects-title" tone="alt" className={cn('cv-auto isolate overflow-x-clip', styles.sectionGradientProjects)}>
        <SectionBackdrop variant="projects" />

        {/* Editorial Portfolio Header */}
        <Reveal kind="clipReveal" className="min-w-0">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-2xl min-w-0">
              <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
                <span>{t.nav.projects}</span>
              </p>
              <h2 id="projects-title" className="text-title text-fg mt-3 font-semibold break-words sm:mt-4">
                {t.projects.title}
              </h2>
              <p className="text-lead text-fg-muted mt-3 max-w-xl break-words">{t.projects.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5 lg:shrink-0">
              {count > 0 ? (
                <div className="border-line flex items-baseline gap-2.5 border-e pe-4 sm:pe-5">
                  <span className="text-fg-subtle text-xs font-medium">{copy.projects.countLabel}</span>
                  <span className="text-gradient text-xl font-semibold tabular-nums">{formatNumber(count, locale, 2)}</span>
                </div>
              ) : null}
              <m.div whileTap={reducedMotion ? undefined : BUTTON_TAP}>
                <Button to="/projects" variant="secondary" size="sm" withArrow>
                  {t.projects.viewAll}
                </Button>
              </m.div>
            </div>
          </div>
        </Reveal>

        <div className={cn(styles.prismEditorialDivider, 'my-6 sm:my-8')} aria-hidden="true" />

        {!activeProject ? (
          <Reveal delay={60} kind="prismRise" className="min-w-0">
            <div className="prism-frame rounded-card min-w-0 p-px">
              <div className="bg-surface/94 relative grid items-center gap-6 overflow-hidden rounded-[calc(var(--radius-card)-1px)] p-5 sm:p-8 md:grid-cols-[1.25fr_0.75fr]">
                <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute start-3.5 top-3.5 size-3 border-s border-t" />
                <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute end-3.5 bottom-3.5 size-3 border-e border-b" />
                <div className="flex min-w-0 items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="border-line-strong bg-surface-raised text-accent-text grid size-11 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
                  >
                    <LayersIcon size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-heading text-fg font-semibold break-words">{t.projects.emptyTitle}</h3>
                    <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">{t.projects.emptyDescription}</p>
                  </div>
                </div>
                <div aria-hidden="true" className="border-line/70 bg-canvas/45 relative hidden h-28 items-center justify-center overflow-hidden rounded-xl border md:flex">
                  <svg viewBox="0 0 240 100" fill="none" className="h-full w-48 opacity-80">
                    <path d="M120 12 192 88H48Z" className="stroke-accent/45" />
                    <path d="M120 30 166 78H74Z" className="stroke-indigo-400/35" strokeDasharray="3 5" />
                    <line x1="20" y1="50" x2="220" y2="50" className="stroke-line-strong" />
                    <circle cx="120" cy="50" r="3" fill="#ff7200" />
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <m.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={PRISM_VIEWPORT}
            transition={{ duration: 0.52, ease: PRISM_EASE }}
            className="min-w-0"
          >
            {/* Split Architectural Case-Study Showcase with Motion transition */}
            <AnimatePresence mode="wait" initial={false}>
              <m.article
                key={activeProject.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.34, ease: PRISM_EASE }}
                onKeyDown={handleSelectorKeyDown}
                className={cn(
                  styles.projectShowcaseStage,
                  'group/stage grid min-w-0 lg:grid-cols-12 lg:items-stretch',
                  'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-[linear-gradient(90deg,transparent,rgb(255_90_0/0.78),rgb(255_176_0/0.72),rgb(107_124_255/0.42),transparent)]"
                />

                {/* Visual Case-Study Stage */}
                <div className="border-line bg-surface-raised relative aspect-[16/10] w-full overflow-hidden border-b lg:col-span-7 lg:aspect-auto lg:min-h-[25rem] lg:border-e lg:border-b-0">
                  <CoverImage
                    src={activeProject.image ? { src: activeProject.image } : resolveImage('projects', activeProject.id)}
                    variant={activeProject.cover}
                    loading="lazy"
                    sizes="(min-width: 1024px) 56vw, (min-width: 768px) 90vw, 94vw"
                    className="size-full object-cover transition-transform duration-500 group-hover/stage:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_18%_96%,rgb(255_114_0/0.24),transparent)]" />

                  <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">{copy.projects.spotlightLabel}</p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">{activeProject.title}</p>
                    </div>
                    <span className="shrink-0 text-2xl leading-none font-semibold text-white/80 tabular-nums sm:text-3xl">{formatNumber(safeIndex + 1, locale, 2)}</span>
                  </div>
                </div>

                {/* Editorial Narrative & Stack Column */}
                <div className="flex min-w-0 flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-5 lg:p-9">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-accent-text text-xs font-semibold tabular-nums">
                        {formatNumber(safeIndex + 1, locale, 2)}
                        {count > 1 ? ` / ${formatNumber(count, locale, 2)}` : ''}
                      </span>
                      <span className="text-fg-subtle text-xs font-medium">{copy.projects.spotlightLabel}</span>
                    </div>

                    <h3 className="text-title text-fg group-hover/stage:text-accent-text mt-3 font-semibold break-words transition-colors duration-200">
                      <SmartLink href={activeProject.href} className="outline-none">
                        {activeProject.title}
                      </SmartLink>
                    </h3>

                    <p className="text-lead text-fg-muted mt-3.5 leading-relaxed break-words">{activeProject.summary}</p>

                    {activeProject.technologies.length > 0 ? (
                      <div className="border-line/80 mt-6 border-t pt-4">
                        <p className="text-fg-subtle text-xs font-medium">{copy.projects.stackLabel}</p>
                        <ul className="text-fg mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-semibold sm:text-sm" aria-label={t.a11y.technologies}>
                          {activeProject.technologies.map((tech, idx) => (
                            <Fragment key={tech}>
                              {idx > 0 ? (
                                <li aria-hidden="true" className="text-accent-text">
                                  ·
                                </li>
                              ) : null}
                              <li dir="ltr">{tech}</li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>

                  <div className="border-line/80 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                    <m.div whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : BUTTON_TAP} className="w-full min-[420px]:w-auto">
                      <Button to={activeProject.href} size="md" withArrow className="w-full min-[420px]:w-auto">
                        {t.projects.explore}
                      </Button>
                    </m.div>

                    {count > 1 ? (
                      <div className="flex items-center gap-2">
                        <IconButton label={t.carousel.previous} variant="outline" onClick={prevProject}>
                          <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
                        </IconButton>
                        <IconButton label={t.carousel.next} variant="outline" onClick={nextProject}>
                          <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
                        </IconButton>
                      </div>
                    ) : null}
                  </div>
                </div>
              </m.article>
            </AnimatePresence>

            {/* Interactive Project Selector Strip when multiple projects exist */}
            {count > 1 ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => {
                  const active = index === safeIndex
                  return (
                    <m.div
                      key={project.id}
                      whileTap={reducedMotion ? undefined : TOUCH_CARD_TAP}
                      className={cn(
                        'border-line relative flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors duration-200',
                        active ? 'border-accent/65 bg-surface shadow-card' : 'bg-surface/65 hover:border-line-strong',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        aria-pressed={active}
                        aria-label={`${copy.projects.selectProjectLabel}: ${project.title}`}
                        className="flex min-w-0 flex-1 items-center gap-3 text-start"
                      >
                        <span className="text-accent-text shrink-0 text-xs font-semibold tabular-nums">{formatNumber(index + 1, locale, 2)}</span>
                        <span className="text-fg truncate text-sm font-semibold">{project.title}</span>
                      </button>
                      <SmartLink href={project.href} className="text-accent-text hover:text-fg shrink-0 text-xs font-semibold">
                        {t.projects.explore}
                      </SmartLink>
                    </m.div>
                  )
                })}
              </div>
            ) : null}
          </m.div>
        )}
      </Section>
    </LazyMotion>
  )
}
