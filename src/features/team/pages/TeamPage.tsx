import { useId, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { MemberCard } from '../../../shared/components/MemberCard'
import { articleText } from '../../../shared/data/article-text'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember, teamOverviewFacts } from '../../../shared/data/team-contributions'
import { useEnglish } from '../../../shared/layouts/language'
import teamGroupHeroMobile from '../../../assets/team/prism4-team-hero-mobile.webp'
import teamGroupHeroDesktop from '../../../assets/team/prism4-team-hero.webp'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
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

      {/* Band 1: Full-width Studio Group Hero — Geometric & Human-Centered Composition */}
      <section className={styles.heroBand} aria-labelledby="page-title">
        <div aria-hidden="true" className={styles.heroBackdrop}>
          <svg viewBox="0 0 1440 620" fill="none" preserveAspectRatio="xMidYMid slice" className={styles.prismLines}>
            <defs>
              <linearGradient id={`${panelId}-tri-warm`} x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0" stopColor="#ff6a14" stopOpacity="0.18" />
                <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.06" />
                <stop offset="1" stopColor="#ff6a14" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${panelId}-tri-cool`} x1="0.8" y1="0" x2="0.2" y2="1">
                <stop offset="0" stopColor="#3b82f6" stopOpacity="0.12" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${panelId}-edge`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff944d" stopOpacity="0.45" />
                <stop offset="0.6" stopColor="#f59a48" stopOpacity="0.18" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            {/* Primary PRISM4 Apex & Facet Layers behind portrait group */}
            <path d="M1040 -40 1420 580H660Z" fill={`url(#${panelId}-tri-warm)`} />
            <path d="M1040 -40 1420 580H660Z" className={styles.prismFacet} />
            <g className="prism-ambient-float">
              <path d="M1040 48 1330 535H750Z" className={styles.prismFacetInner} />
              <path d="M1190 40 1455 470H925Z" fill={`url(#${panelId}-tri-cool)`} className={styles.prismCoolFacet} />
            </g>

            {/* Subtle Human-Scale Studio Arc & Editorial Crosshairs */}
            <circle cx="1040" cy="310" r="245" className={styles.prismOrbit} strokeDasharray="5 9" />
            <path d="M148 530 278 304 408 530Z" className={styles.prismFacetInner} />
            <line x1="0" y1="530" x2="1440" y2="530" className={styles.prismDatum} />
            <line x1="640" y1="0" x2="1180" y2="620" stroke={`url(#${panelId}-edge)`} strokeWidth="0.9" />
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
              <div className={styles.heroStage} data-testid="team-hero-stage">
                <span aria-hidden="true" className={styles.heroStageApex} />
                <span aria-hidden="true" className={styles.heroStageGlowWarm} />
                <span aria-hidden="true" className={styles.heroStageGlowCool} />
                <svg viewBox="0 0 688 384" fill="none" aria-hidden="true" className={styles.heroStageFrameSvg}>
                  <path d="M344 10 662 368H26Z" stroke="var(--accent)" strokeOpacity="0.34" strokeWidth="1.15" />
                  <path d="M344 54 590 352H98Z" stroke="#f59a48" strokeOpacity="0.24" strokeWidth="0.95" />
                  <line x1="16" y1="368" x2="672" y2="368" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1" />
                </svg>

                <div className={styles.heroGroupFrame}>
                  <picture className={styles.heroGroupPicture}>
                    <source media="(max-width: 639px)" srcSet={teamGroupHeroMobile} />
                    <img
                      src={teamGroupHeroDesktop}
                      alt={
                        english
                          ? 'PRISM4 engineering team studio portrait: Arman Gholamali, Armin Panahi, Sam Ghorbani, and Amirhossein Feizi in coordinated amber studio attire'
                          : 'پرتره گروهی اعضای تیم مهندسی PRISM4 در استودیو: آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی'
                      }
                      width={1376}
                      height={768}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className={styles.heroGroupImg}
                    />
                  </picture>
                  <span aria-hidden="true" className={styles.heroGroupScrim} />
                </div>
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
                      {member.avatar ? <img src={member.avatar.src} alt="" width={600} height={720} loading="eager" decoding="async" className={styles.tabAvatar} /> : null}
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

            <LazyMotion features={motionFeatures}>
              <MotionConfig reducedMotion="user">
                <m.div
                  key={activeMember.id}
                  id={panelId}
                  role="tabpanel"
                  aria-labelledby={`team-tab-${activeMember.id}`}
                  initial={{ opacity: 0.72, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }}
                  className={styles.dossierPanel}
                >
                  <div className={styles.dossierIdentity}>
                    <div className={styles.dossierHeader}>
                      {activeMember.avatar ? (
                        <div className={styles.dossierPortraitWrap}>
                          <img
                            src={activeMember.avatar.src}
                            alt={english ? `Portrait of ${activeLocalized.name}` : activeMember.avatar.alt}
                            width={600}
                            height={720}
                            loading="eager"
                            decoding="async"
                            className={styles.dossierPortrait}
                          />
                        </div>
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
                </m.div>
              </MotionConfig>
            </LazyMotion>
          </div>
        </section>
      )}

      {/* Band 3: Full-Width Canonical Team Directory (preserves #team-members article contract) */}
      <section className={styles.directoryBand} aria-labelledby="directory-heading">
        <div className={styles.bandInner}>
          <Reveal kind="fadeUp">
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
          </Reveal>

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
