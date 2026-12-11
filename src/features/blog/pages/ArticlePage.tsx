import { useState } from 'react'
import { Link, useParams } from 'react-router'
import defaultCover from '../../../assets/articles/related.svg'
import { ArticleByline } from '../../../shared/components/ArticleByline'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { articleText } from '../../../shared/data/article-text'
import { members } from '../../../shared/data/members'
import { adjacentArticles, findArticle, suggestedArticles } from '../../../shared/data/selectors'
import { useEnglish } from '../../../shared/layouts/language'
import styles from './Blog.module.css'

export function ArticlePage() {
  const english = useEnglish()
  const { slug } = useParams()
  const article = findArticle(slug)
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)

  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')

  const text = articleText(article, english)
  const suggestions = suggestedArticles(article).slice(0, 2)
  const { previous, next } = adjacentArticles(article)
  const copied = copiedSlug === article.slug

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code)
      setCopiedSlug(article.slug)
      window.setTimeout(() => {
        setCopiedSlug((current) => (current === article.slug ? null : current))
      }, 2200)
    } catch {
      setCopiedSlug(null)
    }
  }

  return (
    <div className={styles.articleLayout}>
      <div className={styles.articleTopRow}>
        <Link to="/blog" className={styles.backToBlog}>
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
            className={styles.backArrow}
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>{english ? 'Back to blog' : 'بازگشت به وبلاگ'}</span>
        </Link>
      </div>

      <article className={styles.story} aria-labelledby="page-title">
        <meta name="description" content={text.summary} />

        <header className={styles.storyHeader}>
          <h1 id="page-title" className={styles.storyTitle} tabIndex={-1} data-document-title={`${text.title} | PRISM4`}>
            {text.title}
          </h1>
          <p className={styles.storyDeck}>{text.summary}</p>
          <ArticleByline article={article} author={author} showReadingTime />
        </header>

        <figure className={styles.storyCoverFrame}>
          <img src={article.cover || defaultCover} alt={text.title} width={640} height={360} loading="eager" fetchPriority="high" decoding="async" className={styles.storyCover} />
        </figure>

        {text.sections && text.sections.length > 0 && (
          <nav className={styles.toc} aria-label={english ? 'Article sections' : 'فهرست بخش‌های مقاله'}>
            <p className={styles.tocHeading}>{english ? 'In this article' : 'در این مقاله'}</p>
            <ol className={styles.tocList}>
              {text.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#section-${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={styles.storyBody}>
          {text.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {text.sections?.map((section) => (
            <section key={section.id} className={styles.articleSection} aria-labelledby={`section-${section.id}`}>
              <h2 id={`section-${section.id}`}>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </section>
          ))}

          {article.codeExample && (
            <figure className={styles.example}>
              <div className={styles.exampleHeader}>
                <figcaption>{(english && article.english?.codeCaption) || article.codeExample.caption}</figcaption>
                <button type="button" className={styles.copyButton} onClick={() => handleCopyCode(article.codeExample!.code)}>
                  {copied ? (english ? 'Copied' : 'کپی شد') : english ? 'Copy code' : 'کپی کد'}
                </button>
              </div>
              <pre dir="ltr" tabIndex={0}>
                <code>{article.codeExample.code}</code>
              </pre>
            </figure>
          )}

          {article.sources && article.sources.length > 0 && (
            <section className={styles.sourcesSection} aria-labelledby="article-sources">
              <h2 id="article-sources">{english ? 'Sources and further reference' : 'منابع و مطالعه تکمیلی'}</h2>
              <ul className={styles.sourcesList}>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <bdi>{source.title}</bdi>
                      <span aria-hidden="true" className={styles.sourceArrow}>
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>

      {(previous || next) && (
        <nav className={styles.articlePager} aria-label={english ? 'Previous and next articles' : 'مقاله قبلی و بعدی'}>
          {previous ? (
            <Link to={`/blog/${encodeURIComponent(previous.slug)}`} className={styles.pagerCard}>
              <span className={styles.pagerLabel}>
                <span aria-hidden="true">{english ? '←' : '→'}</span>
                <span>{english ? 'Newer article' : 'مقاله جدیدتر'}</span>
              </span>
              <span className={styles.pagerTitle}>{articleText(previous, english).title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link to={`/blog/${encodeURIComponent(next.slug)}`} className={`${styles.pagerCard} ${styles.pagerCardEnd}`}>
              <span className={styles.pagerLabel}>
                <span>{english ? 'Older article' : 'مقاله قبلی'}</span>
                <span aria-hidden="true">{english ? '→' : '←'}</span>
              </span>
              <span className={styles.pagerTitle}>{articleText(next, english).title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      {suggestions.length > 0 && (
        <section className={styles.relatedSection} aria-labelledby="more-articles">
          <h2 id="more-articles" className={styles.relatedHeading}>
            {english ? 'Further reading' : 'برای مطالعهٔ بیشتر'}
          </h2>
          <div className={styles.relatedGrid}>
            {suggestions.map((suggestion) => {
              const suggestionAuthor = members.find((member) => member.id === suggestion.authorId)
              if (!suggestionAuthor) return null
              return <ArticleCard key={suggestion.slug} article={suggestion} author={suggestionAuthor} />
            })}
          </div>
        </section>
      )}
    </div>
  )
}
