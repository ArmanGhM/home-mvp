import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useSearchParams } from 'react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import prismHeroDark from '../../../assets/projects/prism-hero-dark.webp'
import prismHeroLight from '../../../assets/projects/prism-hero-light.webp'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { findMember, projectsForMember } from '../../../shared/data/selectors'
import { useEnglish } from '../../../shared/layouts/language'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE, computeNewBatchDelay, dropdownMenu, fadeIn, modalSheet } from '../../../shared/prism-design/animations/presets'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useTheme } from '../../../shared/prism-design/hooks/useTheme'
import { formatNumber } from '../../../shared/prism-design/i18n'
import { updateFilterParam, updateTagParams } from '../project-filter-params'
import { filterProjects, searchProjects } from '../projects-filters'
import styles from './ProjectsListPage.module.css'

const INITIAL_VISIBLE_COUNT = 6
const LOAD_MORE_STEP = 6
const COLLAPSED_TAG_LIMIT = 14

type ProjectDeliveryFilter = '' | 'live' | 'repo'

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
  const [memberMenuOpen, setMemberMenuOpen] = useState(false)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [showFloatingFilterBtn, setShowFloatingFilterBtn] = useState(false)
  const [{ visibleLimit, batchStart }, setPaginationState] = useState({
    visibleLimit: INITIAL_VISIBLE_COUNT,
    batchStart: 0,
  })
  const controlsSentinelRef = useRef<HTMLDivElement | null>(null)
  const memberWrapRef = useRef<HTMLDivElement | null>(null)
  const memberTriggerRef = useRef<HTMLButtonElement | null>(null)
  const memberOptionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const mobileSheetCloseRef = useRef<HTMLButtonElement | null>(null)
  const lastSheetTriggerRef = useRef<HTMLButtonElement | null>(null)
  const heroUid = useId().replace(/:/g, '')

  const searchQuery = searchParams.get('q') ?? ''
  const memberSlug = searchParams.get('member') ?? ''
  const rawType = searchParams.get('type') ?? ''
  const projectType: ProjectDeliveryFilter = rawType === 'live' || rawType === 'repo' ? rawType : ''
  const tags = searchParams.getAll('tag')

  const [sheetQuery, setSheetQuery] = useState(searchQuery)
  const [sheetMemberSlug, setSheetMemberSlug] = useState(memberSlug)
  const [sheetType, setSheetType] = useState<ProjectDeliveryFilter>(projectType)
  const [sheetTags, setSheetTags] = useState<string[]>(tags)

  const searchedProjects = searchProjects(projects, searchQuery)
  const member = memberSlug ? findMember(memberSlug) : null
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

  const memberFiltered = memberSlug && !member ? [] : filterProjects(searchedProjects, member?.id ?? '', tags)
  const visibleProjects =
    projectType === 'live' ? memberFiltered.filter((project) => Boolean(project.links.live)) : projectType === 'repo' ? memberFiltered.filter((project) => !project.links.live) : memberFiltered

  const hasFilters = Boolean(searchQuery.trim() || memberSlug || projectType || tags.length > 0)
  const displayedProjects = hasFilters ? visibleProjects : visibleProjects.slice(0, visibleLimit)

  const activeFilterCount = (searchQuery.trim() ? 1 : 0) + (memberSlug ? 1 : 0) + (projectType ? 1 : 0) + activeTags.length
  const liveDemoCount = useMemo(() => projects.filter((project) => Boolean(project.links.live)).length, [])
  const repoOnlyCount = projects.length - liveDemoCount

  useEffect(() => {
    const sentinel = controlsSentinelRef.current
    if (!sentinel) return

    const syncFloatingState = () => {
      const rect = sentinel.getBoundingClientRect()
      setShowFloatingFilterBtn(rect.top < 80 || window.scrollY > 280)
    }

    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return
          setShowFloatingFilterBtn((!entry.isIntersecting && entry.boundingClientRect.top < 120) || window.scrollY > 280)
        },
        { threshold: 0 },
      )
      observer.observe(sentinel)
    }

    window.addEventListener('scroll', syncFloatingState, { passive: true })
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', syncFloatingState)
    }
  }, [])

  useEffect(() => {
    if (!memberMenuOpen) return
    const activeIdx = memberSlug ? members.findIndex((item) => item.slug === memberSlug) + 1 : 0
    memberOptionRefs.current[Math.max(0, activeIdx)]?.focus()

    const handlePointerDown = (event: PointerEvent) => {
      if (memberWrapRef.current && !memberWrapRef.current.contains(event.target as Node)) {
        setMemberMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMemberMenuOpen(false)
        memberTriggerRef.current?.focus()
      }
    }
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [memberMenuOpen, memberSlug])

  useEffect(() => {
    if (!mobileSheetOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    mobileSheetCloseRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileSheetOpen(false)
        lastSheetTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileSheetOpen])

  function updateSearchQuery(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'q', value), { replace: true })
  }

  function updateMemberSlug(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'member', value))
  }

  function updateProjectType(value: ProjectDeliveryFilter) {
    setSearchParams(updateFilterParam(searchParams, 'type', value))
  }

  function updateTagFilter(tag: string, checked: boolean) {
    setSearchParams(updateTagParams(searchParams, tag, checked))
  }

  function selectDesktopMember(slug: string) {
    setMemberMenuOpen(false)
    updateMemberSlug(slug)
    memberTriggerRef.current?.focus()
  }

  function handleMemberOptionKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    const totalOptions = members.length + 1
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % totalOptions
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + totalOptions) % totalOptions
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = totalOptions - 1
    }
    if (nextIndex !== null) {
      event.preventDefault()
      memberOptionRefs.current[nextIndex]?.focus()
    }
  }

  function resetAllFilters() {
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('member')
    next.delete('type')
    next.delete('tag')
    setSearchParams(next)
    setMemberMenuOpen(false)
    setTagSearch('')
    setSheetQuery('')
    setSheetMemberSlug('')
    setSheetType('')
    setSheetTags([])
    setPaginationState({ visibleLimit: INITIAL_VISIBLE_COUNT, batchStart: 0 })
  }

  function openMobileSheet(trigger: HTMLButtonElement | null) {
    lastSheetTriggerRef.current = trigger
    setSheetQuery(searchQuery)
    setSheetMemberSlug(memberSlug)
    setSheetType(projectType)
    setSheetTags(tags)
    setMobileSheetOpen(true)
  }

  function closeMobileSheet() {
    setMobileSheetOpen(false)
    lastSheetTriggerRef.current?.focus()
  }

  function applyMobileSheet(event: React.FormEvent) {
    event.preventDefault()
    const next = new URLSearchParams(searchParams)
    const trimmed = sheetQuery.trim()
    if (trimmed) next.set('q', trimmed)
    else next.delete('q')

    if (sheetMemberSlug) next.set('member', sheetMemberSlug)
    else next.delete('member')

    if (sheetType) next.set('type', sheetType)
    else next.delete('type')

    next.delete('tag')
    for (const tag of sheetTags) {
      next.append('tag', tag)
    }
    setSearchParams(next)
    setMobileSheetOpen(false)
    lastSheetTriggerRef.current?.focus()
  }

  const totalCountText = formatNumber(projects.length, locale)
  const matchingCountText = formatNumber(visibleProjects.length, locale)
  const displayedCountText = formatNumber(displayedProjects.length, locale)
  const liveCountText = formatNumber(liveDemoCount, locale)
  const tagCountText = formatNumber(allUniqueTags.length, locale)
  const memberCountText = formatNumber(members.length, locale)
  const remainingUnfilteredCount = Math.max(0, visibleProjects.length - displayedProjects.length)

  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <section className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
          <meta
            name="description"
            content={
              english
                ? 'Browse all 32 PRISM4 web, full-stack, desktop, interactive graphics, and algorithmic projects with live demos, source code, and URL-backed filters.'
                : 'مرور کامل ۳۲ پروژه وب، فول استک، گرافیک سه بعدی و مهندسی نرم افزار اعضای PRISM4 با دموهای آنلاین، کد منبع و فیلترهای قابل اشتراک گذاری.'
            }
          />

          {/* BAND 1: Full-Bleed Asymmetric Studio Hero — Bold Angular PRISM4 Geometry */}
          <header className={styles.heroBand}>
            <div aria-hidden="true" className={styles.heroDiagonalWash} />
            <svg viewBox="0 0 1440 560" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={styles.heroVectors}>
              <defs>
                <linearGradient id={`${heroUid}-beam-warm`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ff5a00" stopOpacity="0.22" />
                  <stop offset="0.65" stopColor="#f59a48" stopOpacity="0.06" />
                  <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${heroUid}-beam-cool`} x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
                  <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Large Bold Triangular PRISM4 Slabs */}
              <path d="M1010 -40 1440 490H720Z" fill={`url(#${heroUid}-beam-warm)`} className={styles.vectorWarm} />
              <path d="M1140 80 1380 450H900Z" className={styles.vectorAmber} />
              {/* Angular Diagonal Architectural Rectangles & Blue Contrast Slice */}
              <polygon points="-40,420 560,120 610,190 10,490" fill={`url(#${heroUid}-beam-cool)`} className={styles.vectorBlue} />
              <rect x="760" y="54" width="220" height="128" rx="6" transform="rotate(-14 760 54)" className={styles.vectorRectWarm} />
              <rect x="64" y="290" width="164" height="96" rx="4" transform="rotate(11 64 290)" className={styles.vectorRectCool} />
              <path d="M90 500 245 230 400 500Z" className={styles.vectorBlue} />
              <line x1="0" y1="458" x2="1440" y2="96" className={styles.vectorRule} />
            </svg>

            <div className={`${styles.heroInner} prism-container`}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>
                  <span aria-hidden="true" className={styles.eyebrowDiamond} />
                  <span aria-hidden="true" className={styles.eyebrowRule} />
                  <span>{english ? 'Engineering & Product Showcase' : 'مهندسی محصول و نمونه کارهای تیم'}</span>
                </p>

                <h1 id="page-title" tabIndex={-1} className={styles.title} data-document-title={english ? 'Projects | PRISM4' : 'پروژه ها | PRISM4'}>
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
                    : 'مجموعه ۳۲ پروژه واقعی و منتشرشده اعضای PRISM4؛ از فروشگاه ها و پرتال های دوزبانه React تا گرافیک سه بعدی WebGL، سرویس های FastAPI و Django و پیاده سازی ساختارهای داده.'}
                </p>

                <div className={styles.metricsLedger} aria-label={english ? 'Projects summary' : 'آمار پروژه ها'}>
                  <div className={styles.metricCol}>
                    <span className={`${styles.metricValue} ${styles.metricAccent}`}>{totalCountText}</span>
                    <span className={styles.metricLabel}>{english ? 'Shipped Projects' : 'پروژه ثبت شده'}</span>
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
                    <path d="M320 26 516 332H124Z" stroke="var(--accent)" strokeOpacity="0.26" strokeWidth="1" />
                    <line x1="28" y1="332" x2="612" y2="332" stroke="var(--line-strong)" strokeWidth="0.75" />
                  </svg>
                </div>
              </div>
            </div>
          </header>

          <div ref={controlsSentinelRef} aria-hidden="true" className={styles.controlsSentinel} />

          {/* Mobile Compact Sticky Filter Trigger (< 900px) */}
          <div className={styles.mobileTriggerBar}>
            <div className="prism-container">
              <div className={styles.mobileTriggerInner}>
                <div className={styles.mobileTriggerActions}>
                  <button
                    type="button"
                    onClick={(e) => openMobileSheet(e.currentTarget)}
                    className={activeFilterCount > 0 ? `${styles.mobileTriggerBtn} ${styles.mobileTriggerBtnActive}` : styles.mobileTriggerBtn}
                    aria-expanded={mobileSheetOpen}
                    aria-controls="mobile-projects-filter-dialog"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M4 6h16M7 12h10M10 18h4" />
                    </svg>
                    <span>{english ? 'Filter & Search' : 'جستجو و فیلترها'}</span>
                    {activeFilterCount > 0 && <span className={styles.mobileFilterBadge}>{formatNumber(activeFilterCount, locale)}</span>}
                  </button>

                  {hasFilters && (
                    <button type="button" onClick={resetAllFilters} aria-label={english ? 'Clear active filters' : 'پاک کردن فیلترهای فعال'} className={styles.clearBtn}>
                      {english ? 'Clear' : 'پاک کردن'}
                    </button>
                  )}
                </div>

                <span className={styles.mobileResultLabel} aria-live="polite">
                  {hasFilters ? `${matchingCountText} / ${totalCountText}` : `${displayedCountText} / ${totalCountText}`}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Applied Filters Strip Near Results (< 900px) */}
          {hasFilters && (
            <div className={styles.mobileAppliedStrip} aria-label={english ? 'Applied filters' : 'فیلترهای فعال'}>
              <div className={`${styles.mobileAppliedInner} prism-container`}>
                <div className={styles.activeControls}>
                  {member && (
                    <button type="button" onClick={() => updateMemberSlug('')} className={styles.activeTagBtn}>
                      <span aria-hidden="true">×</span>
                      <span>{(english ? t.content.team[member.id]?.name : undefined) ?? member.name}</span>
                    </button>
                  )}
                  {projectType && (
                    <button type="button" onClick={() => updateProjectType('')} className={styles.activeTagBtn}>
                      <span aria-hidden="true">×</span>
                      <span>{projectType === 'live' ? (english ? 'Live Apps' : 'نسخه آنلاین') : english ? 'Repositories' : 'مخازن کد'}</span>
                    </button>
                  )}
                  {activeTags.map((tag) => (
                    <button key={tag} type="button" onClick={() => updateTagFilter(tag, false)} className={styles.activeTagBtn}>
                      <span aria-hidden="true">×</span>
                      <span>
                        {english ? 'Remove ' : 'حذف '}
                        <bdi dir="ltr">{tag}</bdi>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BAND 2: Compact Sticky Desktop Filter Ribbon */}
          <div className={styles.controlsBand}>
            <div className={`${styles.controlsInner} prism-container`}>
              <div className={styles.controlsRow}>
                <div className={styles.controlsTabsGroup}>
                  <div className={styles.memberTabs} role="group" aria-label={english ? 'Quick filter by team member' : 'فیلتر سریع بر اساس عضو'}>
                    <button type="button" aria-pressed={memberSlug === ''} onClick={() => updateMemberSlug('')} className={styles.memberBtn}>
                      <span>{english ? 'All members' : 'همه اعضا'}</span>
                      <span className={styles.memberCount}>{totalCountText}</span>
                    </button>
                    {members.map((item) => {
                      const displayName = (english ? t.content.team[item.id]?.name : undefined) ?? item.name
                      const count = formatNumber(projectsForMember(item.id).length, locale)
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={memberSlug === item.slug}
                          onClick={() => updateMemberSlug(memberSlug === item.slug ? '' : item.slug)}
                          className={styles.memberBtn}
                        >
                          <span>{displayName}</span>
                          <span className={styles.memberCount}>{count}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className={styles.typeTabs} role="group" aria-label={english ? 'Filter by project type' : 'فیلتر بر اساس نوع پروژه'}>
                    <button type="button" aria-pressed={projectType === ''} onClick={() => updateProjectType('')} className={styles.typeBtn}>
                      {english ? 'All types' : 'همه'}
                    </button>
                    <button type="button" aria-pressed={projectType === 'live'} onClick={() => updateProjectType(projectType === 'live' ? '' : 'live')} className={styles.typeBtn}>
                      <span>{english ? 'Live Apps' : 'آنلاین'}</span>
                      <span className={styles.memberCount}>{liveCountText}</span>
                    </button>
                    <button type="button" aria-pressed={projectType === 'repo'} onClick={() => updateProjectType(projectType === 'repo' ? '' : 'repo')} className={styles.typeBtn}>
                      <span>{english ? 'Repositories' : 'مخازن'}</span>
                      <span className={styles.memberCount}>{formatNumber(repoOnlyCount, locale)}</span>
                    </button>
                  </div>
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
                      placeholder={english ? 'Search projects or keywords…' : 'جستجو در عنوان یا توضیحات…'}
                      className={styles.searchInput}
                    />
                  </div>

                  <div ref={memberWrapRef} className={styles.memberSelectWrap}>
                    <button
                      ref={memberTriggerRef}
                      id="member-filter"
                      type="button"
                      aria-label={english ? 'Filter by member' : 'فیلتر بر اساس عضو'}
                      aria-haspopup="listbox"
                      aria-expanded={memberMenuOpen}
                      onClick={() => setMemberMenuOpen((open) => !open)}
                      onKeyDown={(event) => {
                        if (!memberMenuOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
                          event.preventDefault()
                          setMemberMenuOpen(true)
                        }
                      }}
                      className={member ? `${styles.memberSelectTrigger} ${styles.memberSelectTriggerActive}` : styles.memberSelectTrigger}
                    >
                      <span className={styles.memberSelectThumbWrap} aria-hidden="true">
                        {member?.avatar?.src ? (
                          <img src={member.avatar.src} alt="" width={26} height={26} loading="eager" decoding="async" className={styles.memberSelectThumb} />
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        )}
                      </span>
                      <span className={styles.memberSelectLabel}>{member ? ((english ? t.content.team[member.id]?.name : undefined) ?? member.name) : english ? 'All members' : 'همه اعضا'}</span>
                      <span className={styles.memberSelectCount}>{formatNumber(member ? projectsForMember(member.id).length : projects.length, locale)}</span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={memberMenuOpen ? `${styles.memberSelectChevron} ${styles.memberSelectChevronOpen}` : styles.memberSelectChevron}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    {memberMenuOpen && (
                      <m.div
                        role="listbox"
                        aria-label={english ? 'Select a team member' : 'انتخاب عضو تیم'}
                        className={styles.memberSelectMenu}
                        variants={dropdownMenu}
                        initial="hidden"
                        animate="visible"
                      >
                        <button
                          ref={(el) => {
                            memberOptionRefs.current[0] = el
                          }}
                          type="button"
                          role="option"
                          aria-selected={memberSlug === ''}
                          onClick={() => selectDesktopMember('')}
                          onKeyDown={(event) => handleMemberOptionKeyDown(event, 0)}
                          className={memberSlug === '' ? `${styles.memberSelectOption} ${styles.memberSelectOptionSelected}` : styles.memberSelectOption}
                        >
                          <span className={styles.memberOptionThumbWrap} aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polygon points="12 3 21 19 3 19" />
                            </svg>
                          </span>
                          <span className={styles.memberOptionText}>
                            <span className={styles.memberOptionName}>{english ? 'All members' : 'همه اعضا'}</span>
                            <span className={styles.memberOptionRole}>{english ? 'All shipped team builds' : 'نمایش پروژه های تمام اعضای تیم'}</span>
                          </span>
                          <span className={styles.memberOptionEnd}>
                            <span className={styles.memberOptionCount}>{totalCountText}</span>
                            {memberSlug === '' && (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m5 12 5 5L20 7" />
                              </svg>
                            )}
                          </span>
                        </button>

                        {members.map((item, idx) => {
                          const localized = memberText(item, english)
                          const selected = memberSlug === item.slug
                          const memberProjectsCount = formatNumber(projectsForMember(item.id).length, locale)
                          return (
                            <button
                              key={item.id}
                              ref={(el) => {
                                memberOptionRefs.current[idx + 1] = el
                              }}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => selectDesktopMember(item.slug)}
                              onKeyDown={(event) => handleMemberOptionKeyDown(event, idx + 1)}
                              className={selected ? `${styles.memberSelectOption} ${styles.memberSelectOptionSelected}` : styles.memberSelectOption}
                            >
                              <span className={styles.memberOptionThumbWrap} aria-hidden="true">
                                {item.avatar ? (
                                  <img src={item.avatar.src} alt="" width={34} height={34} loading="lazy" decoding="async" className={styles.memberOptionThumb} />
                                ) : (
                                  <span>{localized.name.slice(0, 1)}</span>
                                )}
                              </span>
                              <span className={styles.memberOptionText}>
                                <span className={styles.memberOptionName}>{localized.name}</span>
                                <span className={styles.memberOptionRole}>{localized.projectRole || localized.role}</span>
                              </span>
                              <span className={styles.memberOptionEnd}>
                                <span className={styles.memberOptionCount}>{memberProjectsCount}</span>
                                {selected && (
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m5 12 5 5L20 7" />
                                  </svg>
                                )}
                              </span>
                            </button>
                          )
                        })}
                      </m.div>
                    )}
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
                <m.div
                  id="projects-tag-drawer"
                  className={styles.tagDrawer}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }}
                >
                  <fieldset aria-describedby="tag-filter-hint" className={styles.fieldset}>
                    <div className={styles.tagDrawerTop}>
                      <div>
                        <legend className={styles.legend}>{english ? 'Filter by technology' : 'فیلتر بر اساس فناوری'}</legend>
                        <small id="tag-filter-hint" className={styles.hint}>
                          {english ? 'Projects matching at least one selected technology are displayed.' : 'پروژه هایی نمایش داده می شوند که حداقل یکی از فناوری های انتخابی را داشته باشند.'}
                        </small>
                      </div>

                      <div className={styles.tagSearchWrap}>
                        <input
                          id="tag-search"
                          type="search"
                          aria-label={english ? 'Search technologies' : 'جستجوی برچسب'}
                          value={tagSearch}
                          placeholder={english ? 'Filter tags (e.g. React, Python)…' : 'فیلتر فناوری (مثلا React، Python)…'}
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
                        {showAllTags ? (english ? 'Show fewer technologies' : 'نمایش فناوری های کمتر') : english ? `Show all ${tagCountText} technologies` : `نمایش همه ${tagCountText} فناوری`}
                      </button>
                    )}
                  </fieldset>
                </m.div>
              )}

              <div className={styles.statusRow}>
                <p className={styles.statusText} role="status">
                  {hasFilters ? (
                    english ? (
                      <>
                        Showing <strong className={styles.statusStrong}>{matchingCountText}</strong> matching of {totalCountText} projects
                      </>
                    ) : (
                      <>
                        نمایش <strong className={styles.statusStrong}>{matchingCountText}</strong> نتیجه از {totalCountText} پروژه
                      </>
                    )
                  ) : english ? (
                    <>
                      Showing <strong className={styles.statusStrong}>{displayedCountText}</strong> of {totalCountText} projects
                    </>
                  ) : (
                    <>
                      نمایش <strong className={styles.statusStrong}>{displayedCountText}</strong> از {totalCountText} پروژه
                    </>
                  )}
                </p>

                {(activeTags.length > 0 || hasFilters || tagSearch.trim() !== '') && (
                  <div className={styles.activeControls}>
                    {member && (
                      <button type="button" onClick={() => updateMemberSlug('')} className={styles.activeTagBtn}>
                        <span aria-hidden="true">×</span>
                        <span>{(english ? t.content.team[member.id]?.name : undefined) ?? member.name}</span>
                      </button>
                    )}

                    {projectType && (
                      <button type="button" onClick={() => updateProjectType('')} className={styles.activeTagBtn}>
                        <span aria-hidden="true">×</span>
                        <span>{projectType === 'live' ? (english ? 'Live Apps' : 'نسخه آنلاین') : english ? 'Repositories' : 'مخازن کد'}</span>
                      </button>
                    )}

                    {activeTags.length > 0 && (
                      <ul className={styles.activeTagsList} aria-label={english ? 'Selected tags' : 'برچسب های انتخاب شده'}>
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

                    <button type="button" onClick={resetAllFilters} className={styles.clearBtn}>
                      <span aria-hidden="true">×</span>
                      <span>{english ? 'Reset all filters' : 'پاک کردن همه فیلترها'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* BAND 3: Full-Width Gallery — Initial 6 Projects (3x2 Desktop Grid) + Expand Controls */}
          <div className={styles.galleryBand}>
            <div aria-hidden="true" className={styles.galleryBackdrop}>
              <svg viewBox="0 0 1440 680" fill="none" preserveAspectRatio="xMidYMid slice" className={styles.galleryVectors}>
                <path d="M1260 40 1440 380H1080Z" className={styles.vectorAmber} />
                <polygon points="0,560 320,390 360,445 0,625" className={styles.vectorBlue} />
                <g className="prism-ambient-float">
                  <rect x="38" y="84" width="140" height="82" rx="4" transform="rotate(-12 38 84)" className={styles.vectorRectWarm} />
                </g>
              </svg>
            </div>

            <div className={`${styles.galleryInner} prism-container`}>
              {projects.length === 0 ? (
                <div className={styles.emptyBox}>
                  <p className={styles.emptyTitle}>{english ? 'No projects published yet.' : 'هنوز پروژه ای ثبت نشده است.'}</p>
                </div>
              ) : visibleProjects.length === 0 ? (
                <m.div className={styles.emptyBox} variants={fadeIn} initial="hidden" animate="visible">
                  <p className={styles.emptyTitle}>{english ? 'No projects match these filters.' : 'هیچ پروژه ای با فیلترهای انتخاب شده یافت نشد.'}</p>
                  <p className={styles.emptyText}>
                    {english ? 'Try clearing one of the active filters or searching a broader term across all 32 projects.' : 'عبارت جستجو را تغییر دهید یا یکی از فیلترهای فعال را پاک کنید.'}
                  </p>
                  <button type="button" onClick={resetAllFilters} className={styles.emptyAction}>
                    {english ? 'Reset all filters' : 'پاک کردن همه فیلترها'}
                  </button>
                </m.div>
              ) : (
                <>
                  <ul className={styles.galleryGrid}>
                    {displayedProjects.map((project, index) => {
                      const isNewlyLoaded = !hasFilters && batchStart > 0 && index >= batchStart
                      return (
                        <m.li
                          key={project.id}
                          className={styles.cardItem}
                          initial={isNewlyLoaded ? { opacity: 0, y: 14 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: PRISM_DURATION.base, delay: isNewlyLoaded ? computeNewBatchDelay(index, batchStart) : 0, ease: PRISM_EASE }}
                        >
                          <ProjectCard project={project} members={members.filter((item) => project.memberIds.includes(item.id))} priorityImage={index < 3 && !hasFilters} />
                        </m.li>
                      )
                    })}
                  </ul>

                  {!hasFilters && visibleProjects.length > INITIAL_VISIBLE_COUNT && (
                    <div className={styles.paginationBar}>
                      <p className={styles.paginationSummary}>{english ? `Showing ${displayedCountText} of ${totalCountText} projects` : `نمایش ${displayedCountText} از ${totalCountText} پروژه`}</p>
                      <div className={styles.paginationActions}>
                        {remainingUnfilteredCount > 0 ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setPaginationState((prev) => ({
                                  visibleLimit: Math.min(visibleProjects.length, prev.visibleLimit + LOAD_MORE_STEP),
                                  batchStart: prev.visibleLimit,
                                }))
                              }
                              className={styles.loadMoreBtn}
                            >
                              {english
                                ? `Load ${formatNumber(Math.min(LOAD_MORE_STEP, remainingUnfilteredCount), locale)} more`
                                : `نمایش ${formatNumber(Math.min(LOAD_MORE_STEP, remainingUnfilteredCount), locale)} پروژه بیشتر`}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPaginationState((prev) => ({
                                  visibleLimit: visibleProjects.length,
                                  batchStart: prev.visibleLimit,
                                }))
                              }
                              className={styles.showAllBtn}
                            >
                              {english ? `Show all ${totalCountText} projects` : `نمایش همه ${totalCountText} پروژه`}
                            </button>
                          </>
                        ) : (
                          <button type="button" onClick={() => setPaginationState({ visibleLimit: INITIAL_VISIBLE_COUNT, batchStart: 0 })} className={styles.showAllBtn}>
                            {english ? `Show initial ${formatNumber(INITIAL_VISIBLE_COUNT, locale)}` : `بازگشت به ${formatNumber(INITIAL_VISIBLE_COUNT, locale)} پروژه اول`}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Compact Mobile Floating Filter Button (Visible when scrolled on small screens) */}
          {showFloatingFilterBtn && (
            <m.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }}
              onClick={(e) => openMobileSheet(e.currentTarget)}
              className={styles.mobileFloatingFilter}
              aria-label={english ? 'Open project filters' : 'باز کردن فیلتر پروژه ها'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>
                {english ? 'Filters' : 'فیلتر'}
                {activeFilterCount > 0 ? ` (${formatNumber(activeFilterCount, locale)})` : ''}
              </span>
            </m.button>
          )}

          {/* Mobile Filter Drawer / Bottom Sheet */}
          {mobileSheetOpen && (
            <m.div className={styles.sheetBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }} onClick={closeMobileSheet}>
              <m.form
                id="mobile-projects-filter-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-projects-filter-title"
                variants={modalSheet}
                initial="hidden"
                animate="visible"
                className={styles.mobileSheet}
                onClick={(e) => e.stopPropagation()}
                onSubmit={applyMobileSheet}
              >
                <div className={styles.sheetHeader}>
                  <h2 id="mobile-projects-filter-title" className={styles.sheetTitle}>
                    {english ? 'Filter Projects' : 'فیلتر پروژه ها'}
                  </h2>
                  <button ref={mobileSheetCloseRef} type="button" onClick={closeMobileSheet} aria-label={english ? 'Close filters' : 'بستن فیلترها'} className={styles.sheetCloseBtn}>
                    ×
                  </button>
                </div>

                <div className={styles.sheetBody}>
                  <div className={styles.sheetGroup}>
                    <label htmlFor="mobile-project-search" className={styles.sheetLabel}>
                      {english ? 'Keyword search' : 'جستجوی کلیدواژه'}
                    </label>
                    <input
                      id="mobile-project-search"
                      type="search"
                      value={sheetQuery}
                      onChange={(e) => setSheetQuery(e.target.value)}
                      placeholder={english ? 'Search all 32 projects…' : 'جستجو در همه ۳۲ پروژه…'}
                      className={styles.sheetInput}
                    />
                  </div>

                  <div className={styles.sheetGroup}>
                    <span className={styles.sheetLabel}>{english ? 'Project type' : 'نوع پروژه'}</span>
                    <div className={styles.sheetChipGrid}>
                      <button type="button" aria-pressed={sheetType === ''} onClick={() => setSheetType('')} className={styles.sheetChip}>
                        {english ? 'All' : 'همه'}
                      </button>
                      <button type="button" aria-pressed={sheetType === 'live'} onClick={() => setSheetType(sheetType === 'live' ? '' : 'live')} className={styles.sheetChip}>
                        {english ? 'Live Apps' : 'نسخه آنلاین'}
                      </button>
                      <button type="button" aria-pressed={sheetType === 'repo'} onClick={() => setSheetType(sheetType === 'repo' ? '' : 'repo')} className={styles.sheetChip}>
                        {english ? 'Repositories' : 'مخازن کد'}
                      </button>
                    </div>
                  </div>

                  <div className={styles.sheetGroup}>
                    <span className={styles.sheetLabel}>{english ? 'Team member' : 'عضو تیم'}</span>
                    <div className={styles.sheetChipGrid}>
                      <button type="button" aria-pressed={sheetMemberSlug === ''} onClick={() => setSheetMemberSlug('')} className={styles.sheetChip}>
                        <span>{english ? 'All members' : 'همه اعضا'}</span>
                        <span className={styles.sheetChipCount}>{totalCountText}</span>
                      </button>
                      {members.map((item) => {
                        const displayName = (english ? t.content.team[item.id]?.name : undefined) ?? item.name
                        const memberProjectsCount = formatNumber(projectsForMember(item.id).length, locale)
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={sheetMemberSlug === item.slug}
                            onClick={() => setSheetMemberSlug(sheetMemberSlug === item.slug ? '' : item.slug)}
                            className={styles.sheetChip}
                          >
                            {item.avatar?.src && <img src={item.avatar.src} alt="" width={22} height={22} loading="lazy" decoding="async" className={styles.sheetChipAvatar} />}
                            <span>{displayName}</span>
                            <span className={styles.sheetChipCount}>{memberProjectsCount}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className={styles.sheetGroup}>
                    <span className={styles.sheetLabel}>{english ? 'Top technologies' : 'فناوری های پرتکرار'}</span>
                    <div className={styles.sheetTagList}>
                      {sortedAllTags.slice(0, 14).map((tag) => {
                        const active = sheetTags.some((item) => item.trim().toLowerCase() === tag.trim().toLowerCase())
                        return (
                          <button
                            key={tag}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSheetTags((prev) => (active ? prev.filter((item) => item.trim().toLowerCase() !== tag.trim().toLowerCase()) : [...prev, tag]))}
                            className={styles.sheetChip}
                          >
                            <bdi dir="ltr">{tag}</bdi>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className={styles.sheetFooter}>
                  <button
                    type="button"
                    onClick={() => {
                      resetAllFilters()
                      setMobileSheetOpen(false)
                      lastSheetTriggerRef.current?.focus()
                    }}
                    className={styles.clearBtn}
                  >
                    {english ? 'Reset' : 'پاک کردن'}
                  </button>
                  <button type="submit" className={styles.sheetApplyBtn}>
                    {english ? 'Apply Filters' : 'اعمال فیلترها'}
                  </button>
                </div>
              </m.form>
            </m.div>
          )}
        </section>
      </MotionConfig>
    </LazyMotion>
  )
}
