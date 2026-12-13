import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { ProjectSpecimenMotif } from '../../../shared/components/ProjectSpecimenMotif'
import { articleReadingMinutes, articleText } from '../../../shared/data/article-text'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { getProjectDossier } from '../../../shared/data/project-details'
import { resolveProjectLinks } from '../../../shared/data/project-links'
import { projectText } from '../../../shared/data/project-text'
import { findProject, relatedArticlesForProject, relatedProjects } from '../../../shared/data/selectors'
import { contributionForMember } from '../../../shared/data/team-contributions'
import { ArrowUpRightIcon, CheckIcon, ChevronLeftIcon, CloseIcon, CodeIcon, CompassIcon, GithubIcon, LayersIcon, UsersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import type { Project } from '../../../shared/types/content'
import styles from './ProjectDetailPage.module.css'

const detailCopy = {
  fa: {
    backToProjects: 'بازگشت به پروژه‌ها',
    liveDemo: 'مشاهده نسخه آنلاین',
    sourceCode: 'کد منبع در GitHub',
    inspectPreview: 'بزرگ‌نمایی پیش‌نمایش',
    closePreview: 'بستن پیش‌نمایش تصویر',
    statusLabel: 'وضعیت انتشار',
    contributorsLabel: 'سازندگان',
    stackCountLabel: 'پشته فنی',
    visualBadgeScreenshot: 'تصویر ثبت‌شده از پروژه',
    visualBadgeSpecimen: 'نمای مهندسی PRISM4',
    indexHeading: 'بخش‌های پرونده پروژه',
    navOverview: 'معرفی و هدف',
    navFeatures: 'امکانات کلیدی',
    navStack: 'فناوری‌ها و ابزارها',
    navImplementation: 'جزئیات پیاده‌سازی',
    navContributors: 'سازندگان و نقش‌ها',
    navMetadata: 'لینک‌ها و شناسنامه',
    overviewEyebrow: 'معرفی و هدف پروژه',
    overviewHeading: 'چرا و برای چه نیازی ساخته شده است',
    purposeTitle: 'مسئله و نیاز اصلی',
    audienceTitle: 'مخاطبان و کاربرد واقعی',
    highlightLabel: 'نقطه تمایز و تمرکز طراحی',
    featuresEyebrow: 'قابلیت‌ها و عملکرد',
    featuresHeading: 'امکانات کلیدی و بخش‌های اصلی',
    stackEyebrow: 'فناوری‌ها و ابزارها',
    stackHeading: 'نقش هر فناوری در پیاده‌سازی پروژه',
    stackLead: 'کلیک روی هر برچسب، سایر پروژه‌های تیم با همان فناوری را در صفحه پروژه‌ها فیلتر می‌کند.',
    stackColTool: 'ابزار / فناوری',
    stackColRole: 'کاربرد و نقش در این پروژه',
    stackFilterAction: 'فیلتر پروژه‌ها',
    implEyebrow: 'معماری و مهندسی',
    implHeading: 'جزئیات فنی و ساختار پیاده‌سازی',
    implArchTitle: 'ساختار و معماری پروژه',
    implDataTitle: 'داده‌ها، مسیریابی و جریان تعامل',
    implUiTitle: 'رابط کاربری و محدودیت‌های مستند',
    creatorsEyebrow: 'تیم و مسئولیت‌ها',
    creatorsHeading: 'سازندگان و نقش هر عضو در این پروژه',
    viewProfile: 'پروفایل کامل',
    memberProjects: 'پروژه‌های این عضو',
    metadataEyebrow: 'شناسنامه و مستندات',
    metadataHeading: 'اطلاعات تکمیلی، لینک‌ها و محدودیت‌های ثبت‌شده',
    metaCategory: 'دسته‌بندی',
    metaDelivery: 'وضعیت دسترسی',
    metaVisual: 'پوشش بصری',
    metaVisualScreenshot: 'دارای اسکرین‌شات بهینه‌شده WebP در مخزن پروژه',
    metaVisualSpecimen: 'نمای شماتیک PRISM4 (بدون اسکرین‌شات ثابت در مخزن)',
    metaLive: 'نسخه آنلاین',
    metaRepo: 'مخزن کد',
    metaNoLive: 'پیش‌نمایش آنلاین در داده‌های پروژه ثبت نشده است',
    metaNoRepo: 'مخزن کد عمومی در داده‌های پروژه ثبت نشده است',
    sourceTransparencyTitle: 'شفافیت داده‌ها و موارد ثبت‌نشده',
    relatedHeading: 'پروژه‌های مرتبط',
    viewAllProjects: 'مشاهده همه پروژه‌ها',
    relatedArticlesHeading: 'مقاله‌های فنی مرتبط در وبلاگ PRISM4',
    viewAllArticles: 'مشاهده همه مقاله‌ها',
  },
  en: {
    backToProjects: 'Back to projects',
    liveDemo: 'Live demo',
    sourceCode: 'Source on GitHub',
    inspectPreview: 'Inspect full preview',
    closePreview: 'Close image preview',
    statusLabel: 'Delivery Status',
    contributorsLabel: 'Contributors',
    stackCountLabel: 'Verified Stack',
    visualBadgeScreenshot: 'Verified Screenshot Asset',
    visualBadgeSpecimen: 'PRISM4 Schematic View',
    indexHeading: 'Dossier Sections',
    navOverview: 'Overview & Purpose',
    navFeatures: 'Key Features',
    navStack: 'Stack Explained',
    navImplementation: 'Implementation',
    navContributors: 'Contributors & Roles',
    navMetadata: 'Links & Metadata',
    overviewEyebrow: 'Overview & Purpose',
    overviewHeading: 'Why this project exists and what it solves',
    purposeTitle: 'Problem & Need Addressed',
    audienceTitle: 'Target Audience & Use Case',
    highlightLabel: 'Distinctive Engineering Focus',
    featuresEyebrow: 'Features & Functionality',
    featuresHeading: 'Primary capabilities & workflows',
    stackEyebrow: 'Technologies & Tools',
    stackHeading: 'How every technology is used in this project',
    stackLead: 'Selecting any technology opens the Projects catalog filtered to all matching team builds.',
    stackColTool: 'Technology / Tool',
    stackColRole: 'Role & Usage in This Project',
    stackFilterAction: 'Filter',
    implEyebrow: 'Implementation & Architecture',
    implHeading: 'Technical structure and verified build details',
    implArchTitle: 'Architecture & Structure',
    implDataTitle: 'Data, Routing & Interaction',
    implUiTitle: 'Interface & Documented Scope',
    creatorsEyebrow: 'Contributors & Roles',
    creatorsHeading: 'Team members and project-specific responsibilities',
    viewProfile: 'Member profile',
    memberProjects: 'Member projects',
    metadataEyebrow: 'Links & Metadata',
    metadataHeading: 'Verified references, status, and scope notes',
    metaCategory: 'Category',
    metaDelivery: 'Delivery Status',
    metaVisual: 'Visual Asset Coverage',
    metaVisualScreenshot: 'Repository WebP screenshot verified',
    metaVisualSpecimen: 'Architectural specimen rendered (no static screenshot stored)',
    metaLive: 'Live Demo',
    metaRepo: 'Source Repository',
    metaNoLive: 'No live deployment URL recorded in repository data',
    metaNoRepo: 'No public repository link recorded in repository data',
    sourceTransparencyTitle: 'Recorded Scope & Missing Source Artifacts',
    relatedHeading: 'Related projects',
    viewAllProjects: 'View all projects',
    relatedArticlesHeading: 'Related engineering articles',
    viewAllArticles: 'View all articles',
  },
} as const

function ExpandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 2.5H2.5V6M10 2.5h3.5V6M6 13.5H2.5V10M10 13.5h3.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProjectDetailView({ project }: { project: Project }) {
  const { locale, t } = useI18n()
  const english = locale === 'en'
  const copy = detailCopy[locale]
  const fallbackLocalized = projectText(project, english)
  const localized = t.content.projects[project.id]
  const title = localized?.title ?? fallbackLocalized.title
  const summary = localized?.summary ?? fallbackLocalized.summary
  const imageAlt = fallbackLocalized.alt
  const dossier = getProjectDossier(project)
  const creators = members.filter((member) => project.memberIds.includes(member.id))
  const { liveUrl, repoUrl, liveHost, repoHost } = resolveProjectLinks(project.links)
  const related = relatedProjects(project, 3)
  const relatedArticles = relatedArticlesForProject(project, 2)
  const heroUid = useId().replace(/:/g, '')
  const lightboxTitleId = useId()

  const [previewProjectId, setPreviewProjectId] = useState<string | null>(null)
  const previewOpen = previewProjectId === project.id && Boolean(project.image)
  const previewTriggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closePreview = useCallback(() => {
    setPreviewProjectId(null)
    requestAnimationFrame(() => {
      previewTriggerRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (!previewOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closePreview()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [previewOpen, closePreview])

  const creatorNames = creators.map((creator) => memberText(creator, english).name).join(english ? ', ' : '، ')

  const navSections = [
    { id: 'project-overview', num: formatNumber(1, locale, 2), label: copy.navOverview },
    { id: 'project-features', num: formatNumber(2, locale, 2), label: copy.navFeatures },
    ...(project.tags.length > 0 ? [{ id: 'project-stack', num: formatNumber(3, locale, 2), label: copy.navStack }] : []),
    { id: 'project-implementation', num: formatNumber(project.tags.length > 0 ? 4 : 3, locale, 2), label: copy.navImplementation },
    ...(creators.length > 0 ? [{ id: 'project-contributors', num: formatNumber(project.tags.length > 0 ? 5 : 4, locale, 2), label: copy.navContributors }] : []),
    { id: 'project-metadata', num: formatNumber((project.tags.length > 0 ? 4 : 3) + (creators.length > 0 ? 2 : 1), locale, 2), label: copy.navMetadata },
  ]

  return (
    <article className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      {/* BAND 1: Case-Study Hero & Visual Presentation */}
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
                  <span className={styles.categoryLabel}>{dossier.category[locale]}</span>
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
                <dl className={styles.heroSpecRow}>
                  <div className={styles.heroSpecItem}>
                    <dt className={styles.heroSpecLabel}>{copy.statusLabel}</dt>
                    <dd className={styles.heroSpecValue}>{dossier.deliveryStatus[locale]}</dd>
                  </div>
                  {creators.length > 0 && (
                    <div className={styles.heroSpecItem}>
                      <dt className={styles.heroSpecLabel}>{copy.contributorsLabel}</dt>
                      <dd className={styles.heroSpecValue}>{creatorNames}</dd>
                    </div>
                  )}
                  {project.tags.length > 0 && (
                    <div className={styles.heroSpecItem}>
                      <dt className={styles.heroSpecLabel}>{copy.stackCountLabel}</dt>
                      <dd className={styles.heroSpecValue}>
                        {formatNumber(project.tags.length, locale)} {english ? 'technologies' : 'فناوری'}
                      </dd>
                    </div>
                  )}
                </dl>

                {(liveUrl || repoUrl) && (
                  <div className={styles.actionsRow}>
                    {liveUrl && (
                      <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryAction}>
                        <span>{copy.liveDemo}</span>
                        <ArrowUpRightIcon size={15} className={styles.externalIcon} />
                      </a>
                    )}

                    {repoUrl && (
                      <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={liveUrl ? styles.secondaryAction : styles.primaryAction}>
                        <GithubIcon size={15} />
                        <span>{copy.sourceCode}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <figure className={styles.visualStageColumn}>
              <div className={styles.viewportShell}>
                <div className={styles.viewportChrome}>
                  <span className={styles.chromeFacet}>
                    <LayersIcon size={14} />
                    <span dir="ltr" className={styles.chromeHost}>
                      {liveHost ?? repoHost ?? project.id}
                    </span>
                  </span>
                  <span className={styles.viewportKindTag}>{project.image ? copy.visualBadgeScreenshot : copy.visualBadgeSpecimen}</span>
                </div>

                <div className={styles.viewportMedia}>
                  {project.image ? (
                    <button
                      ref={previewTriggerRef}
                      type="button"
                      onClick={() => setPreviewProjectId(project.id)}
                      aria-label={`${copy.inspectPreview}: ${title}`}
                      className={styles.viewportImageButton}
                    >
                      <img
                        src={project.image.src}
                        alt={imageAlt}
                        width={1200}
                        height={750}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={styles.viewportImage}
                      />
                      <span className={styles.viewportInspectCue}>
                        <ExpandIcon />
                        <span>{copy.inspectPreview}</span>
                      </span>
                    </button>
                  ) : (
                    <div className={styles.specimen}>
                      <div className={styles.specimenGrid} />
                      <ProjectSpecimenMotif project={project} />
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

              <figcaption className={styles.visualCaption}>
                <p className={styles.visualCaptionTitle}>{dossier.visualPresentation.caption[locale]}</p>
                <p className={styles.visualCaptionNote}>{dossier.visualPresentation.viewNote[locale]}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* BAND 2: Structured Editorial Dossier Workspace */}
      <div className={styles.caseBand}>
        <div className={`${styles.caseInner} prism-container`}>
          <div className={styles.dossierShell}>
            {/* Desktop-only Sticky Section Index */}
            <aside aria-label={copy.indexHeading} className={styles.dossierSidebar}>
              <div className={styles.sidebarCard}>
                <span className={styles.sidebarHeading}>{copy.indexHeading}</span>
                <nav aria-label={copy.indexHeading}>
                  <ol className={styles.sidebarNavList}>
                    {navSections.map((sec) => (
                      <li key={sec.id}>
                        <a href={`#${sec.id}`} className={styles.sidebarNavLink}>
                          <span className={styles.sidebarNavNum}>{sec.num}</span>
                          <span>{sec.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className={styles.dossierMain}>
              {/* 1. Project Overview & Purpose */}
              <Reveal kind="fadeUp">
                <section id="project-overview" className={styles.dossierSection} aria-labelledby="project-overview-heading">
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionEyebrow}>
                      <CompassIcon size={14} />
                      <span>{copy.overviewEyebrow}</span>
                    </span>
                    <h2 id="project-overview-heading" className={styles.sectionHeading}>
                      {copy.overviewHeading}
                    </h2>
                  </div>

                  <p dir="auto" className={styles.leadProse}>
                    {dossier.overview.introduction[locale]}
                  </p>

                  <div className={styles.twoColMatrix}>
                    <div className={styles.matrixCell}>
                      <h3 className={styles.subHeading}>{copy.purposeTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.overview.purposeAndNeed[locale]}
                      </p>
                    </div>
                    <div className={styles.matrixCell}>
                      <h3 className={styles.subHeading}>{copy.audienceTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.overview.audienceAndUseCase[locale]}
                      </p>
                    </div>
                  </div>

                  <div className={styles.highlightBox}>
                    <h3 className={styles.highlightLabel}>{copy.highlightLabel}</h3>
                    <p dir="auto" className={styles.highlightText}>
                      {dossier.overview.distinctiveHighlight[locale]}
                    </p>
                  </div>
                </section>
              </Reveal>

              {/* 2. Main Features & Functionality */}
              {dossier.features.length > 0 && (
                <Reveal kind="fadeUp">
                  <section id="project-features" className={styles.dossierSection} aria-labelledby="project-features-heading">
                    <div className={styles.sectionHeader}>
                      <span className={styles.sectionEyebrow}>
                        <CheckIcon size={14} />
                        <span>{copy.featuresEyebrow}</span>
                      </span>
                      <h2 id="project-features-heading" className={styles.sectionHeading}>
                        {copy.featuresHeading}
                      </h2>
                    </div>

                    <ol className={styles.featuresGrid}>
                      {dossier.features.map((feat, idx) => (
                        <li key={feat.title.en} className={styles.featureCard}>
                          <span className={styles.featureNum}>{formatNumber(idx + 1, locale, 2)}</span>
                          <h3 dir="auto" className={styles.featureTitle}>
                            {feat.title[locale]}
                          </h3>
                          <p dir="auto" className={styles.bodyProse}>
                            {feat.detail[locale]}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </section>
                </Reveal>
              )}

              {/* 3. Technologies & Tools Explained */}
              {project.tags.length > 0 && (
                <Reveal kind="fadeUp">
                  <section id="project-stack" className={styles.dossierSection} aria-labelledby="project-stack-heading">
                    <div className={styles.sectionHeader}>
                      <span className={styles.sectionEyebrow}>
                        <CodeIcon size={14} />
                        <span>{copy.stackEyebrow}</span>
                      </span>
                      <h2 id="project-stack-heading" className={styles.sectionHeading}>
                        {copy.stackHeading}
                      </h2>
                      <p className={styles.sectionSubcopy}>{copy.stackLead}</p>
                    </div>

                    <div className={styles.stackTableWrap}>
                      <div aria-hidden="true" className={styles.stackTableHeader}>
                        <span>{copy.stackColTool}</span>
                        <span>{copy.stackColRole}</span>
                      </div>
                      <ul className={styles.stackSpecList} aria-label={t.a11y.technologies}>
                        {project.tags.map((tag) => {
                          const explanation =
                            dossier.technologiesExplained[tag]?.[locale] ??
                            (english ? `${tag} verified in the implementation stack of ${title}.` : `${tag} به عنوان بخشی از پشته فنی تاییدشده در پیاده‌سازی ${title}.`)

                          return (
                            <li key={tag} className={styles.stackSpecRow}>
                              <div className={styles.stackSpecTool}>
                                <Link to={`/projects?tag=${encodeURIComponent(tag)}`} dir="ltr" className={styles.techFilterLink}>
                                  <span>{tag}</span>
                                  <span className={styles.techFilterTagCue}>{copy.stackFilterAction}</span>
                                </Link>
                              </div>
                              <p dir="auto" className={styles.stackSpecRole}>
                                {explanation}
                              </p>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </section>
                </Reveal>
              )}

              {/* 4. Implementation & Technical Details */}
              <Reveal kind="fadeUp">
                <section id="project-implementation" className={styles.dossierSection} aria-labelledby="project-implementation-heading">
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionEyebrow}>
                      <LayersIcon size={14} />
                      <span>{copy.implEyebrow}</span>
                    </span>
                    <h2 id="project-implementation-heading" className={styles.sectionHeading}>
                      {copy.implHeading}
                    </h2>
                  </div>

                  <div className={styles.implementationList}>
                    <div className={styles.implRow}>
                      <h3 className={styles.subHeading}>{copy.implArchTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.implementation.architecture[locale]}
                      </p>
                    </div>
                    <div className={styles.implRow}>
                      <h3 className={styles.subHeading}>{copy.implDataTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.implementation.dataAndRouting[locale]}
                      </p>
                    </div>
                    <div className={styles.implRow}>
                      <h3 className={styles.subHeading}>{copy.implUiTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.implementation.interfaceAndConstraints[locale]}
                      </p>
                    </div>
                  </div>
                </section>
              </Reveal>

              {/* 5. Contributors & Team Roles */}
              {creators.length > 0 && (
                <Reveal kind="fadeUp">
                  <section id="project-contributors" className={styles.dossierSection} aria-labelledby="project-contributors-heading">
                    <div className={styles.sectionHeader}>
                      <span className={styles.sectionEyebrow}>
                        <UsersIcon size={14} />
                        <span>{copy.creatorsEyebrow}</span>
                      </span>
                      <h2 id="project-contributors-heading" className={styles.sectionHeading}>
                        {copy.creatorsHeading}
                      </h2>
                    </div>

                    <ul className={styles.creatorsGrid}>
                      {creators.map((creator) => {
                        const localizedMember = memberText(creator, english)
                        const contrib = contributionForMember(creator.id)
                        const avatarSrc = creator.avatar?.thumbnail ?? creator.avatar?.src
                        const projectRoleDetail = dossier.contributorRoles[creator.id]?.[locale] ?? contrib?.studioSummary[locale] ?? localizedMember.role

                        return (
                          <li key={creator.id} className={styles.creatorCard}>
                            <div className={styles.creatorTop}>
                              {avatarSrc ? (
                                <img src={avatarSrc} alt="" width={48} height={48} loading="lazy" decoding="async" className={styles.creatorAvatar} />
                              ) : (
                                <Avatar name={localizedMember.name} size={48} />
                              )}
                              <div className={styles.creatorIdentity}>
                                <h3 className={styles.creatorName}>
                                  <Link to={`/team/${encodeURIComponent(creator.slug)}`} className={styles.creatorNameLink}>
                                    {localizedMember.name}
                                  </Link>
                                </h3>
                                <p className={styles.creatorRole}>{localizedMember.role}</p>
                              </div>
                            </div>

                            <p dir="auto" className={styles.creatorProjectRole}>
                              {projectRoleDetail}
                            </p>

                            <div className={styles.creatorFooter}>
                              <Link to={`/team/${encodeURIComponent(creator.slug)}`} className={styles.creatorActionLink}>
                                {copy.viewProfile}
                              </Link>
                              <Link to={`/projects?member=${encodeURIComponent(creator.slug)}`} className={styles.creatorActionLink}>
                                {copy.memberProjects}
                              </Link>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                </Reveal>
              )}

              {/* 6. Project Links, Metadata & Verified Scope Notes */}
              <Reveal kind="fadeUp">
                <section id="project-metadata" className={styles.dossierSection} aria-labelledby="project-metadata-heading">
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionEyebrow}>
                      <span aria-hidden="true" className={styles.categoryDiamond} />
                      <span>{copy.metadataEyebrow}</span>
                    </span>
                    <h2 id="project-metadata-heading" className={styles.sectionHeading}>
                      {copy.metadataHeading}
                    </h2>
                  </div>

                  <dl className={styles.metadataTable}>
                    <div className={styles.metadataRow}>
                      <dt className={styles.metadataKey}>{copy.metaCategory}</dt>
                      <dd className={styles.metadataVal}>{dossier.category[locale]}</dd>
                    </div>
                    <div className={styles.metadataRow}>
                      <dt className={styles.metadataKey}>{copy.metaDelivery}</dt>
                      <dd className={styles.metadataVal}>{dossier.deliveryStatus[locale]}</dd>
                    </div>
                    <div className={styles.metadataRow}>
                      <dt className={styles.metadataKey}>{copy.metaVisual}</dt>
                      <dd className={styles.metadataVal}>{project.image ? copy.metaVisualScreenshot : copy.metaVisualSpecimen}</dd>
                    </div>
                    <div className={styles.metadataRow}>
                      <dt className={styles.metadataKey}>{copy.metaLive}</dt>
                      <dd className={styles.metadataVal}>
                        {liveUrl ? (
                          <a href={liveUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className={styles.metadataExtLink}>
                            <span>{liveUrl}</span>
                            <ArrowUpRightIcon size={14} className={styles.externalIcon} />
                          </a>
                        ) : (
                          <span className={styles.metadataMuted}>{copy.metaNoLive}</span>
                        )}
                      </dd>
                    </div>
                    <div className={styles.metadataRow}>
                      <dt className={styles.metadataKey}>{copy.metaRepo}</dt>
                      <dd className={styles.metadataVal}>
                        {repoUrl ? (
                          <a href={repoUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className={styles.metadataExtLink}>
                            <span>{repoUrl}</span>
                            <ArrowUpRightIcon size={14} className={styles.externalIcon} />
                          </a>
                        ) : (
                          <span className={styles.metadataMuted}>{copy.metaNoRepo}</span>
                        )}
                      </dd>
                    </div>
                  </dl>

                  {dossier.sourceGapsNote && (
                    <div className={styles.sourceNoteBox}>
                      <h3 className={styles.sourceNoteTitle}>{copy.sourceTransparencyTitle}</h3>
                      <p dir="auto" className={styles.bodyProse}>
                        {dossier.sourceGapsNote[locale]}
                      </p>
                    </div>
                  )}
                </section>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 3: Related Projects & Technical Articles Shelf */}
      {(related.length > 0 || relatedArticles.length > 0) && (
        <section className={styles.relatedBand} aria-labelledby={related.length > 0 ? 'related-projects-heading' : 'related-articles-heading'}>
          <div className={`${styles.relatedInner} prism-container`}>
            {related.length > 0 && (
              <Reveal kind="fadeUp">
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
              </Reveal>
            )}

            {relatedArticles.length > 0 && (
              <Reveal kind="fadeUp">
                <div className={styles.relatedArticlesBlock}>
                  <div className={styles.relatedHeader}>
                    <h2 id="related-articles-heading" className={styles.relatedTitle}>
                      {copy.relatedArticlesHeading}
                    </h2>
                    <Link to="/blog" className={styles.relatedAllLink}>
                      {copy.viewAllArticles}
                    </Link>
                  </div>
                  <ul className={styles.relatedArticlesGrid}>
                    {relatedArticles.map((article) => {
                      const localizedArticle = articleText(article, english)
                      const author = members.find((m) => m.id === article.authorId)
                      const authorName = author ? memberText(author, english).name : 'PRISM4'
                      const readMins = formatNumber(articleReadingMinutes(article, english), locale)
                      return (
                        <li key={article.slug} className={styles.relatedItem}>
                          <Link to={`/blog/${encodeURIComponent(article.slug)}`} className={styles.relatedArticleCard}>
                            <div className={styles.relatedArticleMeta}>
                              <span>{authorName}</span>
                              <span aria-hidden="true">·</span>
                              <span>{english ? `${readMins} min read` : `${readMins} دقیقه مطالعه`}</span>
                            </div>
                            <h3 className={styles.relatedArticleTitle}>{localizedArticle.title}</h3>
                            <p className={styles.relatedArticleSummary}>{localizedArticle.summary}</p>
                            <span className={styles.relatedArticleTags}>{localizedArticle.tags.slice(0, 3).join(' · ')}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Accessible Full-Resolution Preview Lightbox */}
      {previewOpen && project.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={lightboxTitleId}
          className={styles.lightboxBackdrop}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview()
          }}
        >
          <div className={styles.lightboxPanel}>
            <div className={styles.lightboxHeader}>
              <div className={styles.lightboxTitleWrap}>
                <span aria-hidden="true" className={styles.categoryDiamond} />
                <span id={lightboxTitleId} className={styles.lightboxTitle}>
                  {title}
                </span>
              </div>
              <button ref={closeButtonRef} type="button" onClick={closePreview} aria-label={copy.closePreview} className={styles.lightboxClose}>
                <CloseIcon size={18} />
              </button>
            </div>
            <div className={styles.lightboxImageWrap}>
              <img src={project.image.src} alt={imageAlt} className={styles.lightboxImage} />
            </div>
            <p className={styles.lightboxCaption}>{dossier.visualPresentation.caption[locale]}</p>
          </div>
        </div>
      )}
    </article>
  )
}

export function ProjectPage() {
  const { id } = useParams()
  const item = findProject(id)
  return item ? <ProjectDetailView project={item} /> : <NotFoundPage />
}
