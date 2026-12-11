import { Fragment } from 'react'
import { Link } from 'react-router'
import { ArrowUpRightIcon, GithubIcon, LayersIcon } from '../prism-design/components/icons'
import { useI18n } from '../prism-design/hooks/useI18n'
import { formatNumber } from '../prism-design/i18n'
import type { ProjectCardProps } from './card-contracts'
import styles from './ProjectCard.module.css'

const MAX_VISIBLE_TAGS = 5

function formatHost(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

interface ExtendedProjectCardProps extends ProjectCardProps {
  variant?: 'standard' | 'featured'
}

export function ProjectCard({ project, members, variant = 'standard' }: ExtendedProjectCardProps) {
  const { locale, t } = useI18n()
  const english = locale === 'en'
  const localized = t.content.projects[project.id]
  const title = localized?.title ?? project.title
  const summary = localized?.summary ?? project.summary
  const liveHost = formatHost(project.links.live)
  const visibleTags = project.tags.slice(0, variant === 'featured' ? 6 : MAX_VISIBLE_TAGS)
  const hiddenTagCount = Math.max(0, project.tags.length - visibleTags.length)
  const projectPath = `/projects/${encodeURIComponent(project.id)}`
  const isFeatured = variant === 'featured'

  return (
    <article className={isFeatured ? `${styles.card} ${styles.cardFeatured}` : styles.card}>
      <Link to={projectPath} tabIndex={-1} aria-hidden="true" className={styles.stageLink}>
        <div className={styles.viewportBar}>
          <span className={styles.chromeMeta}>
            <LayersIcon size={12} />
            <span dir="ltr" className={styles.chromeHost}>
              {liveHost ?? project.id}
            </span>
          </span>
          <ArrowUpRightIcon size={13} className={styles.chromeArrow} />
        </div>

        <div className={styles.mediaBox}>
          {project.image ? (
            <img src={project.image.src} alt={project.image.alt} width={1200} height={750} loading="lazy" decoding="async" referrerPolicy="no-referrer" className={styles.image} />
          ) : (
            <div className={styles.specimen}>
              <div className={styles.specimenGrid} />
              <div className={styles.specimenHeader}>
                <span className={styles.specimenBrand}>
                  <span className={styles.specimenDiamond} />
                  <span>PRISM4</span>
                </span>
                <span dir="ltr" className={styles.specimenSlug}>
                  {project.id}
                </span>
              </div>
              <div className={styles.specimenBody}>
                <span dir="auto" className={styles.specimenTitle}>
                  {title}
                </span>
                <div className={styles.specimenStack} dir="ltr">
                  {project.tags.slice(0, 4).map((tag, idx) => (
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
      </Link>

      <div className={styles.body}>
        <div className={styles.headerGroup}>
          <div className={styles.kickerRow}>
            <span className={styles.kickerAccent}>{project.links.live ? (english ? 'Live App' : 'نسخه آنلاین') : english ? 'Repository' : 'مخزن کد'}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{project.id}</span>
          </div>

          <h2 className={styles.title} dir="auto">
            <Link to={projectPath} className={styles.titleLink}>
              <span>{title}</span>
            </Link>
          </h2>

          <p className={styles.summary} dir="auto">
            {summary}
          </p>

          {isFeatured && project.learnings.length > 0 && (
            <ol className={styles.learningsPreview}>
              {project.learnings.slice(0, 2).map((stage, idx) => (
                <li key={stage} className={styles.learningLine}>
                  <span className={styles.learningNum}>{formatNumber(idx + 1, locale, 2)}</span>
                  <span dir="auto">{stage}</span>
                </li>
              ))}
            </ol>
          )}

          {project.tags.length > 0 && (
            <ul className={styles.tagsRow} aria-label={t.a11y.technologies}>
              {visibleTags.map((tag, idx) => (
                <Fragment key={tag}>
                  {idx > 0 ? (
                    <li aria-hidden="true" className={styles.tagSep}>
                      ·
                    </li>
                  ) : null}
                  <li dir="ltr">
                    <bdi>{tag}</bdi>
                  </li>
                </Fragment>
              ))}
              {hiddenTagCount > 0 && (
                <>
                  <li aria-hidden="true" className={styles.tagSep}>
                    ·
                  </li>
                  <li className={styles.tagOverflow} dir="ltr">
                    +{formatNumber(hiddenTagCount, locale)}
                  </li>
                </>
              )}
            </ul>
          )}
        </div>

        <footer className={styles.footer}>
          {members.length > 0 ? (
            <ul className={styles.membersList} aria-label={english ? 'Project contributors' : 'اعضای پروژه'}>
              {members.map((member) => {
                const displayName = (english ? t.content.team[member.id]?.name : undefined) ?? member.name
                const avatarSrc = member.avatar?.thumbnail ?? member.avatar?.src
                return (
                  <li key={member.id}>
                    <Link to={`/team/${encodeURIComponent(member.slug)}`} className={styles.memberLink}>
                      {avatarSrc ? (
                        <img src={avatarSrc} alt="" width={26} height={26} loading="lazy" decoding="async" className={styles.avatar} />
                      ) : (
                        <span aria-hidden="true" className={styles.avatarFallback}>
                          {displayName.slice(0, 1)}
                        </span>
                      )}
                      <span>{displayName}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <span />
          )}

          {(project.links.live || project.links.repository) && (
            <div className={styles.actions}>
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={english ? `Live demo: ${title}` : `مشاهده نسخه آنلاین: ${title}`}
                  title={english ? 'Live demo' : 'مشاهده نسخه آنلاین'}
                  className={styles.actionBtn}
                >
                  <ArrowUpRightIcon size={15} />
                </a>
              )}
              {project.links.repository && (
                <a
                  href={project.links.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={english ? `GitHub repository: ${title}` : `مخزن گیت‌هاب: ${title}`}
                  title={english ? 'GitHub repository' : 'مخزن گیت‌هاب'}
                  className={styles.actionBtn}
                >
                  <GithubIcon size={15} />
                </a>
              )}
            </div>
          )}
        </footer>
      </div>
    </article>
  )
}
