import { useId, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import prismHeroDark from '../../../assets/projects/prism-hero-dark.webp'
import prismHeroLight from '../../../assets/projects/prism-hero-light.webp'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { findMember, projectsForMember } from '../../../shared/data/selectors'
import { useEnglish } from '../../../shared/layouts/language'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useTheme } from '../../../shared/prism-design/hooks/useTheme'
import { formatNumber } from '../../../shared/prism-design/i18n'
import { updateFilterParam, updateTagParams } from '../project-filter-params'
import { filterProjects, searchProjects } from '../projects-filters'
import styles from './ProjectsListPage.module.css'

const COLLAPSED_TAG_LIMIT = 18

const allUniqueTags = [...new Set(projects.flatMap((project) => project.tags))]

const tagProjectCounts = new Map<string, number>()
for (const project of projects) {
  for (const tag of project.tags) {
    const key = tag.trim().toLowerCase()
    tagProjectCounts.set(key, (tagProjectCounts.get(key) ?? 0) + 1)
  }
}

const sortedAllTags = [...allUniqueTags].sort((a, b) => {
  const diff = (tagProjectCounts.get(b.trim().toLowerCase()) ?? 0) - (tagProjectCounts.get(a.trim().toLowerCase()) ?? 0)
  return diff !== 0 ? diff : a.localeCompare(b)
})

export function ProjectsPage() {
  const english = useEnglish()
  const { locale, t } = useI18n()
  const { theme } = useTheme()
  const [searchParams, setSearchParams] = useSearchParams()
  const [tagSearch, setTagSearch] = useState('')
  const [showAllTags, setShowAllTags] = useState(false)
  const [tagsDrawerOpen, setTagsDrawerOpen] = useState(() => searchParams.getAll('tag').length > 0)
  const heroUid = useId().replace(/:/g, '')

  const searchQuery = searchParams.get('q') ?? ''
  const searchedProjects = searchProjects(projects, searchQuery)
  const memberSlug = searchParams.get('member') ?? ''
  const member = memberSlug ? findMember(memberSlug) : null
  const tags = searchParams.getAll('tag')
  const formattedSelectedTags = useMemo(() => new Set(tags.map((tag) => tag.toLowerCase().trim())), [tags])
  const activeTags = [...formattedSelectedTags].map((value) => allUniqueTags.find((tag) => tag.trim().toLowerCase() === value) ?? value)

  const normalizedTagSearch = tagSearch.trim().toLowerCase()
  const matchingTags = sortedAllTags.filter((tag) => tag.toLowerCase().includes(normalizedTagSearch))
  const visibleTags = useMemo(() => {
    if (normalizedTagSearch || showAllTags) return matchingTags
    const selected = matchingTags.filter((tag) => formattedSelectedTags.has(tag.trim().toLowerCase()))
    const unselected = matchingTags.filter((tag) => !formattedSelectedTags.has(tag.trim().toLowerCase()))
    return [...selected, ...unselected].slice(0, COLLAPSED_TAG_LIMIT)
  }, [formattedSelectedTags, matchingTags, normalizedTagSearch, showAllTags])

  const visibleProjects = memberSlug && !member ? [] : filterProjects(searchedProjects, member?.id ?? '', tags)
  const hasFilters = Boolean(searchQuery.trim() || memberSlug || tags.length > 0)
  const liveDemoCount = useMemo(() => projects.filter((project) => Boolean(project.links.live)).length, [])

  const showLeadShowcase = !hasFilters && visibleProjects.length >= 2
  const leadProjects = showLeadShowcase ? visibleProjects.slice(0, 2) : []
  const archiveProjects = showLeadShowcase ? visibleProjects.slice(2) : visibleProjects

  function updateSearchQuery(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'q', value), { replace: true })
  }

  function updateMemberSlug(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'member', value))
  }

  function updateTagFilter(tag: string, checked: boolean) {
    setSearchParams(updateTagParams(searchParams, tag, checked))
  }

  function resetAllFilters() {
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('member')
    next.delete('tag')
    setSearchParams(next)
    setTagSearch('')
  }

  const totalCountText = formatNumber(projects.length, locale)
  const visibleCountText = formatNumber(visibleProjects.length, locale)
  const liveCountText = formatNumber(liveDemoCount, locale)
  const tagCountText = formatNumber(allUniqueTags.length, locale)
  const memberCountText = formatNumber(members.length, locale)

  return (
    <section className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <meta
        name="description"
        content={
          english
            ? 'Browse all 32 PRISM4 web, full-stack, desktop, interactive graphics, and algorithmic projects with live demos, source code, and URL-backed filters.'
            : 'مرور کامل ۳۲ پروژه وب، فول‌استک، گرافیک سه‌بعدی و مهندسی نرم‌افزار اعضای PRISM4 با دموهای آنلاین، کد منبع و فیلترهای قابل اشتراک‌گذاری.'
        }
      />

      {/* BAND 1: Full-Bleed Asymmetric Studio Hero */}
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
          <path d="M1140 120 1280 390H1000Z" className={styles.vectorAmber} />
          <path d="M84 480 220 246 356 480Z" className={styles.vectorBlue} />
          <line x1="0" y1="430" x2="1440" y2="120" className={styles.vectorRule} />
        </svg>

        <div className={`${styles.heroInner} prism-container`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.eyebrowDiamond} />
              <span aria-hidden="true" className={styles.eyebrowRule} />
              <span>{english ? 'Engineering & Product Showcase' : 'مهندسی محصول و نمونه‌کارهای تیم'}</span>
            </p>

            <h1 id="page-title" tabIndex={-1} className={styles.title} data-document-title={english ? 'Projects | PRISM4' : 'پروژه‌ها | PRISM4'}>
              {english ? (
                <>
                  From architecture to shipped craft, <span className={styles.titleAccent}>PRISM4 projects</span>.
                </>
              ) : (
                <>
                  از معماری تا محصول نهایی، <span className={styles.titleAccent}>پروژه‌های تیم ما</span>.
                </>
              )}
            </h1>

            <p className={styles.subtitle}>
              {english
                ? 'Explore 32 real engineering builds across bilingual React storefronts, interactive WebGL/Canvas experiences, FastAPI & Django backends, and core algorithmic systems.'
                : 'مجموعه ۳۲ پروژه واقعی و منتشرشده اعضای PRISM4؛ از فروشگاه‌ها و پرتال‌های دوزبانه React تا گرافیک سه‌بعدی WebGL، سرویس‌های FastAPI و Django و پیاده‌سازی ساختارهای داده.'}
            </p>

            <div className={styles.metricsLedger} aria-label={english ? 'Projects summary' : 'آمار پروژه‌ها'}>
              <div className={styles.metricCol}>
                <span className={`${styles.metricValue} ${styles.metricAccent}`}>{totalCountText}</span>
                <span className={styles.metricLabel}>{english ? 'Shipped Projects' : 'پروژه ثبت‌شده'}</span>
              </div>
              <div className={styles.metricCol}>
                <span className={styles.metricValue}>{liveCountText}</span>
                <span className={styles.metricLabel}>{english ? 'Live Demos' : 'نسخه آنلاین'}</span>
              </div>
              <div className={styles.metricCol}>
                <span className={styles.metricValue}>{tagCountText}</span>
                <span className={styles.metricLabel}>{english ? 'Technologies' : 'فناوری و ابزار'}</span>
              </div>
              <div className={styles.metricCol}>
                <span className={styles.metricValue}>{memberCountText}</span>
                <span className={styles.metricLabel}>{english ? 'Contributors' : 'عضو تیم'}</span>
              </div>
            </div>
          </div>

          <div className={styles.heroArtworkWrap} aria-hidden="true">
            <div className={styles.heroArtworkFrame}>
              <img
                src={theme === 'dark' ? prismHeroDark : prismHeroLight}
                alt=""
                width={1280}
                height={720}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className={styles.heroArtworkImg}
              />
              <div className={styles.heroArtworkOverlay} />
              <svg viewBox="0 0 640 360" fill="none" className={styles.artworkGeometry}>
                <path d="M320 26 516 332H124Z" stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1" />
                <line x1="28" y1="332" x2="612" y2="332" stroke="var(--line-strong)" strokeWidth="0.75" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* BAND 2: Full-Width Studio Control & Filter Ribbon */}
      <div className={styles.controlsBand}>
        <div className={`${styles.controlsInner} prism-container`}>
          <div className={styles.controlsRow}>
            <div className={styles.memberTabs} role="group" aria-label={english ? 'Quick filter by team member' : 'فیلتر سریع بر اساس عضو'}>
              <button type="button" aria-pressed={memberSlug === ''} onClick={() => updateMemberSlug('')} className={styles.memberBtn}>
                <span>{english ? 'All members' : 'همه اعضا'}</span>
                <span className={styles.memberCount}>{totalCountText}</span>
              </button>
              {members.map((item) => {
                const displayName = (english ? t.content.team[item.id]?.name : undefined) ?? item.name
                const count = formatNumber(projectsForMember(item.id).length, locale)
                return (
                  <button key={item.id} type="button" aria-pressed={memberSlug === item.slug} onClick={() => updateMemberSlug(memberSlug === item.slug ? '' : item.slug)} className={styles.memberBtn}>
                    <span>{displayName}</span>
                    <span className={styles.memberCount}>{count}</span>
                  </button>
                )
              })}
            </div>

            <div className={styles.inputsGroup}>
              <div className={styles.searchWrap}>
                <label htmlFor="project-search" className={styles.visuallyHidden}>
                  {english ? 'Search' : 'جستجو'}
                </label>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={styles.searchIcon}>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => updateSearchQuery(e.target.value)}
                  placeholder={english ? 'Search projects or keywords…' : 'جستجو در عنوان یا توضیحات پروژه…'}
                  className={styles.searchInput}
                />
              </div>

              <div>
                <label htmlFor="member-filter" className={styles.visuallyHidden}>
                  {english ? 'Filter by member' : 'فیلتر بر اساس عضو'}
                </label>
                <select id="member-filter" value={memberSlug} onChange={(e) => updateMemberSlug(e.target.value)} className={styles.selectControl}>
                  <option value="">{english ? 'All team members' : 'همه عضوها'}</option>
                  {members.map((item) => {
                    const displayName = (english ? t.content.team[item.id]?.name : undefined) ?? item.name
                    return (
                      <option key={item.id} value={item.slug}>
                        {displayName}
                      </option>
                    )
                  })}
                </select>
              </div>

              <button type="button" aria-expanded={tagsDrawerOpen} aria-controls="projects-tag-drawer" onClick={() => setTagsDrawerOpen((open) => !open)} className={styles.tagDrawerToggle}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                <span>
                  {english ? 'Technologies' : 'فناوری‌ها'}
                  {tags.length > 0 ? ` (${formatNumber(tags.length, locale)})` : ''}
                </span>
              </button>
            </div>
          </div>

          {/* Expandable Full-Width Technology Filter Matrix */}
          {tagsDrawerOpen && (
            <div id="projects-tag-drawer" className={styles.tagDrawer}>
              <fieldset aria-describedby="tag-filter-hint" className={styles.fieldset}>
                <div className={styles.tagDrawerTop}>
                  <div>
                    <legend className={styles.legend}>{english ? 'Filter by technology' : 'فیلتر بر اساس فناوری'}</legend>
                    <small id="tag-filter-hint" className={styles.hint}>
                      {english ? 'Projects matching at least one selected technology are displayed.' : 'پروژه‌هایی نمایش داده می‌شوند که حداقل یکی از فناوری‌های انتخابی را داشته باشند.'}
                    </small>
                  </div>

                  <div className={styles.tagSearchWrap}>
                    <input
                      id="tag-search"
                      type="search"
                      aria-label={english ? 'Search technologies' : 'جستجوی برچسب'}
                      value={tagSearch}
                      placeholder={english ? 'Filter tags (e.g. React, Python)…' : 'فیلتر فناوری (مثلاً React، Python)…'}
                      onChange={(event) => setTagSearch(event.currentTarget.value)}
                      className={styles.tagSearchInput}
                    />
                  </div>
                </div>

                {visibleTags.length === 0 ? (
                  <p className={styles.noTags}>{english ? 'No matching tags found.' : 'فناوری منطبقی پیدا نشد.'}</p>
                ) : (
                  <div className={styles.tagMatrix}>
                    {visibleTags.map((tag) => {
                      const checked = formattedSelectedTags.has(tag.trim().toLowerCase())
                      const count = formatNumber(tagProjectCounts.get(tag.trim().toLowerCase()) ?? 0, locale)
                      return (
                        <label key={tag} className={checked ? `${styles.tagCheckLabel} ${styles.tagCheckLabelActive}` : styles.tagCheckLabel}>
                          <span className={styles.tagCheckLeft}>
                            <input type="checkbox" checked={checked} onChange={(event) => updateTagFilter(tag, event.currentTarget.checked)} className={styles.checkbox} />
                            <bdi dir="ltr">{tag}</bdi>
                          </span>
                          <span className={styles.tagCount}>{count}</span>
                        </label>
                      )
                    })}
                  </div>
                )}

                {!normalizedTagSearch && matchingTags.length > COLLAPSED_TAG_LIMIT && (
                  <button type="button" onClick={() => setShowAllTags((prev) => !prev)} className={styles.expandTagsBtn}>
                    {showAllTags ? (english ? 'Show fewer technologies' : 'نمایش فناوری‌های کمتر') : english ? `Show all ${tagCountText} technologies` : `نمایش همه ${tagCountText} فناوری`}
                  </button>
                )}
              </fieldset>
            </div>
          )}

          <div className={styles.statusRow}>
            <p className={styles.statusText} role="status">
              {hasFilters ? (
                english ? (
                  <>
                    Showing <strong className={styles.statusStrong}>{visibleCountText}</strong> of {totalCountText} projects
                  </>
                ) : (
                  <>
                    نمایش <strong className={styles.statusStrong}>{visibleCountText}</strong> از {totalCountText} پروژه
                  </>
                )
              ) : english ? (
                <>
                  Showing all <strong className={styles.statusStrong}>{totalCountText}</strong> projects
                </>
              ) : (
                <>
                  نمایش همه <strong className={styles.statusStrong}>{totalCountText}</strong> پروژه
                </>
              )}
            </p>

            {(activeTags.length > 0 || hasFilters || tagSearch.trim() !== '') && (
              <div className={styles.activeControls}>
                {activeTags.length > 0 && (
                  <ul className={styles.activeTagsList} aria-label={english ? 'Selected tags' : 'برچسب‌های انتخاب‌شده'}>
                    {activeTags.map((tag) => (
                      <li key={tag}>
                        <button type="button" onClick={() => updateTagFilter(tag, false)} className={styles.activeTagBtn}>
                          <span aria-hidden="true">×</span>
                          <span>
                            {english ? 'Remove ' : 'حذف '}
                            <bdi dir="ltr">{tag || (english ? 'empty tag' : 'برچسب خالی')}</bdi>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {(hasFilters || tagSearch.trim() !== '') && (
                  <button type="button" onClick={resetAllFilters} className={styles.clearBtn}>
                    <span aria-hidden="true">×</span>
                    <span>{english ? 'Reset all filters' : 'پاک کردن همه فیلترها'}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BAND 3: Full-Width Editorial Gallery & Multi-Column Grid */}
      <div className={styles.galleryBand}>
        <div className={`${styles.galleryInner} prism-container`}>
          {projects.length === 0 ? (
            <div className={styles.emptyBox}>
              <p className={styles.emptyTitle}>{english ? 'No projects published yet.' : 'هنوز پروژه‌ای ثبت نشده است.'}</p>
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className={styles.emptyBox}>
              <p className={styles.emptyTitle}>{english ? 'No projects match these filters.' : 'هیچ پروژه‌ای با فیلترهای انتخاب شده یافت نشد.'}</p>
              <p className={styles.emptyText}>
                {english ? 'Try clearing one of the active technology tags or searching a broader term.' : 'عبارت جستجو را تغییر دهید یا یکی از فیلترهای فعال را پاک کنید.'}
              </p>
              <button type="button" onClick={resetAllFilters} className={styles.emptyAction}>
                {english ? 'Reset all filters' : 'پاک کردن همه فیلترها'}
              </button>
            </div>
          ) : (
            <>
              {leadProjects.length > 0 && (
                <div aria-label={english ? 'Featured team builds' : 'پروژه‌های شاخص'}>
                  <div className={styles.sectionHeadingRow}>
                    <span className={styles.sectionLabel}>{english ? 'Flagship Showcase' : 'آثار شاخص'}</span>
                  </div>
                  <ul className={styles.leadGrid}>
                    {leadProjects.map((project) => (
                      <li key={project.id} className={styles.cardItem}>
                        <ProjectCard project={project} members={members.filter((item) => project.memberIds.includes(item.id))} variant="featured" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {archiveProjects.length > 0 && (
                <div>
                  {leadProjects.length > 0 && (
                    <div className={styles.sectionHeadingRow}>
                      <span className={styles.sectionLabel}>{english ? 'Complete Archive' : 'آرشیو کامل پروژه‌ها'}</span>
                    </div>
                  )}
                  <ul className={styles.galleryGrid}>
                    {archiveProjects.map((project) => (
                      <li key={project.id} className={styles.cardItem}>
                        <ProjectCard project={project} members={members.filter((item) => project.memberIds.includes(item.id))} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
