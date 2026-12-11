import { Fragment, useId } from 'react'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { findProject, relatedProjects } from '../../../shared/data/selectors'
import { ArrowUpRightIcon, ChevronLeftIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import type { Project } from '../../../shared/types/content'
import styles from './ProjectDetailPage.module.css'

const detailCopy = {
  fa: {
    backToProjects: 'بازگشت به پروژه‌ها',
    category: 'نمونه‌کار',
    milestonesEyebrow: 'PROCESS',
    milestonesHeading: 'مراحل توسعه',
    creatorEyebrow: 'TEAM',
    creatorLabel: 'سازندگان',
    stackEyebrow: 'STACK',
    stackLabel: 'فناوری‌ها و برچسب‌ها',
    liveDemo: 'مشاهده نسخه آنلاین',
    sourceCode: 'کد منبع',
    memberProjects: 'پروژه‌ها',
    relatedHeading: 'پروژه‌های مرتبط',
    viewAllProjects: 'مشاهده همه پروژه‌ها',
  },
  en: {
    backToProjects: 'Back to projects',
    category: 'Selected Work',
    milestonesEyebrow: 'PROCESS',
    milestonesHeading: 'Development stages',
    creatorEyebrow: 'TEAM',
    creatorLabel: 'Contributors',
    stackEyebrow: 'STACK',
    stackLabel: 'Technologies & Tags',
    liveDemo: 'Live demo',
    sourceCode: 'Source code',
    memberProjects: 'Projects',
    relatedHeading: 'Related projects',
    viewAllProjects: 'View all projects',
  },
} as const

function formatHost(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

export function ProjectDetailView({ project }: { project: Project }) {
  const { locale, t } = useI18n()
  const english = locale === 'en'
  const copy = detailCopy[locale]
  const localized = t.content.projects[project.id]
  const title = localized?.title ?? project.title
  const summary = localized?.summary ?? project.summary
  const creators = members.filter((member) => project.memberIds.includes(member.id))
  const liveHost = formatHost(project.links.live)
  const repoHost = formatHost(project.links.repository)
  const related = relatedProjects(project, 3)
  const heroUid = useId().replace(/:/g, '')

  return (
    <article className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <meta name="description" content={summary} />

      {/* BAND 1: Full-Bleed Case-Study Hero Canvas */}
      <header className={styles.heroBand}>
        <div aria-hidden="true" className={styles.heroGridPattern} />
        <svg viewBox="0 0 1440 520" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={styles.heroVectors}>
          <defs>
            <linearGradient id={`${heroUid}-plane`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0.14" />
              <stop offset="1" stopColor="#f59a48" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <path d="M1140 -20 1410 470H870Z" fill={`url(#${heroUid}-plane)`} className={styles.vectorWarm} />
          <path d="M84 480 220 246 356 480Z" className={styles.vectorBlue} />
          <line x1="0" y1="430" x2="1440" y2="120" className={styles.vectorRule} />
        </svg>

        <div className={`${styles.heroInner} prism-container`}>
          <Link to="/projects" className={styles.backLink}>
            <ChevronLeftIcon size={16} className={styles.backIcon} />
            <span>{copy.backToProjects}</span>
          </Link>

          <div className={styles.heroSplit}>
            <div className={styles.heroCopy}>
              <div>
                <div className={styles.headerMeta}>
                  <span aria-hidden="true" className={styles.categoryDiamond} />
                  <span className={styles.categoryLabel}>{copy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr">{project.id}</span>
                </div>

                <h1 id="page-title" tabIndex={-1} dir="auto" className={styles.title} data-document-title={`${title} | PRISM4`}>
                  {title}
                </h1>

                <p dir="auto" className={styles.summary}>
                  {summary}
                </p>
              </div>

              <div className={styles.heroFooter}>
                <div className={styles.quickFacts}>
                  {creators.length > 0 && <span>{creators.map((creator) => (english ? t.content.team[creator.id]?.name : undefined) ?? creator.name).join(english ? ', ' : '، ')}</span>}
                  {creators.length > 0 && project.tags.length > 0 && <span aria-hidden="true">·</span>}
                  {project.tags.length > 0 && (
                    <span>
                      {formatNumber(project.tags.length, locale)} {english ? 'technologies' : 'فناوری'}
                    </span>
                  )}
                </div>

                {(project.links.live || project.links.repository) && (
                  <div className={styles.actionsRow}>
                    {project.links.live && (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={styles.primaryAction}>
                        <span>{copy.liveDemo}</span>
                        <ArrowUpRightIcon size={15} className={styles.externalIcon} />
                      </a>
                    )}

                    {project.links.repository && (
                      <a href={project.links.repository} target="_blank" rel="noopener noreferrer" className={project.links.live ? styles.secondaryAction : styles.primaryAction}>
                        <GithubIcon size={15} />
                        <span>{copy.sourceCode}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className={styles.viewportShell}>
              <div className={styles.viewportChrome}>
                <span className={styles.chromeFacet}>
                  <LayersIcon size={14} />
                  <span dir="ltr" className={styles.chromeHost}>
                    {liveHost ?? repoHost ?? project.id}
                  </span>
                </span>
              </div>

              <div className={styles.viewportMedia}>
                {project.image ? (
                  <img src={project.image.src} alt={project.image.alt} width={1200} height={750} loading="eager" fetchPriority="high" referrerPolicy="no-referrer" className={styles.viewportImage} />
                ) : (
                  <div className={styles.specimen}>
                    <div className={styles.specimenGrid} />
                    <div className={styles.specimenTop}>
                      <span className={styles.specimenMark}>
                        <span aria-hidden="true" className={styles.categoryDiamond} />
                        <span>PRISM4</span>
                      </span>
                      <span dir="ltr" className={styles.chromeHost}>
                        {project.id}
                      </span>
                    </div>
                    <div className={styles.specimenBottom}>
                      <span dir="auto" className={styles.specimenTitle}>
                        {title}
                      </span>
                      <div className={styles.specimenStack} dir="ltr">
                        {project.tags.slice(0, 6).map((tag, idx) => (
                          <Fragment key={tag}>
                            {idx > 0 ? <span aria-hidden="true">·</span> : null}
                            <span>{tag}</span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* BAND 2: Full-Width Case Study & Technical Dossier */}
      <div className={styles.caseBand}>
        <div className={`${styles.caseInner} prism-container`}>
          <div className={styles.bodyGrid}>
            {project.learnings.length > 0 && (
              <section className={styles.milestonesPanel} aria-labelledby="project-development-stages">
                <span className={styles.panelEyebrow}>{copy.milestonesEyebrow}</span>
                <h2 id="project-development-stages" className={styles.sectionHeading}>
                  {copy.milestonesHeading}
                </h2>
                <ol className={styles.milestonesList}>
                  {project.learnings.map((stage, index) => (
                    <li key={stage} className={styles.milestoneItem}>
                      <span className={styles.milestoneNumeral}>{formatNumber(index + 1, locale, 2)}</span>
                      <span dir="auto" className={styles.milestoneText}>
                        {stage}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <aside className={styles.sidebarStack} aria-label={english ? 'Project contributors and technologies' : 'اطلاعات تکمیلی پروژه'}>
              {creators.length > 0 && (
                <section className={styles.panel} aria-labelledby="project-creators-heading">
                  <span className={styles.panelEyebrow}>{copy.creatorEyebrow}</span>
                  <h2 id="project-creators-heading" className={styles.sectionHeading}>
                    {copy.creatorLabel}
                  </h2>
                  <ul className={styles.creatorsList}>
                    {creators.map((creator) => {
                      const creatorName = (english ? t.content.team[creator.id]?.name : undefined) ?? creator.name
                      const creatorRole = (english ? t.content.team[creator.id]?.role : undefined) ?? creator.role
                      const avatarSrc = creator.avatar?.thumbnail ?? creator.avatar?.src
                      return (
                        <li key={creator.id} className={styles.creatorCard}>
                          <Link to={`/team/${encodeURIComponent(creator.slug)}`} className={styles.creatorLink}>
                            {avatarSrc ? (
                              <img src={avatarSrc} alt="" width={40} height={40} loading="lazy" decoding="async" className={styles.creatorAvatar} />
                            ) : (
                              <Avatar name={creatorName} size={40} />
                            )}
                            <span className={styles.creatorInfo}>
                              <span className={styles.creatorName}>{creatorName}</span>
                              <span className={styles.creatorRole}>{creatorRole}</span>
                            </span>
                          </Link>
                          <Link to={`/projects?member=${encodeURIComponent(creator.slug)}`} className={styles.creatorProjectsLink}>
                            {copy.memberProjects}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )}

              {project.tags.length > 0 && (
                <section className={styles.panel} aria-labelledby="project-stack-heading">
                  <span className={styles.panelEyebrow}>{copy.stackEyebrow}</span>
                  <h2 id="project-stack-heading" className={styles.sectionHeading}>
                    {copy.stackLabel}
                  </h2>
                  <ul className={styles.techLinksGrid} aria-label={t.a11y.technologies}>
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Link to={`/projects?tag=${encodeURIComponent(tag)}`} dir="ltr" className={styles.techLink}>
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* BAND 3: Full-Bleed Related Projects Strip */}
      {related.length > 0 && (
        <section className={styles.relatedBand} aria-labelledby="related-projects-heading">
          <div className={`${styles.relatedInner} prism-container`}>
            <div className={styles.relatedHeader}>
              <h2 id="related-projects-heading" className={styles.relatedTitle}>
                {copy.relatedHeading}
              </h2>
              <Link to="/projects" className={styles.relatedAllLink}>
                {copy.viewAllProjects}
              </Link>
            </div>
            <ul className={styles.relatedGrid}>
              {related.map((item) => (
                <li key={item.id} className={styles.relatedItem}>
                  <ProjectCard project={item} members={members.filter((m) => item.memberIds.includes(m.id))} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}

export function ProjectPage() {
  const { id } = useParams()
  const item = findProject(id)
  return item ? <ProjectDetailView project={item} /> : <NotFoundPage />
}
