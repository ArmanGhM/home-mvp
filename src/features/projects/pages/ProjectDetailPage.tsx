import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { members } from '../../../shared/data/members'
import { findProject } from '../../../shared/data/selectors'
import { ArrowUpRightIcon, ChevronLeftIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import type { Project } from '../../../shared/types/content'
import styles from './ProjectDetailPage.module.css'

const detailCopy = {
  fa: {
    backToProjects: 'بازگشت به پروژه ها',
    category: 'نمونه‌کار',
    milestonesHeading: 'مراحل توسعه',
    creatorLabel: 'سازنده',
    stackLabel: 'فناوری ها',
    liveDemo: 'مشاهده نسخه آنلاین',
    sourceCode: 'کد منبع',
  },
  en: {
    backToProjects: 'Back to projects',
    category: 'Selected Work',
    milestonesHeading: 'Development stages',
    creatorLabel: 'Creator',
    stackLabel: 'Technologies',
    liveDemo: 'Live demo',
    sourceCode: 'Source code',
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
  const copy = detailCopy[locale]
  const localized = t.content.projects[project.id]
  const title = localized?.title ?? project.title
  const summary = localized?.summary ?? project.summary
  const creators = members.filter((member) => project.memberIds.includes(member.id))
  const liveHost = formatHost(project.links.live)

  return (
    <article className={`prism-design ${styles.page}`} aria-labelledby="page-title">
      <Link to="/projects" className={styles.backLink}>
        <ChevronLeftIcon size={16} className={styles.backIcon} />
        <span>{copy.backToProjects}</span>
      </Link>

      <div className={styles.shellFrame}>
        <div className={styles.shell}>
          <div className={styles.mediaStage}>
            <div className={styles.viewportShell}>
              <div className={styles.viewportChrome}>
                <span className={styles.chromeFacet}>
                  <LayersIcon size={14} />
                  <span dir="ltr" className={styles.chromeHost}>
                    {liveHost ?? project.id}
                  </span>
                </span>
              </div>

              <div className={styles.viewportMedia}>
                <CoverImage
                  src={project.image ? { src: project.image.src } : resolveImage('projects', project.id)}
                  alt={project.image?.alt ?? title}
                  variant="board"
                  loading="eager"
                  sizes="(min-width: 900px) 44vw, 94vw"
                  className={styles.viewportImage}
                />
              </div>
            </div>
          </div>

          <div className={styles.content}>
            <div>
              <div className={styles.headerMeta}>
                <span aria-hidden="true" className={styles.categoryDiamond} />
                <span className={styles.categoryLabel}>{copy.category}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr">{project.id}</span>
              </div>

              <h1 id="page-title" tabIndex={-1} dir="auto" className={styles.title}>
                {title}
              </h1>

              <p dir="auto" className={styles.summary}>
                {summary}
              </p>

              {project.learnings.length > 0 ? (
                <section className={styles.milestonesSection} aria-labelledby="project-development-stages">
                  <h2 id="project-development-stages" className={styles.sectionHeading}>
                    {copy.milestonesHeading}
                  </h2>
                  <ol className={styles.milestonesList}>
                    {project.learnings.map((stage, index) => (
                      <li key={stage} className={styles.milestoneItem}>
                        <span className={styles.milestoneNumeral}>{formatNumber(index + 1, locale, 2)}</span>
                        <span aria-hidden="true" className={styles.milestoneDash}>
                          —
                        </span>
                        <span dir="auto" className={styles.milestoneText}>
                          {stage}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </div>

            <div className={styles.metaFooter}>
              {creators.length > 0 ? (
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>{copy.creatorLabel}:</span>
                  <div className={styles.contributorsList}>
                    {creators.map((creator, idx) => {
                      const creatorName = (locale === 'en' ? t.content.team[creator.id]?.name : undefined) ?? creator.name
                      return (
                        <Fragment key={creator.id}>
                          {idx > 0 ? <span aria-hidden="true">·</span> : null}
                          <Link to={`/team/${encodeURIComponent(creator.slug)}`} className={styles.contributorLink}>
                            <Avatar name={creatorName} size={24} />
                            <span>{creatorName}</span>
                          </Link>
                        </Fragment>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {project.tags.length > 0 ? (
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>{copy.stackLabel}:</span>
                  <ul className={styles.techList} aria-label={t.a11y.technologies}>
                    {project.tags.map((tag, tagIdx) => (
                      <Fragment key={tag}>
                        {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                        <li dir="ltr">{tag}</li>
                      </Fragment>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.links.live || project.links.repository ? (
                <div className={styles.actionsRow}>
                  {project.links.live ? (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={styles.primaryAction}>
                      <span>{copy.liveDemo}</span>
                      <ArrowUpRightIcon size={15} className={styles.externalIcon} />
                    </a>
                  ) : null}

                  {project.links.repository ? (
                    <a href={project.links.repository} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
                      <GithubIcon size={15} />
                      <span>{copy.sourceCode}</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectPage() {
  const { id } = useParams()
  const item = findProject(id)
  return item ? <ProjectDetailView project={item} /> : <NotFoundPage />
}
