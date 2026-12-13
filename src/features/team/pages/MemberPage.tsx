import { Fragment } from 'react'
import { useParams } from 'react-router'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { LocaleLink } from '../../../shared/components/LocaleLink'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { localizeExperiences, memberText } from '../../../shared/data/member-text'
import { adjacentMembers, articlesForMember, findMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember } from '../../../shared/data/team-contributions'
import { useEnglish } from '../../../shared/layouts/language'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import styles from './MemberPage.module.css'

function formatDateRange(startDate: string, endDate: string | undefined, english: boolean): string | null {
  const start = startDate.trim()
  const end = endDate?.trim()
  if (!start && !end) return null
  if (start && end) return `${start} — ${end}`
  if (start) return `${start} — ${english ? 'Present' : 'تاکنون'}`
  return end ?? null
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join(' ')
}

export function MemberPage() {
  const english = useEnglish()
  const { t } = useI18n()
  const { slug } = useParams()
  const member = findMember(slug)

  if (!member) return <NotFoundPage />

  const lang = english ? 'en' : 'fa'
  const fmt = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR')
  const localized = memberText(member, english)
  const contrib = contributionForMember(member.id)
  const experience = localizeExperiences(member.experience, english)
  const education = localizeExperiences(member.education, english)
  const memberProjects = projectsForMember(member.id)
  const memberArticles = articlesForMember(member.id)
  const { previous, next } = adjacentMembers(member)
  const prevLocalized = previous ? memberText(previous, english) : null
  const nextLocalized = next ? memberText(next, english) : null
  const resumeHref = member.resumePdf ? `${import.meta.env.BASE_URL}${member.resumePdf}` : null
  const articleCount = fmt.format(memberArticles.length)
  const projectCount = fmt.format(memberProjects.length)

  const englishName = memberText(member, true).name

  return (
    <article className={styles.page} aria-labelledby="page-title" lang={lang} dir={english ? 'ltr' : 'rtl'}>
      <div aria-hidden="true" className={styles.backdrop}>
        <svg viewBox="0 0 1440 320" fill="none" preserveAspectRatio="none" className={styles.prismLines}>
          <path d="M1160 12 1380 270H940Z" className={styles.prismFacet} />
        </svg>
      </div>

      <div className="prism-container">
        <div className={styles.topBar}>
          <LocaleLink to="/team" className={styles.backLink}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={styles.backIcon}
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>{english ? 'Back to team' : 'بازگشت به اعضا'}</span>
          </LocaleLink>

          {contrib && (
            <p className={styles.topPackageTag}>
              <span className={styles.packageCode}>{contrib.packageCode}</span>
              <span>{contrib.packageTitle[lang]}</span>
            </p>
          )}
        </div>

        {/* Editorial Profile & Resume Masthead — compact, proportionate portrait paired beside bio, metrics & PDF action */}
        <header className={styles.mastheadFrame}>
          <div className={styles.masthead}>
            <div className={styles.mastheadLead}>
              <div className={styles.portraitWrap}>
                {member.avatar ? (
                  <img
                    className={styles.portrait}
                    src={member.avatar.src}
                    alt={english ? `Portrait of ${localized.name}` : member.avatar.alt}
                    width={600}
                    height={720}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                ) : (
                  <span className={styles.portraitFallback} aria-hidden="true">
                    {getInitials(localized.name)}
                  </span>
                )}
              </div>

              <div className={styles.mastheadIdentity}>
                <div className={styles.roleBadges}>
                  {localized.projectRole && (
                    <p className={styles.projectRole}>
                      <span aria-hidden="true" className={styles.roleDiamond} />
                      <span>{localized.projectRole}</span>
                    </p>
                  )}
                  {contrib?.leadershipNote && <p className={styles.leadershipNote}>{contrib.leadershipNote[lang]}</p>}
                </div>

                <h1 id="page-title" className={styles.name} tabIndex={-1} data-document-title={`${localized.name} | PRISM4`}>
                  {localized.name}
                </h1>
                {!english && (
                  <p className={styles.latinName} lang="en" dir="ltr">
                    {englishName}
                  </p>
                )}

                <p className={styles.role}>{localized.role}</p>
                <p className={styles.bio}>{localized.bio}</p>
              </div>
            </div>

            <aside className={styles.mastheadSide} aria-label={english ? 'Resume download and contact links' : 'دانلود رزومه و راه های ارتباطی'}>
              <dl className={styles.sidebarMetrics}>
                <div className={styles.sidebarMetric}>
                  <dt>{english ? 'Projects' : 'پروژه'}</dt>
                  <dd>{projectCount}</dd>
                </div>
                <div className={styles.sidebarMetric}>
                  <dt>{english ? 'Articles' : 'مقاله'}</dt>
                  <dd>{articleCount}</dd>
                </div>
                <div className={styles.sidebarMetric}>
                  <dt>{english ? 'Skills' : 'مهارت'}</dt>
                  <dd>{fmt.format(member.skills.length)}</dd>
                </div>
              </dl>

              {resumeHref && (
                <a href={resumeHref} download className={styles.resumeButton} aria-label={english ? `Download PDF resume for ${localized.name}` : `دانلود رزومه پی دی اف ${localized.name}`}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="M7 10l5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                  <span>{english ? 'Download Resume (PDF)' : 'دریافت رزومه (PDF)'}</span>
                </a>
              )}

              {(member.links.github || member.links.linkedin || member.links.email) && (
                <ul className={styles.linksList} aria-label={english ? 'Connect' : 'راه‌های ارتباطی'}>
                  {member.links.github && (
                    <li>
                      <a href={member.links.github} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c.1-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8 0-1.5-.5-2.7-1.4-3.7.1-.4.6-1.8-.1-3.6 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.5 1.4 4.3 1.8 4.3 1.8c-.7 1.8-.2 3.2-.1 3.6C3.3 6.4 2.8 7.6 2.8 9.1c0 5.3 3.2 6.5 6.2 6.8-.4.4-.9 1.1-.9 2.2V22" />
                        </svg>
                        <span>GitHub</span>
                        <span className={styles.externalArrow} aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  )}
                  {member.links.linkedin && (
                    <li>
                      <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="9" width="4" height="12" rx="1" />
                          <circle cx="5" cy="4" r="2" />
                          <path d="M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7z" />
                        </svg>
                        <span>LinkedIn</span>
                        <span className={styles.externalArrow} aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  )}
                  {member.links.email && (
                    <li className={styles.emailLinkItem}>
                      <a href={`mailto:${member.links.email}`} className={styles.externalLink}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </svg>
                        <span dir="ltr" className={styles.emailAddress}>
                          {member.links.email}
                        </span>
                      </a>
                    </li>
                  )}
                </ul>
              )}
            </aside>
          </div>
        </header>

        {/* Balanced Two-Column Editorial Resume Workspace */}
        <div className={styles.dossierGrid}>
          <div className={styles.primaryCol}>
            {contrib && (
              <section className={styles.section} aria-labelledby="member-contributions">
                <div className={styles.sectionHeaderRow}>
                  <h2 id="member-contributions" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'PRISM4 Responsibilities & Verified Deliverables' : 'مسئولیت‌ها و مشارکت تاییدشده در PRISM4'}</span>
                  </h2>
                  <span className={styles.sectionCount}>{contrib.packageTitle[lang]}</span>
                </div>

                <p className={styles.studioParagraph}>{contrib.studioSummary[lang]}</p>

                <div className={styles.respGrid}>
                  {contrib.confirmedResponsibilities.map((group) => (
                    <div key={group.category.en} className={styles.respBlock}>
                      <h3 className={styles.respTitle}>{group.category[lang]}</h3>
                      <ul className={styles.respList}>
                        {group.items.map((item) => (
                          <li key={item.en}>{item[lang]}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className={styles.deliverablesWrap}>
                  <h3 className={styles.subSectionTitle}>{english ? 'Verified deliverables in repository' : 'خروجی‌های واقعی در مخزن پروژه'}</h3>
                  <ul className={styles.deliverablesGrid}>
                    {contrib.verifiedDeliverables.map((item) => (
                      <li key={item.en} className={styles.deliverableItem}>
                        <span aria-hidden="true" className={styles.deliverableDot} />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {experience.length > 0 && (
              <Reveal kind="fadeUp">
                <section className={styles.section} aria-labelledby="member-experience">
                  <h2 id="member-experience" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'Experience' : 'سوابق کاری'}</span>
                  </h2>
                  <ol className={styles.timeline}>
                    {experience.map((item, idx) => {
                      const range = formatDateRange(item.startDate, item.endDate, english)
                      return (
                        <li key={`${item.title}-${item.organization}-${idx}`} className={styles.timelineItem}>
                          <span aria-hidden="true" className={styles.timelineNode} />
                          <div className={styles.timelineHeader}>
                            <h3 className={styles.timelineTitle}>{item.title}</h3>
                            {range && <span className={styles.timelineDate}>{range}</span>}
                          </div>
                          <p className={styles.timelineOrg}>{item.organization}</p>
                          {item.description && <p className={styles.timelineDesc}>{item.description}</p>}
                        </li>
                      )
                    })}
                  </ol>
                </section>
              </Reveal>
            )}

            {memberProjects.length > 0 && (
              <section className={styles.section} aria-labelledby="member-projects">
                <div className={styles.sectionHeaderRow}>
                  <h2 id="member-projects" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'Projects' : 'پروژه‌ها'}</span>
                  </h2>
                  <LocaleLink to={`/projects?member=${encodeURIComponent(member.slug)}`} className={styles.filterProjectsLink}>
                    {english ? `Filter all ${projectCount} projects` : `مشاهده ${projectCount} پروژه در کاتالوگ`}
                  </LocaleLink>
                </div>

                <div className={styles.projectsList}>
                  {memberProjects.map((project) => {
                    const localizedProject = english ? t.content.projects[project.id] : undefined
                    const title = localizedProject?.title ?? project.title
                    const summary = localizedProject?.summary ?? project.summary
                    return (
                      <div key={project.id} className={styles.projectCard}>
                        <div className={styles.projectTop}>
                          <h3 className={styles.projectTitle}>
                            <LocaleLink to={`/projects/${encodeURIComponent(project.id)}`}>{title}</LocaleLink>
                          </h3>
                          <LocaleLink to={`/projects/${encodeURIComponent(project.id)}`} className={styles.projectDetailLink}>
                            {english ? 'View project' : 'مشاهده پروژه'}
                          </LocaleLink>
                        </div>
                        <p className={styles.projectSummary}>{summary}</p>
                        {project.tags.length > 0 && (
                          <ul className={styles.projectTags} aria-label={t.a11y.technologies}>
                            {project.tags.slice(0, 4).map((tag, index) => (
                              <Fragment key={tag}>
                                {index > 0 && <li aria-hidden="true">·</li>}
                                <li dir="ltr">{tag}</li>
                              </Fragment>
                            ))}
                            {project.tags.length > 4 && (
                              <>
                                <li aria-hidden="true">·</li>
                                <li dir="ltr">+{project.tags.length - 4}</li>
                              </>
                            )}
                          </ul>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </div>

          <div className={styles.secondaryCol}>
            {education.length > 0 && (
              <Reveal kind="fadeUp">
                <section className={styles.section} aria-labelledby="member-education">
                  <h2 id="member-education" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'Education' : 'تحصیلات'}</span>
                  </h2>
                  <ol className={styles.timeline}>
                    {education.map((item, idx) => {
                      const range = formatDateRange(item.startDate, item.endDate, english)
                      return (
                        <li key={`${item.title}-${item.organization}-${idx}`} className={styles.timelineItem}>
                          <span aria-hidden="true" className={styles.timelineNode} />
                          <div className={styles.timelineHeader}>
                            <h3 className={styles.timelineTitle}>{item.title}</h3>
                            {range && <span className={styles.timelineDate}>{range}</span>}
                          </div>
                          <p className={styles.timelineOrg}>{item.organization}</p>
                          {item.description && <p className={styles.timelineDesc}>{item.description}</p>}
                        </li>
                      )
                    })}
                  </ol>
                </section>
              </Reveal>
            )}

            {member.skills.length > 0 && (
              <Reveal kind="fadeUp">
                <section className={styles.section} aria-labelledby="member-skills">
                  <h2 id="member-skills" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'Skills & Technologies' : 'مهارت‌ها و فناوری‌ها'}</span>
                  </h2>
                  <ul className={styles.skillsList}>
                    {member.skills.map((skill) => (
                      <li key={skill} dir="ltr" className={styles.skillItem}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            {memberArticles.length > 0 && (
              <section className={styles.section} aria-labelledby="member-articles">
                <div className={styles.sectionHeaderRow}>
                  <h2 id="member-articles" className={styles.sectionTitle}>
                    <span aria-hidden="true" className={styles.sectionMarker} />
                    <span>{english ? 'Published Articles' : 'مقاله‌های منتشرشده'}</span>
                  </h2>
                  <span className={styles.sectionCount}>
                    {articleCount} {english ? (memberArticles.length === 1 ? 'article' : 'articles') : 'مقاله'}
                  </span>
                </div>
                <div className={styles.articlesGrid}>
                  {memberArticles.map((article) => (
                    <ArticleCard key={article.slug} article={article} author={member} />
                  ))}
                </div>
              </section>
            )}

            {contrib && (
              <section className={styles.transparencySection} aria-labelledby="member-boundaries">
                <h2 id="member-boundaries" className={styles.transparencyTitle}>
                  {english ? 'Scope boundaries & undocumented areas' : 'محدوده واگذارنشده یا ثبت‌نشده در سوابق'}
                </h2>
                <ul className={styles.transparencyList}>
                  {contrib.unassignedOrUndocumented.map((item) => (
                    <li key={item.en}>{item[lang]}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {(previous || next) && (
          <Reveal kind="fadeUp">
            <nav className={styles.memberNav} aria-label={english ? 'Other team members' : 'سایر اعضای تیم'}>
              {previous && prevLocalized ? (
                <LocaleLink to={`/team/${encodeURIComponent(previous.slug)}`} className={styles.navCard}>
                  <span className={styles.navLabel}>
                    <span aria-hidden="true">{english ? '←' : '→'}</span>
                    <span>{english ? 'Previous member' : 'عضو قبلی'}</span>
                  </span>
                  <span className={styles.navIdentity}>
                    {previous.avatar && <img src={previous.avatar.thumbnail ?? previous.avatar.src} alt="" width={36} height={36} loading="lazy" decoding="async" />}
                    <span className={styles.navName}>{prevLocalized.name}</span>
                  </span>
                </LocaleLink>
              ) : (
                <span />
              )}

              {next && nextLocalized ? (
                <LocaleLink to={`/team/${encodeURIComponent(next.slug)}`} className={`${styles.navCard} ${styles.navCardEnd}`}>
                  <span className={styles.navLabel}>
                    <span>{english ? 'Next member' : 'عضو بعدی'}</span>
                    <span aria-hidden="true">{english ? '→' : '←'}</span>
                  </span>
                  <span className={styles.navIdentity}>
                    {next.avatar && <img src={next.avatar.thumbnail ?? next.avatar.src} alt="" width={36} height={36} loading="lazy" decoding="async" />}
                    <span className={styles.navName}>{nextLocalized.name}</span>
                  </span>
                </LocaleLink>
              ) : (
                <span />
              )}
            </nav>
          </Reveal>
        )}
      </div>
    </article>
  )
}
