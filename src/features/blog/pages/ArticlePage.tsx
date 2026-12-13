import { lazy, Suspense, useState } from 'react'
import { useParams } from 'react-router'
import defaultCover from '../../../assets/articles/related.svg'
import { ArticleByline } from '../../../shared/components/ArticleByline'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { LocaleLink } from '../../../shared/components/LocaleLink'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { articleText } from '../../../shared/data/article-text'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { projectText } from '../../../shared/data/project-text'
import { adjacentArticles, findArticle, relatedProjectsForArticle, suggestedArticles } from '../../../shared/data/selectors'
import { useEnglish } from '../../../shared/layouts/language'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { useTheme } from '../../../shared/prism-design/hooks/useTheme'
import { formatDate, formatNumber } from '../../../shared/prism-design/i18n'
import { StaticCodeBlock } from '../components/StaticCodeBlock'
import styles from './Blog.module.css'

const CodePlayground = lazy(() => import('../components/CodePlayground').then((m) => ({ default: m.CodePlayground })))

function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 180))
}

export function ArticlePage() {
  const english = useEnglish()
  const { theme } = useTheme()
  const locale = english ? 'en' : 'fa'
  const { slug } = useParams()
  const article = findArticle(slug)
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)

  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسنده مقاله در فهرست اعضا پیدا نشد.')

  const text = articleText(article, english)
  const localizedAuthor = memberText(author, english)
  const suggestions = suggestedArticles(article).slice(0, 3)
  const linkedProjects = relatedProjectsForArticle(article, 3)
  const { previous, next } = adjacentArticles(article)
  const copied = copiedSlug === article.slug

  const wordCountSource = [text.title, text.summary, ...text.paragraphs, ...(text.sections?.flatMap((s) => [s.title, ...s.paragraphs]) ?? [])].join(' ')
  const minutes = estimateReadingMinutes(wordCountSource)
  const readingTimeLabel = english ? `${formatNumber(minutes, 'en')} min read` : `${formatNumber(minutes, 'fa')} دقیقه مطالعه`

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
        <nav aria-label={english ? 'Breadcrumb' : 'مسیر صفحه'} className={styles.breadcrumb}>
          <LocaleLink to="/" className={styles.breadcrumbLink}>
            {english ? 'Home' : 'خانه'}
          </LocaleLink>
          <span aria-hidden="true" className={styles.breadcrumbSep}>
            /
          </span>
          <LocaleLink to="/blog" className={styles.breadcrumbLink}>
            {english ? 'Blog' : 'وبلاگ'}
          </LocaleLink>
          {text.tags[0] && (
            <>
              <span aria-hidden="true" className={styles.breadcrumbSep}>
                /
              </span>
              <span className={styles.breadcrumbCurrent}>{text.tags[0]}</span>
            </>
          )}
        </nav>

        <LocaleLink to="/blog" className={styles.backToBlog}>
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
        </LocaleLink>
      </div>

      <article className={styles.story} aria-labelledby="page-title">
        {/* Full-Width Integrated Editorial Hero */}
        <header className={styles.storyHero}>
          <div className={styles.storyHeroCopy}>
            {text.tags.length > 0 && (
              <div className={styles.storyTopicRow}>
                {text.tags.map((tag) => (
                  <LocaleLink key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className={styles.storyTopicLink}>
                    {tag}
                  </LocaleLink>
                ))}
              </div>
            )}

            <h1 id="page-title" className={styles.storyTitle} tabIndex={-1} data-document-title={`${text.title} | PRISM4`}>
              {text.title}
            </h1>

            <p className={styles.storyDeck}>{text.summary}</p>

            <div className={styles.storyBylineWrap}>
              <ArticleByline article={article} author={author} showReadingTime />
            </div>
          </div>

          <figure className={styles.storyCoverFrame}>
            <img src={article.cover || defaultCover} alt={text.title} width={640} height={360} loading="eager" fetchPriority="high" decoding="async" className={styles.storyCover} />
          </figure>
        </header>

        {/* Balanced 2-Column Reading Workspace */}
        <div className={styles.articleWorkspace}>
          <div className={styles.storyBody}>
            {text.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? styles.leadParagraph : undefined}>
                {paragraph}
              </p>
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
              <StaticCodeBlock
                caption={(english && article.english?.codeCaption) || article.codeExample.caption}
                code={article.codeExample.code}
                copied={copied}
                english={english}
                onCopy={() => handleCopyCode(article.codeExample!.code)}
              />
            )}

            {article.playgrounds && article.playgrounds.length > 0 && (
              <Suspense fallback={null}>
                {article.playgrounds.map((example) => (
                  <CodePlayground key={example.id} example={example} english={english} theme={theme} />
                ))}
              </Suspense>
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

          <aside className={styles.articleSidebar} aria-label={english ? 'Article details and navigation' : 'اطلاعات و فهرست مقاله'}>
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

            <section className={styles.sidebarCard} aria-label={english ? 'About the author' : 'درباره نویسنده'}>
              <p className={styles.sidebarLabel}>{english ? 'Author' : 'نویسنده مقاله'}</p>
              <div className={styles.authorSpotlight}>
                {author.avatar && (
                  <div className={styles.authorSpotlightAvatarWrap}>
                    <img src={author.avatar.src} alt={localizedAuthor.name} width={64} height={76} loading="eager" decoding="async" className={styles.authorSpotlightAvatar} />
                  </div>
                )}
                <div className={styles.authorSpotlightInfo}>
                  <h2 className={styles.authorSpotlightName}>{localizedAuthor.name}</h2>
                  <p className={styles.authorSpotlightRole}>{localizedAuthor.projectRole || localizedAuthor.role}</p>
                </div>
              </div>
              <p className={styles.authorSpotlightBio}>{localizedAuthor.bio}</p>
              <LocaleLink to={`/team/${encodeURIComponent(author.slug)}`} className={styles.authorProfileLink}>
                <span>{english ? 'View member profile & resume' : 'مشاهده پروفایل و رزومه عضو'}</span>
                <span aria-hidden="true">{english ? '→' : '←'}</span>
              </LocaleLink>
            </section>

            <section className={styles.sidebarCard} aria-label={english ? 'Article metadata' : 'مشخصات مقاله'}>
              <p className={styles.sidebarLabel}>{english ? 'Publication details' : 'مشخصات انتشار'}</p>
              <dl className={styles.metaList}>
                <div className={styles.metaRow}>
                  <dt>{english ? 'Published' : 'تاریخ انتشار'}</dt>
                  <dd>
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
                  </dd>
                </div>
                <div className={styles.metaRow}>
                  <dt>{english ? 'Reading time' : 'زمان مطالعه'}</dt>
                  <dd>{readingTimeLabel}</dd>
                </div>
                {article.playgrounds && article.playgrounds.length > 0 && (
                  <div className={styles.metaRow}>
                    <dt>{english ? 'Interactive lab' : 'آزمایشگاه کد'}</dt>
                    <dd>{english ? 'Runnable sandbox' : 'اجرای زنده کد'}</dd>
                  </div>
                )}
              </dl>
            </section>
          </aside>
        </div>
      </article>

      {(previous || next) && (
        <Reveal kind="fadeUp">
          <nav className={styles.articlePager} aria-label={english ? 'Previous and next articles' : 'مقاله قبلی و بعدی'}>
            {previous ? (
              <LocaleLink to={`/blog/${encodeURIComponent(previous.slug)}`} className={styles.pagerCard}>
                <span className={styles.pagerLabel}>
                  <span aria-hidden="true">{english ? '←' : '→'}</span>
                  <span>{english ? 'Newer article' : 'مقاله جدیدتر'}</span>
                </span>
                <span className={styles.pagerTitle}>{articleText(previous, english).title}</span>
              </LocaleLink>
            ) : (
              <span />
            )}

            {next ? (
              <LocaleLink to={`/blog/${encodeURIComponent(next.slug)}`} className={`${styles.pagerCard} ${styles.pagerCardEnd}`}>
                <span className={styles.pagerLabel}>
                  <span>{english ? 'Older article' : 'مقاله قبلی'}</span>
                  <span aria-hidden="true">{english ? '→' : '←'}</span>
                </span>
                <span className={styles.pagerTitle}>{articleText(next, english).title}</span>
              </LocaleLink>
            ) : (
              <span />
            )}
          </nav>
        </Reveal>
      )}

      {linkedProjects.length > 0 && (
        <Reveal kind="fadeUp">
          <section className={styles.relatedProjectsSection} aria-labelledby="related-projects">
            <div className={styles.relatedProjectsHeader}>
              <h2 id="related-projects" className={styles.relatedHeading}>
                {english ? 'Related PRISM4 builds' : 'پروژه‌های مرتبط PRISM4'}
              </h2>
              <LocaleLink to="/projects" className={styles.relatedAllLink}>
                {english ? 'All 32 projects' : 'مشاهده همه پروژه‌ها'}
              </LocaleLink>
            </div>
            <ul className={styles.relatedProjectsGrid}>
              {linkedProjects.map((project) => {
                const localizedProject = projectText(project, english)
                return (
                  <li key={project.id} className={styles.relatedProjectItem}>
                    <LocaleLink to={`/projects/${encodeURIComponent(project.id)}`} className={styles.relatedProjectCard}>
                      <span className={styles.relatedProjectTags} dir="ltr">
                        {project.tags.slice(0, 3).join(' · ')}
                      </span>
                      <h3 className={styles.relatedProjectTitle}>{localizedProject.title}</h3>
                      <p className={styles.relatedProjectSummary}>{localizedProject.summary}</p>
                      <span className={styles.relatedProjectCue}>
                        <span>{english ? 'Inspect project dossier' : 'بررسی پرونده پروژه'}</span>
                        <span aria-hidden="true">{english ? '→' : '←'}</span>
                      </span>
                    </LocaleLink>
                  </li>
                )
              })}
            </ul>
          </section>
        </Reveal>
      )}

      {suggestions.length > 0 && (
        <Reveal kind="fadeUp">
          <section className={styles.relatedSection} aria-labelledby="more-articles">
            <h2 id="more-articles" className={styles.relatedHeading}>
              {english ? 'Further reading' : 'برای مطالعه بیشتر'}
            </h2>
            <div className={styles.relatedGrid}>
              {suggestions.map((suggestion) => {
                const suggestionAuthor = members.find((member) => member.id === suggestion.authorId)
                if (!suggestionAuthor) return null
                return <ArticleCard key={suggestion.slug} article={suggestion} author={suggestionAuthor} />
              })}
            </div>
          </section>
        </Reveal>
      )}
    </div>
  )
}
