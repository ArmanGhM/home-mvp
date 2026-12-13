import { LocaleLink } from './LocaleLink'
import defaultCover from '../../assets/articles/related.svg'
import { articleCoverAlt, articleText } from '../data/article-text'
import { useEnglish } from '../layouts/language'
import { ArticleByline } from './ArticleByline'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article, author, featured = false, priorityCover = false }: ArticleCardProps & { featured?: boolean; priorityCover?: boolean }) {
  const english = useEnglish()
  const text = articleText(article, english)
  const coverAlt = articleCoverAlt(article, english)

  return (
    <article className={featured ? `${styles.card} ${styles.cardFeatured}` : styles.card} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <LocaleLink className={styles.mainLink} to={`/blog/${encodeURIComponent(article.slug)}`}>
        <div className={styles.cover}>
          <img
            src={article.cover || defaultCover}
            alt={coverAlt}
            width={640}
            height={360}
            loading={priorityCover ? 'eager' : 'lazy'}
            fetchPriority={priorityCover ? 'high' : undefined}
            decoding="async"
          />
          <span className={styles.readAction} aria-hidden="true">
            <span className={styles.arrow}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <path d={english ? 'M7 17 17 7M7 7h10v10' : 'M17 17 7 7M7 17V7h10'} />
              </svg>
            </span>
          </span>
        </div>

        <div className={styles.body}>
          {text.tags.length > 0 && (
            <p className={styles.topicLine}>
              <span aria-hidden="true" className={styles.topicDiamond} />
              <span>{text.tags.slice(0, 2).join(' · ')}</span>
            </p>
          )}
          <h2>{text.title}</h2>
          <p className={styles.summary}>{text.summary}</p>
          {featured && (
            <span className={styles.readCue}>
              <span>{english ? 'Read article' : 'مطالعه مقاله'}</span>
              <span aria-hidden="true">{english ? '→' : '←'}</span>
            </span>
          )}
        </div>
      </LocaleLink>

      <footer className={styles.meta}>
        <ArticleByline article={article} author={author} hideTags showReadingTime />
      </footer>
    </article>
  )
}
