import { useId, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import teamHeroDesktop from '../../../assets/team/prism4-team-hero.webp'
import teamHeroMobile from '../../../assets/team/prism4-team-hero-mobile.webp'
import { MemberCard } from '../../../shared/components/MemberCard'
import { articleText } from '../../../shared/data/article-text'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember, teamOverviewFacts } from '../../../shared/data/team-contributions'
import { useEnglish } from '../../../shared/layouts/language'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import styles from './TeamPage.module.css'

export function TeamPage() {
  const english = useEnglish()
  const { t } = useI18n()
  const [selectedId, setSelectedId] = useState<string>(members[0]?.id ?? 'arman-gholamali')
  const panelId = useId()
  const lang = english ? 'en' : 'fa'
  const fmt = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR')

  const activeIndex = Math.max(
    0,
    members.findIndex((member) => member.id === selectedId),
  )
  const activeMember = members[activeIndex] ?? members[0]
  const activeLocalized = activeMember ? memberText(activeMember, english) : null
  const activeContrib = activeMember ? contributionForMember(activeMember.id) : undefined
  const activeProjects = activeMember ? projectsForMember(activeMember.id) : []
  const activeArticles = activeMember ? articlesForMember(activeMember.id) : []
  const activeResumeHref = activeMember?.resumePdf ? `${import.meta.env.BASE_URL}${activeMember.resumePdf}` : null

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (members.length === 0) return
    const nextKeys = english ? ['ArrowRight', 'ArrowDown'] : ['ArrowLeft', 'ArrowDown']
    const prevKeys = english ? ['ArrowLeft', 'ArrowUp'] : ['ArrowRight', 'ArrowUp']
    let nextIndex: number | null = null

    if (nextKeys.includes(event.key)) {
      nextIndex = (index + 1) % members.length
    } else if (prevKeys.includes(event.key)) {
      nextIndex = (index - 1 + members.length) % members.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = members.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const targetMember = members[nextIndex]
      if (targetMember) {
        setSelectedId(targetMember.id)
        document.getElementById(`team-tab-${targetMember.id}`)?.focus()
      }
    }
  }

  return (
    <div className={styles.page} lang={lang} dir={english ? 'ltr' : 'rtl'}>
      <meta
        name="description"
        content={
          english
            ? 'Meet the four PRISM4 frontend engineers—explore verified package ownership, project contributions, published articles, skills, and downloadable PDF resumes.'
            : 'با چهار مهندس فرانت‌اند تیم PRISM4 آشنا شوید؛ بررسی مالکیت پکیج‌ها، مشارکت واقعی در پروژه‌ها، مقاله‌های منتشرشده، مهارت‌ها و رزومه PDF هر عضو.'
        }
      />

      {/* Band 1: Full-width Studio Group Hero */}
      <section className={styles.heroBand} aria-labelledby="page-title">
        <div aria-hidden="true" className={styles.heroBackdrop}>
          <svg viewBox="0 0 1440 520" fill="none" preserveAspectRatio="none" className={styles.prismLines}>
            <path d="M1110 24 1390 420H830Z" className={styles.prismFacet} />
            <path d="M1110 86 1315 390H905Z" className={styles.prismFacetInner} />
            <circle cx="195" cy="128" r="165" className={styles.prismOrbit} strokeDasharray="4 8" />
          </svg>
        </div>

        <div className="prism-container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.eyebrowDiamond} />
                <span aria-hidden="true" className={styles.eyebrowRule} />
                <span>{english ? 'PRISM4 Engineering Collective' : 'استودیوی مهندسی PRISM4'}</span>
              </p>

              <h1 id="page-title" className={styles.title} tabIndex={-1} data-document-title={english ? 'Team | PRISM4' : 'اعضا | PRISM4'}>
                {english ? (
                  <>
                    A collaborative team of <span>developers</span> and <span>designers</span> behind PRISM4.
                  </>
                ) : (
                  <>
                    تیمی از <span>توسعه دهندگان</span> و <span>طراحان</span> در یک معماری مشترک.
                  </>
                )}
              </h1>

              <p className={styles.lead}>{teamOverviewFacts.teamSummary[lang]}</p>

              <dl className={styles.studioMetrics} aria-label={english ? 'Team structure overview' : 'ساختار کلی تیم'}>
                <div className={styles.metricItem}>
                  <dt>{english ? 'Core members' : 'عضو اصلی'}</dt>
                  <dd>{fmt.format(members.length)}</dd>
                </div>
                <div className={styles.metricItem}>
                  <dt>{english ? 'Feature packages' : 'بسته تخصصی'}</dt>
                  <dd>{english ? 'A – D' : 'A تا D'}</dd>
                </div>
                <div className={styles.metricItem}>
                  <dt>{english ? 'Interface modes' : 'زبان و پوسته'}</dt>
                  <dd>{english ? 'RTL · LTR · Dual' : 'فارسی و انگلیسی'}</dd>
                </div>
              </dl>

              <div className={styles.heroActions}>
                <a className={styles.primaryAction} href="#team-contributions">
                  <span>{english ? 'Explore member contributions' : 'بررسی نقش و مشارکت هر عضو'}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </a>
                <Link className={styles.secondaryAction} to="/projects">
                  <span>{english ? 'Explore team projects' : 'مشاهده پروژه های تیم'}</span>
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
                    className={styles.linkArrow}
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>

            <figure className={styles.heroVisual}>
              <div className={styles.heroMediaFrame}>
                <picture>
                  <source media="(max-width: 639px)" srcSet={teamHeroMobile} width={860} height={840} />
                  <img
                    className={styles.heroImage}
                    src={teamHeroDesktop}
                    alt={
                      english
                        ? 'Composite studio group portrait of the four PRISM4 engineers: Arman Gholamali, Armin Panahi, Sam Ghorbani, and Amirhossein Feizi.'
                        : 'تصویر گروهی استودیویی چهار عضو تیم PRISM4: آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی.'
                    }
                    width={1440}
                    height={760}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>

              <figcaption className={styles.heroCaptionRail} dir="ltr">
                {members.map((member) => {
                  const localized = memberText(member, english)
                  const contrib = contributionForMember(member.id)
                  const active = member.id === activeMember?.id
                  return (
                    <button
                      key={member.id}
                      type="button"
                      className={active ? `${styles.captionNode} ${styles.captionNodeActive}` : styles.captionNode}
                      onClick={() => {
                        setSelectedId(member.id)
                        document.getElementById('team-contributions')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }}
                    >
                      <span className={styles.captionPkg}>{contrib?.packageCode ?? '·'}</span>
                      <span className={styles.captionName} dir={english ? 'ltr' : 'rtl'}>
                        {localized.name}
                      </span>
                    </button>
                  )
                })}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Package Ownership & Verified Contribution Explorer */}
      {activeMember && activeLocalized && activeContrib && (
        <section id="team-contributions" className={styles.explorerBand} aria-labelledby="contributions-heading">
          <div className={styles.bandInner}>
            <header className={styles.sectionHeader}>
              <div>
                <p className={styles.eyebrow}>
                  <span aria-hidden="true" className={styles.eyebrowDiamond} />
                  <span aria-hidden="true" className={styles.eyebrowRule} />
                  <span>{english ? 'Verified Contributions & Ownership' : 'مالکیت بسته ها و مشارکت واقعی'}</span>
                </p>
                <h2 id="contributions-heading" className={styles.sectionTitle}>
                  {english ? 'Who built what across PRISM4' : 'هر عضو دقیقا چه بخشی را ساخته است'}
                </h2>
              </div>
              <p className={styles.sectionLead}>{teamOverviewFacts.collaborationModel[lang]}</p>
            </header>

            <div className={styles.selectorRail} role="tablist" aria-label={english ? 'Select a team member to inspect contributions' : 'انتخاب عضو تیم برای بررسی مشارکت'}>
              {members.map((member, index) => {
                const localized = memberText(member, english)
                const contrib = contributionForMember(member.id)
                const isSelected = member.id === activeMember.id
                return (
                  <button
                    key={member.id}
                    id={`team-tab-${member.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedId(member.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={isSelected ? `${styles.selectorTab} ${styles.selectorTabActive}` : styles.selectorTab}
                  >
                    <span className={styles.tabAvatarWrap}>
                      {member.avatar ? <img src={member.avatar.thumbnail ?? member.avatar.src} alt="" width={48} height={48} loading="lazy" decoding="async" className={styles.tabAvatar} /> : null}
                      <span className={styles.tabPkgCode}>{contrib?.packageCode}</span>
                    </span>
                    <span className={styles.tabMeta}>
                      <span className={styles.tabName}>{localized.name}</span>
                      <span className={styles.tabRole}>{localized.projectRole || localized.role}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div id={panelId} role="tabpanel" aria-labelledby={`team-tab-${activeMember.id}`} className={styles.dossierPanel}>
              <div className={styles.dossierIdentity}>
                <div className={styles.dossierHeader}>
                  {activeMember.avatar ? (
                    <img
                      src={activeMember.avatar.src}
                      alt={english ? `Portrait of ${activeLocalized.name}` : activeMember.avatar.alt}
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className={styles.dossierPortrait}
                    />
                  ) : null}
                  <div className={styles.dossierTitles}>
                    <p className={styles.packageLabel}>
                      <span aria-hidden="true" className={styles.packageSquare}>
                        {activeContrib.packageCode}
                      </span>
                      <span>{activeContrib.packageTitle[lang]}</span>
                    </p>
                    <h3 className={styles.dossierName}>{activeLocalized.name}</h3>
                    <p className={styles.dossierProfession}>{activeLocalized.role}</p>
                    {activeContrib.leadershipNote && <p className={styles.leadershipNote}>{activeContrib.leadershipNote[lang]}</p>}
                  </div>
                </div>

                <p className={styles.dossierSummary}>{activeContrib.studioSummary[lang]}</p>

                <dl className={styles.memberCounts}>
                  <div className={styles.countCell}>
                    <dt>{english ? 'Cataloged projects' : 'پروژه در کاتالوگ'}</dt>
                    <dd>{fmt.format(activeProjects.length)}</dd>
                  </div>
                  <div className={styles.countCell}>
                    <dt>{english ? 'Published articles' : 'مقاله منتشرشده'}</dt>
                    <dd>{fmt.format(activeArticles.length)}</dd>
                  </div>
                  <div className={styles.countCell}>
                    <dt>{english ? 'Core skills' : 'مهارت ثبت شده'}</dt>
                    <dd>{fmt.format(activeMember.skills.length)}</dd>
                  </div>
                </dl>

                <div className={styles.focusRow}>
                  <h4 className={styles.subLabel}>{english ? 'Primary focus areas' : 'حوزه های تمرکز اصلی'}</h4>
                  <ul className={styles.focusGrid}>
                    {activeContrib.focusAreas.map((focus) => (
                      <li key={focus.en} className={styles.focusItem}>
                        <span aria-hidden="true" className={styles.focusDot} />
                        <span>{focus[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.dossierActions}>
                  <Link to={`/team/${encodeURIComponent(activeMember.slug)}`} className={styles.profileCta}>
                    <span>{english ? `Open ${activeLocalized.name}'s full dossier` : `مشاهده پرونده کامل ${activeLocalized.name}`}</span>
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
                      className={styles.linkArrow}
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  {activeResumeHref && (
                    <a href={activeResumeHref} download className={styles.resumeGhostLink}>
                      {english ? 'Resume PDF' : 'رزومه PDF'}
                    </a>
                  )}
                </div>
              </div>

              <div className={styles.dossierEvidence}>
                <div className={styles.evidenceBlock}>
                  <h4 className={styles.evidenceHeading}>{english ? 'Confirmed responsibilities' : 'مسئولیت های تاییدشده'}</h4>
                  <div className={styles.respGroups}>
                    {activeContrib.confirmedResponsibilities.map((group) => (
                      <div key={group.category.en} className={styles.respGroup}>
                        <h5 className={styles.respCategory}>{group.category[lang]}</h5>
                        <ul className={styles.bulletList}>
                          {group.items.map((item) => (
                            <li key={item.en}>{item[lang]}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.evidenceColumns}>
                  <div className={styles.evidenceBlock}>
                    <h4 className={styles.evidenceHeading}>{english ? 'Verified deliverables' : 'خروجی های واقعی در مخزن'}</h4>
                    <ul className={styles.bulletList}>
                      {activeContrib.verifiedDeliverables.map((item) => (
                        <li key={item.en}>{item[lang]}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.evidenceBlock}>
                    <h4 className={styles.evidenceHeading}>{english ? 'Related projects & articles' : 'پروژه ها و مقاله های مرتبط'}</h4>
                    <ul className={styles.linkedArtifacts}>
                      {activeProjects.slice(0, 3).map((project) => {
                        const title = english ? (t.content.projects[project.id]?.title ?? project.title) : project.title
                        return (
                          <li key={project.id}>
                            <Link to={`/projects/${encodeURIComponent(project.id)}`} className={styles.artifactLink}>
                              <span className={styles.artifactType}>{english ? 'Project' : 'پروژه'}</span>
                              <span>{title}</span>
                            </Link>
                          </li>
                        )
                      })}
                      {activeArticles.slice(0, 2).map((article) => {
                        const localizedArticle = articleText(article, english)
                        return (
                          <li key={article.slug}>
                            <Link to={`/blog/${encodeURIComponent(article.slug)}`} className={styles.artifactLink}>
                              <span className={styles.artifactType}>{english ? 'Article' : 'مقاله'}</span>
                              <span>{localizedArticle.title}</span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                    {activeProjects.length > 3 && (
                      <Link to={`/projects?member=${encodeURIComponent(activeMember.slug)}`} className={styles.moreProjectsLink}>
                        {english ? `Filter all ${fmt.format(activeProjects.length)} projects by ${activeLocalized.name}` : `مشاهده هر ${fmt.format(activeProjects.length)} پروژه در بخش پروژه ها`}
                      </Link>
                    )}
                  </div>
                </div>

                <div className={styles.transparencyBox}>
                  <h4 className={styles.transparencyHeading}>{english ? 'Scope boundaries & undocumented areas' : 'مرزهای مسئولیت و موارد ثبت نشده'}</h4>
                  <ul className={styles.transparencyList}>
                    {activeContrib.unassignedOrUndocumented.map((item) => (
                      <li key={item.en}>{item[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Band 3: Full-Width Canonical Team Directory (preserves #team-members article contract) */}
      <section className={styles.directoryBand} aria-labelledby="directory-heading">
        <div className={styles.bandInner}>
          <header className={styles.directoryHeader}>
            <div>
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.eyebrowDiamond} />
                <span aria-hidden="true" className={styles.eyebrowRule} />
                <span>{english ? 'Full Member Profiles' : 'معرفی و پروفایل اعضا'}</span>
              </p>
              <h2 id="directory-heading" className={styles.sectionTitle}>
                {english ? 'Explore all four member resumes' : 'پروفایل کامل و رزومه چهار عضو'}
              </h2>
            </div>
            <p className={styles.sectionLead}>
              {english
                ? 'Open any member card below to inspect their complete timeline, projects, articles, and downloadable PDF resume.'
                : 'روی کارت هر عضو کلیک کنید تا سوابق کاری، تحصیلات، پروژه ها، مقالات و فایل رزومه او را ببینید.'}
            </p>
          </header>

          {members.length > 0 ? (
            <ul id="team-members" className={styles.grid} aria-label={english ? 'PRISM4 team members' : 'اعضای تیم PRISM4'}>
              {members.map((member) => (
                <li key={member.id}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.empty}>{english ? 'Team member records have not been added yet.' : 'اطلاعات اعضای تیم هنوز اضافه نشده است.'}</p>
          )}
        </div>
      </section>
    </div>
  )
}
