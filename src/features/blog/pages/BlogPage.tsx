import { useMemo, useState } from 'react'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articleText } from '../../../shared/data/article-text'
import { articles } from '../../../shared/data/articles'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { useEnglish } from '../../../shared/layouts/language'
import styles from './Blog.module.css'

export function BlogPage() {
  const english = useEnglish()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const memberMap = useMemo(() => new Map(members.map((member) => [member.id, member])), [])

  const allTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const article of articles) {
      for (const tag of articleText(article, english).tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
      }
    }
    return Array.from(counts.keys())
  }, [english])

  const selectedTag = activeTag && allTags.includes(activeTag) ? activeTag : null
  const normalizedQuery = query.trim().toLocaleLowerCase()

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const text = articleText(article, english)
      const author = memberMap.get(article.authorId)
      const authorName = author ? memberText(author, english).name : ''
      if (selectedTag && !text.tags.includes(selectedTag)) return false
      if (!normalizedQuery) return true
      const haystack = [text.title, text.summary, ...text.tags, authorName].join(' ').toLocaleLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [english, memberMap, normalizedQuery, selectedTag])

  const isFiltered = Boolean(normalizedQuery || selectedTag)
  const leadArticle = !isFiltered && filteredArticles.length > 1 ? filteredArticles[0] : undefined
  const gridArticles = leadArticle ? filteredArticles.slice(1) : filteredArticles

  const countLabel = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR').format(filteredArticles.length)
  const totalLabel = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR').format(articles.length)

  return (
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
              : 'یادداشت‌های فنی اعضای PRISM4 درباره تایپ‌اسکریپت، مسیریابی، کارایی وب، طراحی سیستم‌ها و تجربه یادگیری برنامه‌نویسی.'}
          </p>
        </div>

        <p className={styles.countSummary} aria-live="polite">
          <span className={styles.countHighlight}>{countLabel}</span>
          <span>{isFiltered ? (english ? `of ${totalLabel} articles` : `از ${totalLabel} مقاله`) : english ? 'published articles' : 'مقاله منتشرشده'}</span>
        </p>
      </header>

      <div className={styles.controlsBar} role="region" aria-label={english ? 'Filter articles' : 'فیلتر مقاله‌ها'}>
        <label className={styles.searchField}>
          <span className={styles.srOnly}>{english ? 'Search articles' : 'جستجو در مقاله‌ها'}</span>
          <svg
            width="17"
            height="17"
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
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={english ? 'Search titles, topics, or authors…' : 'جستجو در عنوان، موضوع یا نویسنده…'}
            className={styles.searchInput}
          />
        </label>

        {allTags.length > 0 && (
          <div className={styles.tagFilterRow} role="group" aria-label={english ? 'Filter by topic' : 'فیلتر بر اساس موضوع'}>
            <button
              type="button"
              aria-pressed={selectedTag === null}
              onClick={() => setActiveTag(null)}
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
                  onClick={() => setActiveTag(active ? null : tag)}
                  className={active ? `${styles.filterTab} ${styles.filterTabActive}` : styles.filterTab}
                >
                  {tag}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {filteredArticles.length === 0 ? (
        <div className={styles.emptyState}>
          <p>
            {articles.length === 0
              ? english
                ? 'No posts have been published yet.'
                : 'هنوز نوشته‌ای منتشر نشده است.'
              : english
                ? 'No articles match your current search or topic filter.'
                : 'مقاله‌ای مطابق با جستجو یا موضوع انتخاب‌شده پیدا نشد.'}
          </p>
          {isFiltered && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => {
                setQuery('')
                setActiveTag(null)
              }}
            >
              {english ? 'Reset filters' : 'پاک کردن فیلترها'}
            </button>
          )}
        </div>
      ) : (
        <div className={styles.listing}>
          {leadArticle &&
            (() => {
              const author = memberMap.get(leadArticle.authorId)
              if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
              return (
                <div className={styles.featuredSlot}>
                  <ArticleCard article={leadArticle} author={author} featured priorityCover />
                </div>
              )
            })()}

          {gridArticles.length > 0 && (
            <div className={styles.grid}>
              {gridArticles.map((article) => {
                const author = memberMap.get(article.authorId)
                if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
                return <ArticleCard key={article.slug} article={article} author={author} />
              })}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
