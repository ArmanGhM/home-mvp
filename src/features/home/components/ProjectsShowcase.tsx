import { Fragment } from 'react'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { ArrowUpRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useProjects, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'

export function ProjectsShowcase() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale].projects
  const projects = useProjects()
  const team = useTeam()
  const count = projects.length
  const lead = projects[0]
  const moreProjects = projects.slice(1)

  const countLabel = fmt(count === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(count, locale) })
  const leadMeta = lead ? canonicalProjects.find((p) => p.id === lead.id) : undefined
  const leadContributors = leadMeta ? team.filter((member) => leadMeta.memberIds.includes(member.id)) : []

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className="cv-auto isolate overflow-x-clip">
      <SectionBackdrop variant="projects" />
      <div aria-hidden="true" className={styles.projectsAtmosphere} />

      <Reveal kind="clipReveal" className="min-w-0">
        <div className="border-line mb-6 flex flex-col gap-3 border-b pb-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:pb-5">
          <div className="max-w-2xl min-w-0">
            <p className="text-accent-text mb-2 inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:mb-2.5 sm:text-sm">
              <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.projects}</span>
              {count > 0 ? (
                <>
                  <span aria-hidden="true" className="text-fg-subtle">
                    ·
                  </span>
                  <span className="text-fg-muted font-medium tabular-nums">{countLabel}</span>
                </>
              ) : null}
            </p>
            <h2 id="projects-title" className={cn(styles.sectionHeading, 'text-fg font-semibold break-words')}>
              <span className="text-gradient">{t.projects.title}</span>
            </h2>
            <p className="text-lead text-fg-muted mt-2 max-w-xl break-words sm:mt-2.5">{t.projects.description}</p>
          </div>

          <div className="shrink-0">
            <Button to="/projects" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
              {t.projects.viewAll}
            </Button>
          </div>
        </div>
      </Reveal>

      {!lead ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="border-line-strong/80 bg-surface/80 relative grid items-center gap-5 border p-5 sm:p-6 md:grid-cols-[1.25fr_0.75fr]">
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
        </Reveal>
      ) : (
        <div className="space-y-7 sm:space-y-8">
          {/* Curated Portfolio Composition: Widescreen Cinema Plate + Overlapping Spec Monolith */}
          <Reveal delay={60} kind="prismRise" className="min-w-0">
            <article className="group grid min-w-0 items-center gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-0">
              {/* Primary Architectural Cinema Plate */}
              <SmartLink
                href={lead.href}
                aria-label={lead.title}
                className="border-line-strong/85 bg-surface-raised relative block min-w-0 overflow-hidden border transition-transform duration-300 group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus-ring) lg:col-span-7"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <CoverImage
                    src={lead.image ? { src: lead.image } : resolveImage('projects', lead.id)}
                    variant={lead.cover}
                    loading="lazy"
                    sizes="(min-width: 1024px) 56vw, 94vw"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_54%_at_14%_96%,rgb(255_118_40/0.28),transparent)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-90')} />

                  {/* Corner Reticles */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-3 start-3 size-3 border-s border-t border-white/45" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-3 end-3 size-3 border-e border-b border-white/45" />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5 lg:pe-16">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase tabular-nums">
                        {formatNumber(1, locale, 2)} // {copy.featuredTag}
                      </p>
                      <p className="mt-0.5 truncate text-base font-semibold text-white sm:text-lg">{lead.title}</p>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center border border-white/30 bg-black/45 text-white backdrop-blur-xs transition-transform duration-300 group-hover:scale-105 group-hover:border-amber-300/75">
                      <ArrowUpRightIcon size={16} className="rtl:-scale-x-100" />
                    </span>
                  </div>
                </div>
              </SmartLink>

              {/* Overlapping Elevated Spec Monolith */}
              <div className={cn(styles.prismFacetSurface, 'border-line-strong/85 relative z-10 min-w-0 border p-4 shadow-[var(--card-shadow)] sm:p-5 lg:col-span-6 lg:-ms-12 lg:my-4 lg:p-6')}>
                <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />

                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className={styles.indexNumeral}>{formatNumber(1, locale, 2)}</span>
                  <span aria-hidden="true" className="text-fg-subtle">
                    /
                  </span>
                  <span className="text-fg-subtle tracking-wider uppercase">{copy.badge}</span>
                </div>

                <h3 className={cn(styles.featuredHeading, 'text-fg mt-2 font-semibold break-words')}>
                  <SmartLink href={lead.href} className="hover:text-accent-text transition-colors duration-200 focus-visible:underline">
                    {lead.title}
                  </SmartLink>
                </h3>

                <p className="text-lead text-fg-muted mt-2 break-words sm:mt-2.5">{lead.summary}</p>

                {locale === 'fa' && leadMeta?.learnings.length ? (
                  <ul className="border-line/70 mt-3 space-y-1 border-t pt-3 text-xs leading-relaxed text-fg-muted sm:text-[0.82rem]" aria-label={copy.highlightsLabel}>
                    {leadMeta.learnings.map((item, idx) => (
                      <li key={item} className="flex items-baseline gap-2">
                        <span className={cn(styles.indexNumeral, 'shrink-0')}>{formatNumber(idx + 1, locale, 2)}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {leadContributors.length > 0 ? (
                  <p className="text-fg-muted mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                    <span className="text-fg-subtle">{copy.contributorLabel}:</span>
                    {leadContributors.map((member, mIdx) => (
                      <Fragment key={member.id}>
                        {mIdx > 0 ? <span aria-hidden="true">·</span> : null}
                        <SmartLink href={`/team/${encodeURIComponent(member.slug)}`} className="text-fg hover:text-accent-text font-semibold transition-colors">
                          {member.name}
                        </SmartLink>
                      </Fragment>
                    ))}
                  </p>
                ) : null}

                <div className="border-line/80 mt-3 border-t pt-3">
                  <ul className="text-fg-subtle flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium" aria-label={t.a11y.technologies}>
                    {lead.technologies.map((tech, techIdx) => (
                      <Fragment key={tech}>
                        {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                        <li dir="ltr">{tech}</li>
                      </Fragment>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <Button to={lead.href} size="md" withArrow className={cn(styles.gradientPrimaryBtn, 'md:h-10 md:px-4.5 md:text-sm')}>
                    {t.projects.explore}
                  </Button>
                  {leadMeta?.links.live ? (
                    <a
                      href={leadMeta.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        styles.gradientOutlineBtn,
                        'text-fg inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-transform active:scale-[0.98] sm:text-sm',
                      )}
                    >
                      <span>{copy.visitLive}</span>
                      <ArrowUpRightIcon size={14} className="text-accent-text rtl:-scale-x-100" />
                    </a>
                  ) : null}
                  {leadMeta?.links.repository ? (
                    <a
                      href={leadMeta.links.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.visitRepo}: ${lead.title}`}
                      className="text-fg-muted hover:text-fg inline-flex h-10 items-center gap-1.5 px-2 text-xs font-semibold transition-colors sm:text-sm"
                    >
                      <GithubIcon size={15} />
                      <span>{copy.visitRepo}</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary Alternating Exhibition Gallery (if additional projects exist) */}
          {moreProjects.length > 0 ? (
            <div className="border-line/80 border-t pt-6 sm:pt-7">
              <p className="text-fg-subtle mb-4 text-xs font-semibold tracking-wider uppercase">{copy.moreTitle}</p>
              <ul className="grid gap-5 md:grid-cols-2 lg:gap-6">
                {moreProjects.map((project, idx) => (
                  <li
                    key={project.id}
                    className={cn(
                      'group border-line/70 relative grid min-w-0 items-center gap-4 border-b pb-5 transition-colors hover:border-accent/60 sm:grid-cols-[0.9fr_1.1fr]',
                      idx % 2 === 1 && 'md:[&>*:first-child]:order-2',
                    )}
                  >
                    <div className="bg-surface-raised border-line relative aspect-[16/10] overflow-hidden border">
                      <CoverImage
                        src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
                        variant={project.cover}
                        loading="lazy"
                        sizes="(min-width: 768px) 24vw, 92vw"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className={styles.indexNumeral}>{formatNumber(idx + 2, locale, 2)}</span>
                      <h3 className="text-heading text-fg group-hover:text-accent-text mt-1 font-semibold break-words transition-colors">
                        <SmartLink href={project.href} className="after:absolute after:inset-0 after:content-['']">
                          {project.title}
                        </SmartLink>
                      </h3>
                      <p className="text-fg-muted mt-1 line-clamp-2 text-sm leading-relaxed">{project.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </Section>
  )
}
