import { Fragment } from 'react'
import { ArrowRightIcon, BookOpenIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useArticles } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { fmt, formatDate, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'

const MAX_HOME_ARTICLES = 5

export function InsightsPreview() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale].insights
  const allArticles = useArticles()
  const articles = allArticles.slice(0, MAX_HOME_ARTICLES)
  const lead = articles[0]
  const supporting = articles.slice(1)
  const totalCount = allArticles.length

  const countLabel = fmt(totalCount === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(totalCount, locale) })

  return (
    <Section id="insights" labelledBy="insights-title" className="cv-auto isolate overflow-x-clip">
      <SectionBackdrop variant="insights" />
      <div aria-hidden="true" className={styles.insightsAtmosphere} />

      {/* Swiss Editorial Masthead Header */}
      <Reveal kind="clipReveal" className="min-w-0">
        <div className="border-line mb-6 flex flex-col gap-3 border-b pb-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:pb-5">
          <div className="max-w-2xl min-w-0">
            <p className="text-accent-text mb-2 inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:mb-2.5 sm:text-sm">
              <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.insights}</span>
              {totalCount > 0 ? (
                <>
                  <span aria-hidden="true" className="text-fg-subtle">
                    ·
                  </span>
                  <span className="text-fg-muted font-medium tabular-nums">{countLabel}</span>
                </>
              ) : null}
            </p>
            <h2 id="insights-title" className={cn(styles.sectionHeading, 'text-fg caps-en font-semibold break-words')}>
              <span className={styles.gradientTextEditorial}>{t.insights.title}</span>
            </h2>
            <p className="text-lead text-fg-muted mt-2 max-w-xl break-words sm:mt-2.5">{t.insights.description}</p>
          </div>

          <div className="shrink-0">
            <Button to="/blog" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
              {t.insights.viewAll}
            </Button>
          </div>
        </div>
      </Reveal>

      {!lead ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="border-line-strong/80 bg-surface/65 relative grid items-center gap-5 overflow-hidden border p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-6">
            <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />
            <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text grid size-10 shrink-0 place-items-center rounded-lg border">
              <BookOpenIcon size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-heading text-fg font-semibold break-words">{t.insights.emptyTitle}</h3>
              <p className="text-fg-muted mt-1 max-w-2xl text-sm leading-relaxed sm:text-[0.92rem]">{t.insights.emptyDescription}</p>
            </div>
          </div>
        </Reveal>
      ) : (
        <div className="grid min-w-0 gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
          {/* Dominant Lead Monograph Essay (7 cols) */}
          <Reveal delay={50} kind="prismRise" className={cn('min-w-0', supporting.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12')}>
            <article className="group border-line-strong/80 bg-surface/60 dark:bg-surface/45 relative h-full min-w-0 border transition-transform duration-300 hover:-translate-y-1">
              <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 z-10 opacity-90')} />

              <div className={cn('flex h-full flex-col', supporting.length === 0 && 'md:grid md:grid-cols-[1.08fr_1fr] md:items-stretch')}>
                <div
                  className={cn(
                    'bg-surface-raised border-line relative aspect-[16/9] w-full overflow-hidden border-b',
                    supporting.length === 0 && 'md:aspect-auto md:h-full md:min-h-[16.5rem] md:border-e md:border-b-0',
                  )}
                >
                  <CoverImage
                    src={lead.image ? { src: lead.image } : resolveImage('articles', lead.id)}
                    variant={lead.cover}
                    loading="lazy"
                    sizes={supporting.length > 0 ? '(min-width: 1024px) 52vw, 94vw' : '(min-width: 768px) 48vw, 94vw'}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                </div>

                <div className={cn(styles.editorialLeadSurface, 'flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5 lg:p-6')}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className={cn(styles.gradientTextAccent, 'font-semibold tracking-wider uppercase')}>{copy.featuredTag}</span>
                      <span className={styles.indexNumeral}>{formatNumber(1, locale, 2)}</span>
                    </div>

                    <div className="text-fg-subtle mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="text-accent-text font-semibold">{lead.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt, locale)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{fmt(t.insights.minRead, { n: formatNumber(lead.readingMinutes, locale) })}</span>
                    </div>

                    <h3 className={cn(styles.featuredHeading, 'text-fg group-hover:text-accent-text mt-2 font-semibold break-words transition-colors duration-200')}>
                      <SmartLink href={lead.href} className="outline-none after:absolute after:inset-0 after:content-['']">
                        {lead.title}
                      </SmartLink>
                    </h3>

                    <p className="text-fg-muted mt-2 line-clamp-3 text-sm leading-[1.72] sm:text-[0.92rem]">{lead.excerpt}</p>
                  </div>

                  <div className="border-line/70 mt-4 flex items-center justify-between gap-3 border-t pt-3">
                    <span className="text-fg-muted flex min-w-0 items-center gap-2 text-xs font-medium">
                      <Avatar name={lead.author} />
                      <span className="truncate">{lead.author}</span>
                    </span>
                    <span aria-hidden="true" className="text-accent-text inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold">
                      {t.insights.read}
                      <ArrowRightIcon size={15} className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Compact Rule-Divided Dispatch Ledger (strictly <= 5 total articles on Home) */}
          {supporting.length > 0 ? (
            <div className="min-w-0 lg:col-span-5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-fg-subtle text-xs font-semibold tracking-wider uppercase">{copy.moreTitle}</p>
                <span className={styles.indexNumeral}>
                  {formatNumber(2, locale, 2)}–{formatNumber(articles.length, locale, 2)}
                </span>
              </div>
              <ol className="divide-line border-line divide-y border-y">
                {supporting.map((item, idx) => {
                  const meta = [
                    { key: 'cat', node: <span className="text-accent-text font-semibold">{item.category}</span> },
                    { key: 'date', node: <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time> },
                    { key: 'read', node: <span>{fmt(t.insights.minRead, { n: formatNumber(item.readingMinutes, locale) })}</span> },
                  ]

                  return (
                    <li key={item.id} className="min-w-0">
                      <Reveal delay={(idx + 1) * 65} kind="prismRise" className="min-w-0">
                        <article className="group relative grid min-w-0 grid-cols-[4.25rem_minmax(0,1fr)] items-center gap-3.5 py-3 transition-colors sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4 sm:py-3.5">
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary),transparent)]"
                          />

                          <div className="bg-surface-raised border-line relative aspect-square w-full overflow-hidden border sm:aspect-[4/3]">
                            <CoverImage
                              src={item.image ? { src: item.image } : resolveImage('articles', item.id)}
                              variant={item.cover}
                              loading="lazy"
                              sizes="(min-width: 640px) 80px, 68px"
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
                              <div className="text-fg-subtle flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                {meta.map((entry, mIdx) => (
                                  <Fragment key={entry.key}>
                                    {mIdx > 0 ? <span aria-hidden="true">·</span> : null}
                                    {entry.node}
                                  </Fragment>
                                ))}
                              </div>
                              <span className={styles.indexNumeral}>{formatNumber(idx + 2, locale, 2)}</span>
                            </div>

                            <h3 className="text-fg group-hover:text-accent-text mt-1 text-sm leading-snug font-semibold break-words transition-colors duration-200 sm:text-[0.95rem]">
                              <SmartLink href={item.href} className="outline-none after:absolute after:inset-0 after:content-['']">
                                {item.title}
                              </SmartLink>
                            </h3>

                            <div className="text-fg-muted mt-1 flex items-center justify-between gap-2 text-xs">
                              <span className="truncate">{item.author}</span>
                              <ArrowRightIcon
                                size={14}
                                aria-hidden="true"
                                className="text-accent-text shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                              />
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    </li>
                  )
                })}
              </ol>
            </div>
          ) : null}
        </div>
      )}
    </Section>
  )
}
