import { LocaleLink } from './LocaleLink'
import { articleReadingMinutes, articleText } from '../data/article-text'
import { memberText } from '../data/member-text'
import { useEnglish } from '../layouts/language'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleByline.module.css'

const persianDate = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  numberingSystem: 'arabext',
  dateStyle: 'long',
  timeZone: 'UTC',
})

const englishDate = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function ArticleByline({
  article,
  author,
  firstTagOnly = false,
  showReadingTime = true,
  hideTags = false,
}: ArticleCardProps & { firstTagOnly?: boolean; showReadingTime?: boolean; hideTags?: boolean }) {
  const english = useEnglish()
  const text = articleText(article, english)
  const localizedAuthor = memberText(author, english)
  const minutes = articleReadingMinutes(article, english)
  const formattedMinutes = new Intl.NumberFormat(english ? 'en-US' : 'fa-IR').format(minutes)
  const tags = hideTags ? [] : firstTagOnly ? text.tags.slice(0, 1) : text.tags

  return (
    <div className={styles.byline}>
      <div className={styles.details}>
        <LocaleLink className={styles.author} to={`/team/${encodeURIComponent(author.slug)}`}>
          {author.avatar && <img src={author.avatar.thumbnail ?? author.avatar.src} alt="" width={32} height={32} loading="lazy" decoding="async" />}
          <span>{localizedAuthor.name}</span>
        </LocaleLink>
        <span className={styles.sep} aria-hidden="true">
          ·
        </span>
        <time lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} dateTime={article.publishedAt}>
          {(english ? englishDate : persianDate).format(new Date(article.publishedAt))}
        </time>
        {showReadingTime && (
          <>
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
            <span className={styles.readingTime}>{english ? `${formattedMinutes} min read` : `${formattedMinutes} دقیقه مطالعه`}</span>
          </>
        )}
      </div>

      {tags.length > 0 && (
        <ul className={styles.tags} aria-label={english ? 'Article topics' : 'موضوعات مقاله'}>
          {tags.map((tag) => (
            <li className={styles.tag} key={tag}>
              <bdi>{tag}</bdi>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
