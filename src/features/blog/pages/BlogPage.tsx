import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useSearchParams } from 'react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articleText } from '../../../shared/data/article-text'
import { articles } from '../../../shared/data/articles'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { useEnglish } from '../../../shared/layouts/language'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE, PRISM_EDITORIAL_EASE, dropdownMenu, fadeIn, modalSheet } from '../../../shared/prism-design/animations/presets'
import styles from './Blog.module.css'

const PAGE_SIZE = 6

function parsePositivePage(raw: string | null): number {
  if (!raw) return 1
  const parsed = Number.parseInt(raw, 10)
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1
}

export function BlogPage() {
  const english = useEnglish()
  const [searchParams, setSearchParams] = useSearchParams()

  const appliedQuery = searchParams.get('q') ?? ''
  const appliedAuthorId = searchParams.get('author') ?? ''
  const rawAppliedTag = searchParams.get('tag')
  const requestedPage = parsePositivePage(searchParams.get('page'))

  // Draft query state paired with appliedQuery so URL changes reset input without useEffect setState
  const [queryDraft, setQueryDraft] = useState<{ base: string; value: string }>({
    base: appliedQuery,
    value: appliedQuery,
  })
  const draftQuery = queryDraft.base === appliedQuery ? queryDraft.value : appliedQuery
  const [sheetDraftQuery, setSheetDraftQuery] = useState(appliedQuery)
  const [sheetDraftAuthorId, setSheetDraftAuthorId] = useState(appliedAuthorId)
  const [sheetDraftTag, setSheetDraftTag] = useState<string | null>(rawAppliedTag)

  const [authorMenuOpen, setAuthorMenuOpen] = useState(false)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [showFloatingFilterBtn, setShowFloatingFilterBtn] = useState(false)

  const controlsSentinelRef = useRef<HTMLDivElement | null>(null)
  const authorWrapRef = useRef<HTMLDivElement | null>(null)
  const authorTriggerRef = useRef<HTMLButtonElement | null>(null)
  const authorOptionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const mobileSheetCloseRef = useRef<HTMLButtonElement | null>(null)
  const lastSheetTriggerRef = useRef<HTMLButtonElement | null>(null)

  const setDraftQuery = (nextValue: string) => {
    setQueryDraft({ base: appliedQuery, value: nextValue })
  }

  const memberMap = useMemo(() => new Map(members.map((member) => [member.id, member])), [])

  const publishingMembers = useMemo(() => {
    const authorIds = new Set(articles.map((article) => article.authorId))
    return members.filter((member) => authorIds.has(member.id))
  }, [])

  const authorArticleCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const article of articles) {
      counts.set(article.authorId, (counts.get(article.authorId) ?? 0) + 1)
    }
    return counts
  }, [])

  const allTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const article of articles) {
      for (const tag of articleText(article, english).tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
      }
    }
    return Array.from(counts.keys())
  }, [english])

  // Match applied tag across localized labels gracefully when switching language
  const selectedTag = useMemo(() => {
    if (!rawAppliedTag) return null
    if (allTags.includes(rawAppliedTag)) return rawAppliedTag
    const targetLower = rawAppliedTag.trim().toLowerCase()
    const matchIndex = articles.findIndex((a) => [...a.tags, ...(a.english?.tags ?? [])].some((t) => t.toLowerCase() === targetLower))
    if (matchIndex === -1) return rawAppliedTag
    const matchedArticle = articles[matchIndex]
    if (!matchedArticle) return rawAppliedTag
    const faIdx = matchedArticle.tags.findIndex((t) => t.toLowerCase() === targetLower)
    const enIdx = matchedArticle.english?.tags.findIndex((t) => t.toLowerCase() === targetLower) ?? -1
    const localizedTags = articleText(matchedArticle, english).tags
    const idx = faIdx >= 0 ? faIdx : enIdx
    return idx >= 0 && localizedTags[idx] ? localizedTags[idx] : rawAppliedTag
  }, [allTags, english, rawAppliedTag])

  const normalizedQuery = appliedQuery.trim().toLocaleLowerCase()

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const text = articleText(article, english)
      const author = memberMap.get(article.authorId)
      const authorName = author ? memberText(author, english).name : ''
      if (appliedAuthorId && article.authorId !== appliedAuthorId) return false
      if (selectedTag && !text.tags.includes(selectedTag)) return false
      if (!normalizedQuery) return true
      const haystack = [text.title, text.summary, ...text.tags, authorName].join(' ').toLocaleLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [appliedAuthorId, english, memberMap, normalizedQuery, selectedTag])

  const isFiltered = Boolean(normalizedQuery || selectedTag || appliedAuthorId)
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE))
  const currentPage = Math.min(requestedPage, totalPages)

  // Keep URL clamped when totalPages shrinks below requested page
  useEffect(() => {
    if (requestedPage > totalPages) {
      const next = new URLSearchParams(searchParams)
      if (totalPages <= 1) next.delete('page')
      else next.set('page', String(totalPages))
      setSearchParams(next, { replace: true })
    }
  }, [requestedPage, searchParams, setSearchParams, totalPages])

  const displayedArticles = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filteredArticles.slice(start, start + PAGE_SIZE)
  }, [currentPage, filteredArticles])

  const activeFilterCount = (normalizedQuery ? 1 : 0) + (selectedTag ? 1 : 0) + (appliedAuthorId ? 1 : 0)
  const selectedAuthor = appliedAuthorId ? memberMap.get(appliedAuthorId) : undefined
  const numFmt = useMemo(() => new Intl.NumberFormat(english ? 'en-US' : 'fa-IR'), [english])
  const countLabel = numFmt.format(filteredArticles.length)
  const totalLabel = numFmt.format(articles.length)
  const allAuthorsLabel = english ? 'All authors' : 'همه نویسندگان'

  useEffect(() => {
    const sentinel = controlsSentinelRef.current
    if (!sentinel) return

    const syncFloatingState = () => {
      const rect = sentinel.getBoundingClientRect()
      setShowFloatingFilterBtn(rect.top < 80 || window.scrollY > 220)
    }

    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return
          setShowFloatingFilterBtn((!entry.isIntersecting && entry.boundingClientRect.top < 120) || window.scrollY > 220)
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

  // Mobile sheet scroll lock + Escape close + focus restore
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

  useEffect(() => {
    if (!authorMenuOpen) return
    const activeOptIdx = appliedAuthorId ? publishingMembers.findIndex((m) => m.id === appliedAuthorId) + 1 : 0
    authorOptionRefs.current[Math.max(0, activeOptIdx)]?.focus()

    const handlePointerDown = (event: PointerEvent) => {
      if (authorWrapRef.current && !authorWrapRef.current.contains(event.target as Node)) {
        setAuthorMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setAuthorMenuOpen(false)
        authorTriggerRef.current?.focus()
      }
    }
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [authorMenuOpen, appliedAuthorId, publishingMembers])

  function commitFilters(nextQuery: string, nextAuthorId: string, nextTag: string | null) {
    const next = new URLSearchParams(searchParams)
    const trimmed = nextQuery.trim()
    if (trimmed) next.set('q', trimmed)
    else next.delete('q')

    if (nextAuthorId) next.set('author', nextAuthorId)
    else next.delete('author')

    if (nextTag) next.set('tag', nextTag)
    else next.delete('tag')

    next.delete('page')
    setSearchParams(next)
  }

  function handleDesktopSubmit(event: FormEvent) {
    event.preventDefault()
    commitFilters(draftQuery, appliedAuthorId, selectedTag)
  }

  function resetAllFilters() {
    setQueryDraft({ base: '', value: '' })
    setSheetDraftQuery('')
    setSheetDraftAuthorId('')
    setSheetDraftTag(null)
    setAuthorMenuOpen(false)
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('author')
    next.delete('tag')
    next.delete('page')
    setSearchParams(next)
  }

  function goToPage(nextPage: number) {
    const clamped = Math.max(1, Math.min(totalPages, nextPage))
    const next = new URLSearchParams(searchParams)
    if (clamped <= 1) next.delete('page')
    else next.set('page', String(clamped))
    setSearchParams(next)
    window.scrollTo?.({ top: 0, behavior: 'smooth' })
  }

  function selectDesktopAuthor(authorId: string) {
    setAuthorMenuOpen(false)
    commitFilters(draftQuery, authorId, selectedTag)
    authorTriggerRef.current?.focus()
  }

  function selectDesktopTag(tag: string | null) {
    commitFilters(draftQuery, appliedAuthorId, tag)
  }

  function openMobileSheet(trigger: HTMLButtonElement | null) {
    lastSheetTriggerRef.current = trigger
    setSheetDraftQuery(appliedQuery)
    setSheetDraftAuthorId(appliedAuthorId)
    setSheetDraftTag(selectedTag)
    setMobileSheetOpen(true)
  }

  function closeMobileSheet() {
    setMobileSheetOpen(false)
    lastSheetTriggerRef.current?.focus()
  }

  function applyMobileSheet(event: FormEvent) {
    event.preventDefault()
    commitFilters(sheetDraftQuery, sheetDraftAuthorId, sheetDraftTag)
    setMobileSheetOpen(false)
    lastSheetTriggerRef.current?.focus()
  }

  function handleOptionKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    const totalOptions = publishingMembers.length + 1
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
      authorOptionRefs.current[nextIndex]?.focus()
    }
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
  const hasDraftQueryChanges = draftQuery.trim() !== appliedQuery.trim()

  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <section aria-labelledby="page-title" className={styles.blogPage}>
          <meta
            name="description"
            content={
              english
                ? 'Read the PRISM4 team journal: experiences, ideas and practical articles about web development, React and interface design.'
                : 'وبلاگ تیم PRISM4؛ تجربه ها، ایده ها و مقاله های کاربردی درباره توسعه وب، ری اکت و طراحی رابط کاربری.'
            }
          />

          <header className={styles.intro}>
            <div className={styles.introText}>
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.eyebrowDiamond} />
                <span aria-hidden="true" className={styles.eyebrowRule} />
                <span>{english ? 'From the team journal' : 'از نوشته های تیم ما بخوانید'}</span>
              </p>
              <h1 className={styles.listTitle} id="page-title" tabIndex={-1} data-document-title={english ? 'Blog | PRISM4' : 'وبلاگ | PRISM4'}>
                {english ? (
                  <>
                    Ideas and experiences in <br className={styles.titleBreak} />
                    <span>development</span> and <span>design</span>.
                  </>
                ) : (
                  <>
                    از تجربه ها و ایده ها <br className={styles.titleBreak} />
                    تا <span>توسعه وب</span> و <span>طراحی</span>.
                  </>
                )}
              </h1>
              <p className={styles.introLead}>
                {english
                  ? 'Notes from the PRISM4 engineers on TypeScript design patterns, routing contracts, web performance, and team workflows.'
                  : 'یادداشت های فنی اعضای PRISM4 درباره تایپ اسکریپت، مسیریابی، کارایی وب، طراحی سیستم ها و تجربه یادگیری برنامه نویسی.'}
              </p>
            </div>

            <div className={styles.introStats}>
              <p className={styles.countSummary} aria-live="polite">
                <span className={styles.countHighlight}>{countLabel}</span>
                <span>{isFiltered ? (english ? `of ${totalLabel} articles` : `از ${totalLabel} مقاله`) : english ? 'published articles' : 'مقاله منتشرشده'}</span>
              </p>
              <p className={styles.pageMeta}>{english ? `Page ${numFmt.format(currentPage)} of ${numFmt.format(totalPages)}` : `صفحه ${numFmt.format(currentPage)} از ${numFmt.format(totalPages)}`}</p>
            </div>
          </header>

          <div ref={controlsSentinelRef} aria-hidden="true" className={styles.controlsSentinel} />

          {/* Mobile Compact Sticky Filter Trigger (< 900px) */}
          <div className={styles.mobileTriggerBar}>
            <div className={styles.mobileTriggerActions}>
              <button
                type="button"
                onClick={(e) => openMobileSheet(e.currentTarget)}
                className={activeFilterCount > 0 ? `${styles.mobileTriggerBtn} ${styles.mobileTriggerBtnActive}` : styles.mobileTriggerBtn}
                aria-expanded={mobileSheetOpen}
                aria-controls="mobile-blog-filter-dialog"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                <span>{english ? 'Filters' : 'فیلترها'}</span>
                {activeFilterCount > 0 && <span className={styles.mobileFilterBadge}>{numFmt.format(activeFilterCount)}</span>}
              </button>

              {isFiltered && (
                <button type="button" onClick={resetAllFilters} className={styles.clearInlineBtn}>
                  {english ? 'Clear filters' : 'پاک کردن'}
                </button>
              )}
            </div>

            <span className={styles.mobileResultCount} aria-live="polite">
              {isFiltered ? (english ? `${countLabel} of ${totalLabel}` : `${countLabel} از ${totalLabel} مقاله`) : english ? `${totalLabel} articles` : `${totalLabel} مقاله`}
            </span>
          </div>

          {/* Selected Filter Chips Displayed Near Mobile Listing (< 900px) */}
          {isFiltered && (
            <div className={styles.mobileAppliedStrip} aria-label={english ? 'Applied filters' : 'فیلترهای فعال'}>
              <span className={styles.activeFilterStatus}>{english ? `Showing ${countLabel} matching articles` : `نمایش ${countLabel} مقاله منطبق`}</span>
              <div className={styles.activeChipGroup}>
                {appliedQuery.trim() && (
                  <button
                    type="button"
                    aria-label={english ? `Remove query filter ${appliedQuery.trim()}` : `حذف فیلتر جستجو ${appliedQuery.trim()}`}
                    onClick={() => {
                      setDraftQuery('')
                      commitFilters('', appliedAuthorId, selectedTag)
                    }}
                    className={styles.activeChipBtn}
                  >
                    <span aria-hidden="true">×</span>
                    <span>
                      {english ? 'Query: ' : 'جستجو: '}
                      {appliedQuery.trim()}
                    </span>
                  </button>
                )}
                {selectedAuthor && (
                  <button
                    type="button"
                    aria-label={english ? `Remove author filter ${memberText(selectedAuthor, english).name}` : `حذف فیلتر نویسنده ${memberText(selectedAuthor, english).name}`}
                    onClick={() => commitFilters(appliedQuery, '', selectedTag)}
                    className={styles.activeChipBtn}
                  >
                    <span aria-hidden="true">×</span>
                    <span>{memberText(selectedAuthor, english).name}</span>
                  </button>
                )}
                {selectedTag && (
                  <button
                    type="button"
                    aria-label={english ? `Remove topic filter ${selectedTag}` : `حذف فیلتر موضوع ${selectedTag}`}
                    onClick={() => commitFilters(appliedQuery, appliedAuthorId, null)}
                    className={styles.activeChipBtn}
                  >
                    <span aria-hidden="true">×</span>
                    <span>{selectedTag}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Desktop Filter Bar (>= 900px) */}
          <div className={styles.controlsBar} role="region" aria-label={english ? 'Filter articles' : 'فیلتر مقاله ها'}>
            <div className={styles.controlsTopRow}>
              <form onSubmit={handleDesktopSubmit} className={styles.searchForm}>
                <label className={styles.searchField}>
                  <span className={styles.srOnly}>{english ? 'Search articles' : 'جستجو در مقاله ها'}</span>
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
                    className={styles.searchIcon}
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    type="search"
                    value={draftQuery}
                    onChange={(event) => setDraftQuery(event.target.value)}
                    placeholder={english ? 'Search titles, topics, or authors…' : 'جستجو در عنوان، موضوع یا نویسنده…'}
                    className={styles.searchInput}
                  />
                </label>
                <button type="submit" className={hasDraftQueryChanges ? `${styles.searchSubmitBtn} ${styles.searchSubmitBtnDirty}` : styles.searchSubmitBtn}>
                  {english ? 'Search' : 'جستجو'}
                </button>
              </form>

              {publishingMembers.length > 0 && (
                <div ref={authorWrapRef} className={styles.authorSelectWrap}>
                  <button
                    ref={authorTriggerRef}
                    id="blog-author-filter"
                    type="button"
                    aria-label={english ? 'Filter by author' : 'فیلتر بر اساس نویسنده'}
                    aria-haspopup="listbox"
                    aria-expanded={authorMenuOpen}
                    onClick={() => setAuthorMenuOpen((open) => !open)}
                    onKeyDown={(event) => {
                      if (!authorMenuOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
                        event.preventDefault()
                        setAuthorMenuOpen(true)
                      }
                    }}
                    className={appliedAuthorId ? `${styles.authorTrigger} ${styles.authorTriggerActive}` : styles.authorTrigger}
                  >
                    <span className={styles.authorTriggerAvatarWrap} aria-hidden="true">
                      {selectedAuthor?.avatar?.src ? (
                        <img src={selectedAuthor.avatar.src} alt="" width={28} height={28} loading="eager" decoding="async" className={styles.authorTriggerThumb} />
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      )}
                    </span>
                    <span className={styles.authorTriggerLabel}>{selectedAuthor ? memberText(selectedAuthor, english).name : allAuthorsLabel}</span>
                    <span className={styles.authorTriggerCount}>{numFmt.format(selectedAuthor ? (authorArticleCounts.get(selectedAuthor.id) ?? 0) : articles.length)}</span>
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
                      className={authorMenuOpen ? `${styles.authorChevron} ${styles.authorChevronOpen}` : styles.authorChevron}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {authorMenuOpen && (
                    <m.div role="listbox" aria-label={english ? 'Select an author' : 'انتخاب نویسنده'} className={styles.authorMenu} variants={dropdownMenu} initial="hidden" animate="visible">
                      <button
                        ref={(el) => {
                          authorOptionRefs.current[0] = el
                        }}
                        type="button"
                        role="option"
                        aria-selected={appliedAuthorId === ''}
                        onClick={() => selectDesktopAuthor('')}
                        onKeyDown={(event) => handleOptionKeyDown(event, 0)}
                        className={appliedAuthorId === '' ? `${styles.authorOption} ${styles.authorOptionSelected}` : styles.authorOption}
                      >
                        <span className={styles.authorOptionThumbWrap} aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 3 21 19 3 19" />
                          </svg>
                        </span>
                        <span className={styles.authorOptionText}>
                          <span className={styles.authorOptionName}>{allAuthorsLabel}</span>
                          <span className={styles.authorOptionMeta}>{english ? 'All published voices' : 'نمایش نوشته های تمام اعضا'}</span>
                        </span>
                        <span className={styles.authorOptionEnd}>
                          <span className={styles.authorOptionCount}>{totalLabel}</span>
                          {appliedAuthorId === '' && (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="m5 12 5 5L20 7" />
                            </svg>
                          )}
                        </span>
                      </button>

                      {publishingMembers.map((member, index) => {
                        const localized = memberText(member, english)
                        const selected = appliedAuthorId === member.id
                        const count = authorArticleCounts.get(member.id) ?? 0
                        return (
                          <button
                            key={member.id}
                            ref={(el) => {
                              authorOptionRefs.current[index + 1] = el
                            }}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => selectDesktopAuthor(member.id)}
                            onKeyDown={(event) => handleOptionKeyDown(event, index + 1)}
                            className={selected ? `${styles.authorOption} ${styles.authorOptionSelected}` : styles.authorOption}
                          >
                            <span className={styles.authorOptionThumbWrap} aria-hidden="true">
                              {member.avatar ? (
                                <img src={member.avatar.src} alt="" width={34} height={34} loading="lazy" decoding="async" className={styles.authorOptionThumb} />
                              ) : (
                                <span>{localized.name.slice(0, 1)}</span>
                              )}
                            </span>
                            <span className={styles.authorOptionText}>
                              <span className={styles.authorOptionName}>{localized.name}</span>
                              <span className={styles.authorOptionMeta}>{localized.projectRole || localized.role}</span>
                            </span>
                            <span className={styles.authorOptionEnd}>
                              <span className={styles.authorOptionCount}>{numFmt.format(count)}</span>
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
              )}
            </div>

            {allTags.length > 0 && (
              <div className={styles.tagFilterRow} role="group" aria-label={english ? 'Filter by topic' : 'فیلتر بر اساس موضوع'}>
                <button
                  type="button"
                  aria-pressed={selectedTag === null}
                  onClick={() => selectDesktopTag(null)}
                  className={selectedTag === null ? `${styles.filterTab} ${styles.filterTabActive}` : styles.filterTab}
                >
                  {english ? 'All topics' : 'همه موضوعات'}
                </button>
                {allTags.map((tag) => {
                  const active = selectedTag === tag
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectDesktopTag(active ? null : tag)}
                      className={active ? `${styles.filterTab} ${styles.filterTabActive}` : styles.filterTab}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            )}

            {isFiltered && (
              <div className={styles.activeFilterStrip}>
                <span className={styles.activeFilterStatus}>{english ? `Showing ${countLabel} matching articles` : `نمایش ${countLabel} مقاله منطبق`}</span>
                <div className={styles.activeChipGroup}>
                  {appliedQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setDraftQuery('')
                        commitFilters('', appliedAuthorId, selectedTag)
                      }}
                      className={styles.activeChipBtn}
                    >
                      <span aria-hidden="true">×</span>
                      <span>
                        {english ? 'Query: ' : 'جستجو: '}
                        {appliedQuery.trim()}
                      </span>
                    </button>
                  )}
                  {selectedAuthor && (
                    <button type="button" onClick={() => commitFilters(appliedQuery, '', selectedTag)} className={styles.activeChipBtn}>
                      <span aria-hidden="true">×</span>
                      <span>{memberText(selectedAuthor, english).name}</span>
                    </button>
                  )}
                  {selectedTag && (
                    <button type="button" onClick={() => commitFilters(appliedQuery, appliedAuthorId, null)} className={styles.activeChipBtn}>
                      <span aria-hidden="true">×</span>
                      <span>{selectedTag}</span>
                    </button>
                  )}
                  <button type="button" onClick={resetAllFilters} className={styles.clearInlineBtn}>
                    {english ? 'Clear filters' : 'پاک کردن فیلترها'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <m.div className={styles.emptyState} variants={fadeIn} initial="hidden" animate="visible">
              <p>
                {articles.length === 0
                  ? english
                    ? 'No posts have been published yet.'
                    : 'هنوز نوشته ای منتشر نشده است.'
                  : english
                    ? 'No articles match your current search or topic filter.'
                    : 'مقاله ای مطابق با جستجو یا موضوع انتخاب شده پیدا نشد.'}
              </p>
              {isFiltered && (
                <button type="button" className={styles.resetButton} onClick={resetAllFilters}>
                  {english ? 'Reset filters' : 'پاک کردن فیلترها'}
                </button>
              )}
            </m.div>
          ) : (
            <m.div
              key={`${currentPage}-${appliedAuthorId}-${selectedTag ?? ''}-${normalizedQuery}`}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: PRISM_DURATION.base, ease: PRISM_EDITORIAL_EASE }}
              className={styles.listing}
            >
              <div className={styles.grid}>
                {displayedArticles.map((article, index) => {
                  const author = memberMap.get(article.authorId)
                  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
                  return <ArticleCard key={article.slug} article={article} author={author} priorityCover={index < 3 && currentPage === 1 && !isFiltered} />
                })}
              </div>

              {totalPages > 1 && (
                <nav aria-label={english ? 'Article pagination' : 'صفحه بندی مقاله ها'} className={styles.paginationNav}>
                  <button type="button" disabled={currentPage <= 1} onClick={() => goToPage(currentPage - 1)} className={styles.pageBtn}>
                    {english ? 'Previous' : 'قبلی'}
                  </button>

                  <div className={styles.pageNumberList}>
                    {pageNumbers.map((pageNumber) => {
                      const isCurrent = pageNumber === currentPage
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          aria-label={english ? `Page ${pageNumber}` : `صفحه ${numFmt.format(pageNumber)}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => goToPage(pageNumber)}
                          className={isCurrent ? `${styles.pageNumberBtn} ${styles.pageNumberBtnActive}` : styles.pageNumberBtn}
                        >
                          {numFmt.format(pageNumber)}
                        </button>
                      )
                    })}
                  </div>

                  <button type="button" disabled={currentPage >= totalPages} onClick={() => goToPage(currentPage + 1)} className={styles.pageBtn}>
                    {english ? 'Next' : 'بعدی'}
                  </button>
                </nav>
              )}
            </m.div>
          )}

          {showFloatingFilterBtn && (
            <m.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }}
              onClick={(e) => openMobileSheet(e.currentTarget)}
              className={styles.mobileFloatingFilter}
              aria-label={english ? 'Open article filters' : 'باز کردن فیلتر مقاله ها'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>
                {english ? 'Filters' : 'فیلترها'}
                {activeFilterCount > 0 ? ` (${numFmt.format(activeFilterCount)})` : ''}
              </span>
            </m.button>
          )}

          {mobileSheetOpen && (
            <m.div className={styles.sheetBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }} onClick={closeMobileSheet}>
              <m.form
                id="mobile-blog-filter-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-blog-filter-title"
                variants={modalSheet}
                initial="hidden"
                animate="visible"
                className={styles.mobileSheet}
                onClick={(e) => e.stopPropagation()}
                onSubmit={applyMobileSheet}
              >
                <div className={styles.sheetHeader}>
                  <h2 id="mobile-blog-filter-title" className={styles.sheetTitle}>
                    {english ? 'Filter Articles' : 'فیلتر مقاله ها'}
                  </h2>
                  <button ref={mobileSheetCloseRef} type="button" onClick={closeMobileSheet} aria-label={english ? 'Close filters' : 'بستن فیلترها'} className={styles.sheetCloseBtn}>
                    ×
                  </button>
                </div>

                <div className={styles.sheetBody}>
                  <div className={styles.sheetGroup}>
                    <label htmlFor="mobile-blog-search" className={styles.sheetLabel}>
                      {english ? 'Search' : 'جستجو'}
                    </label>
                    <input
                      id="mobile-blog-search"
                      type="search"
                      value={sheetDraftQuery}
                      onChange={(event) => setSheetDraftQuery(event.target.value)}
                      placeholder={english ? 'Search titles, topics, or authors…' : 'جستجو در عنوان، موضوع یا نویسنده…'}
                      className={styles.sheetInput}
                    />
                  </div>

                  {publishingMembers.length > 0 && (
                    <div className={styles.sheetGroup}>
                      <span className={styles.sheetLabel}>{english ? 'Author' : 'نویسنده'}</span>
                      <div className={styles.sheetChipList}>
                        <button type="button" aria-pressed={sheetDraftAuthorId === ''} onClick={() => setSheetDraftAuthorId('')} className={styles.sheetChip}>
                          <span>{allAuthorsLabel}</span>
                          <span className={styles.sheetChipCount}>{totalLabel}</span>
                        </button>
                        {publishingMembers.map((member) => {
                          const localized = memberText(member, english)
                          const count = authorArticleCounts.get(member.id) ?? 0
                          return (
                            <button
                              key={member.id}
                              type="button"
                              aria-pressed={sheetDraftAuthorId === member.id}
                              onClick={() => setSheetDraftAuthorId(sheetDraftAuthorId === member.id ? '' : member.id)}
                              className={styles.sheetChip}
                            >
                              {member.avatar?.src && <img src={member.avatar.src} alt="" width={22} height={22} loading="lazy" decoding="async" className={styles.sheetChipAvatar} />}
                              <span>{localized.name}</span>
                              <span className={styles.sheetChipCount}>{numFmt.format(count)}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  <div className={styles.sheetGroup}>
                    <span className={styles.sheetLabel}>{english ? 'Topics' : 'موضوعات'}</span>
                    <div className={styles.sheetChipList}>
                      <button type="button" aria-pressed={sheetDraftTag === null} onClick={() => setSheetDraftTag(null)} className={styles.sheetChip}>
                        {english ? 'All topics' : 'همه'}
                      </button>
                      {allTags.map((tag) => (
                        <button key={tag} type="button" aria-pressed={sheetDraftTag === tag} onClick={() => setSheetDraftTag(sheetDraftTag === tag ? null : tag)} className={styles.sheetChip}>
                          {tag}
                        </button>
                      ))}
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
                    className={styles.clearInlineBtn}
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
