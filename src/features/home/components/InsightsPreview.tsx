import { Fragment } from 'react'
import { ArrowRightIcon, BookOpenIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useArticles } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { fmt, formatDate, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './InsightsPreview.module.css'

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
    <Section id="insights" labelledBy="insights-title" className={cn('cv-auto isolate', sectionStyles.section)}>
      <div aria-hidden="true" className={sectionStyles.atmosphere} />
      <div aria-hidden="true" className={cn(sectionStyles.editorialRuleFrame, 'hidden lg:block')} />

      {/* Digital Magazine Masthead */}
      <Reveal kind="clipReveal" className="min-w-0">
        <div className={sectionStyles.header}>
          <div className={sectionStyles.headerLead}>
            <p className={sectionStyles.eyebrow}>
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
            <h2 id="insights-title" className={cn(sectionStyles.sectionTitle, 'caps-en')}>
              <span className={styles.gradientTextEditorial}>{t.insights.title}</span>
            </h2>
            <p className={sectionStyles.sectionSubtitle}>{t.insights.description}</p>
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
          <div className="border-line-strong/80 bg-surface/65 relative grid items-center gap-4 overflow-hidden rounded-xl border p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-5">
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
        <div className={sectionStyles.broadsheet} data-has-supporting={supporting.length > 0 ? 'true' : 'false'}>
          {/* Lead Editorial Feature */}
          <Reveal delay={45} kind="prismRise" className="h-full min-w-0">
            <article className={cn(sectionStyles.leadArticle, 'group')}>
              <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 z-10 opacity-85')} />

              <div className={sectionStyles.leadLayout} data-single={supporting.length === 0 ? 'true' : 'false'}>
                <div className={sectionStyles.leadMediaWrap}>
                  <div className={sectionStyles.leadMediaFrame}>
                    <CoverImage
                      src={lead.image ? { src: lead.image } : resolveImage('articles', lead.id)}
                      variant={lead.cover}
                      loading="lazy"
                      sizes={supporting.length > 0 ? '(min-width: 1024px) 42vw, 92vw' : '(min-width: 768px) 48vw, 92vw'}
                      className={sectionStyles.leadMediaImg}
                    />
                  </div>
                </div>

                <div className={sectionStyles.leadBody}>
                  <div className="min-w-0">
                    <div className={sectionStyles.leadMetaTop}>
                      <span className={cn(styles.gradientTextAccent, 'tracking-wider uppercase rtl:tracking-normal rtl:normal-case')}>{copy.featuredTag}</span>
                      <span className={styles.indexNumeral}>{formatNumber(1, locale, 2)}</span>
                    </div>

                    <div className={sectionStyles.leadMetaStrip}>
                      <span className="text-accent-text font-semibold">{lead.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt, locale)}</time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{fmt(t.insights.minRead, { n: formatNumber(lead.readingMinutes, locale) })}</span>
                    </div>

                    <h3 className={sectionStyles.leadTitle}>
                      <SmartLink href={lead.href} className="after:absolute after:inset-0 after:content-['']">
                        {lead.title}
                      </SmartLink>
                    </h3>

                    <p className={sectionStyles.leadExcerpt}>{lead.excerpt}</p>
                  </div>

                  <div className={sectionStyles.leadFooter}>
                    <span className="text-fg-muted flex min-w-0 items-center gap-2 text-xs font-medium">
                      <Avatar name={lead.author} size={26} />
                      <span className="truncate">{lead.author}</span>
                    </span>
                    <span aria-hidden="true" className="text-accent-text inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold">
                      {t.insights.read}
                      <ArrowRightIcon size={15} className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Editorial Dispatch Ledger (equal-height balanced list) */}
          {supporting.length > 0 ? (
            <div className={sectionStyles.dispatchColumn}>
              <div className={sectionStyles.dispatchHeader}>
                <p className={sectionStyles.dispatchHeading}>{copy.moreTitle}</p>
                <span className={styles.indexNumeral}>
                  {formatNumber(2, locale, 2)}–{formatNumber(articles.length, locale, 2)}
                </span>
              </div>

              <ol className={sectionStyles.dispatchList}>
                {supporting.map((item, idx) => {
                  const meta = [
                    { key: 'cat', node: <span className="text-accent-text font-semibold">{item.category}</span> },
                    { key: 'date', node: <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time> },
                    {
                      key: 'read',
                      node: <span className="tabular-nums">{fmt(t.insights.minRead, { n: formatNumber(item.readingMinutes, locale) })}</span>,
                    },
                  ]

                  return (
                    <li key={item.id} className={sectionStyles.dispatchItem}>
                      <Reveal delay={(idx + 1) * 55} kind="prismRise" className="min-w-0">
                        <article className={cn(sectionStyles.dispatchArticle, 'group')}>
                          <span aria-hidden="true" className={sectionStyles.dispatchAccentLine} />

                          <div className={sectionStyles.dispatchThumb}>
                            <CoverImage
                              src={item.image ? { src: item.image } : resolveImage('articles', item.id)}
                              variant={item.cover}
                              loading="lazy"
                              sizes="(min-width: 640px) 116px, 88px"
                              className={sectionStyles.dispatchThumbImg}
                            />
                          </div>

                          <div className={sectionStyles.dispatchBody}>
                            <div className={sectionStyles.dispatchMeta}>
                              <div className={sectionStyles.dispatchMetaGroup}>
                                {meta.map((entry, mIdx) => (
                                  <Fragment key={entry.key}>
                                    {mIdx > 0 ? <span aria-hidden="true">·</span> : null}
                                    {entry.node}
                                  </Fragment>
                                ))}
                              </div>
                              <span className={styles.indexNumeral}>{formatNumber(idx + 2, locale, 2)}</span>
                            </div>

                            <h3 className={sectionStyles.dispatchTitle}>
                              <SmartLink href={item.href} className="after:absolute after:inset-0 after:content-['']">
                                {item.title}
                              </SmartLink>
                            </h3>

                            <p className={sectionStyles.dispatchExcerpt}>{item.excerpt}</p>

                            <div className={sectionStyles.dispatchFooter}>
                              <span className="truncate">{item.author}</span>
                              <ArrowRightIcon
                                size={14}
                                aria-hidden="true"
                                className="text-accent-text shrink-0 opacity-75 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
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
