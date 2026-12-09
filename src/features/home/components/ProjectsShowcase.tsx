import { Fragment } from 'react'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { ArrowUpRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useProjects, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './ProjectsShowcase.module.css'

function formatHost(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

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
  const liveHost = formatHost(leadMeta?.links.live)

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className={cn('cv-auto isolate', sectionStyles.section)}>
      <div aria-hidden="true" className={sectionStyles.atmosphere} />
      <div aria-hidden="true" className={sectionStyles.dotGrid} />
      <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />

      <Reveal kind="clipReveal" className="min-w-0">
        <div className={sectionStyles.header}>
          <div className={sectionStyles.headerLead}>
            <p className={sectionStyles.eyebrow}>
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
            <h2 id="projects-title" className={sectionStyles.sectionTitle}>
              <span className="text-gradient">{t.projects.title}</span>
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

      {!lead ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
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
        </Reveal>
      ) : (
        <div>
          <Reveal delay={50} kind="prismRise" className="min-w-0">
            <div className={sectionStyles.featuredFrame}>
              <article className={sectionStyles.featuredCard}>
                {/* Visual Portfolio Stage */}
                <div className={sectionStyles.mediaStage}>
                  <SmartLink
                    href={lead.href}
                    aria-label={lead.title}
                    className={cn(sectionStyles.viewportShell, 'group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus-ring)')}
                  >
                    <div className={sectionStyles.viewportChrome}>
                      <span aria-hidden="true" className="flex items-center gap-1.5">
                        <span className="bg-fg-subtle/35 size-2 rounded-full" />
                        <span className="bg-fg-subtle/25 size-2 rounded-full" />
                        <span className="bg-fg-subtle/20 size-2 rounded-full" />
                      </span>
                      <span dir="ltr" className={sectionStyles.chromeHost}>
                        {liveHost ?? lead.id}
                      </span>
                    </div>

                    <div className={sectionStyles.viewportMedia}>
                      <CoverImage
                        src={lead.image ? { src: lead.image } : resolveImage('projects', lead.id)}
                        variant={lead.cover}
                        loading="lazy"
                        sizes="(min-width: 1024px) 46vw, 94vw"
                        className={sectionStyles.viewportImage}
                      />
                      <div aria-hidden="true" className={sectionStyles.viewportScrim} />
                      <span aria-hidden="true" className={sectionStyles.viewportActionIcon}>
                        <ArrowUpRightIcon size={16} className="rtl:-scale-x-100" />
                      </span>
                    </div>
                  </SmartLink>
                </div>

                {/* Editorial Portfolio Dossier */}
                <div className={sectionStyles.dossier}>
                  <div className={sectionStyles.dossierTop}>
                    <div className={sectionStyles.metaLine}>
                      <span className={styles.indexNumeral}>{formatNumber(1, locale, 2)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{copy.badge}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-accent-text">{copy.featuredTag}</span>
                    </div>

                    <h3 dir="auto" className={sectionStyles.projectTitle}>
                      <SmartLink href={lead.href} className="hover:text-accent-text transition-colors duration-200 focus-visible:underline">
                        {lead.title}
                      </SmartLink>
                    </h3>

                    <p dir="auto" className={sectionStyles.projectSummary}>
                      {lead.summary}
                    </p>

                    {locale === 'fa' && leadMeta?.learnings.length ? (
                      <ul className={sectionStyles.learningsList} aria-label={copy.highlightsLabel}>
                        {leadMeta.learnings.map((item, idx) => (
                          <li key={item} className={sectionStyles.learningItem}>
                            <span className={cn(styles.indexNumeral, 'shrink-0')}>{formatNumber(idx + 1, locale, 2)}</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className={sectionStyles.dossierBottom}>
                    <div className={sectionStyles.metaCluster}>
                      {leadContributors.length > 0 ? (
                        <p className={sectionStyles.contributorRow}>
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

                      <ul className={sectionStyles.techList} aria-label={t.a11y.technologies}>
                        {lead.technologies.map((tech, techIdx) => (
                          <Fragment key={tech}>
                            {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                            <li dir="ltr">{tech}</li>
                          </Fragment>
                        ))}
                      </ul>
                    </div>

                    <div className={sectionStyles.actionsRow}>
                      <Button to={lead.href} size="md" withArrow className={cn(styles.gradientPrimaryBtn, 'min-h-11 px-4 text-xs sm:min-h-10 sm:text-sm')}>
                        {t.projects.explore}
                      </Button>

                      {leadMeta?.links.live ? (
                        <a
                          href={leadMeta.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            styles.gradientOutlineBtn,
                            'text-fg inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-transform active:scale-[0.98] sm:min-h-10 sm:text-sm',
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
          </Reveal>

          {moreProjects.length > 0 ? (
            <div className={sectionStyles.moreSection}>
              <div className={sectionStyles.moreHeader}>
                <p className={sectionStyles.moreTitle}>{copy.moreTitle}</p>
                <span className={styles.indexNumeral}>
                  {formatNumber(2, locale, 2)}–{formatNumber(projects.length, locale, 2)}
                </span>
              </div>

              <ul className={sectionStyles.moreGrid} data-count={Math.min(moreProjects.length, 3)}>
                {moreProjects.map((project, idx) => (
                  <li key={project.id} className="min-w-0">
                    <article className={sectionStyles.moreCard}>
                      <div className={sectionStyles.moreThumb}>
                        <CoverImage
                          src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
                          variant={project.cover}
                          loading="lazy"
                          sizes="(min-width: 1024px) 28vw, (min-width: 768px) 44vw, 92vw"
                          className="size-full object-cover transition-transform duration-300"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className={styles.indexNumeral}>{formatNumber(idx + 2, locale, 2)}</span>
                          <ArrowUpRightIcon size={14} aria-hidden="true" className="text-accent-text rtl:-scale-x-100" />
                        </div>

                        <h3 dir="auto" className="text-fg mt-1 text-base font-semibold break-words">
                          <SmartLink href={project.href} className="hover:text-accent-text after:absolute after:inset-0 after:content-['']">
                            {project.title}
                          </SmartLink>
                        </h3>

                        <p dir="auto" className="text-fg-muted mt-1 line-clamp-2 text-sm leading-relaxed">
                          {project.summary}
                        </p>

                        {project.technologies.length > 0 ? (
                          <ul className="text-fg-subtle mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                            {project.technologies.slice(0, 4).map((tech, techIdx) => (
                              <Fragment key={tech}>
                                {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                                <li dir="ltr">{tech}</li>
                              </Fragment>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </article>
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
