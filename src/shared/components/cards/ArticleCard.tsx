import { ArrowRightIcon } from '@/shared/components/icons'
import { Avatar } from '@/shared/components/media/Avatar'
import { CoverImage } from '@/shared/components/media/CoverImage'
import { Badge } from '@/shared/components/ui/Badge'
import { SmartLink } from '@/shared/components/ui/SmartLink'
import { fmt, formatDate, formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import type { Article } from '@/shared/types'
import { resolveImage } from '@/shared/utils/assets'
import { cn } from '@/shared/utils/cn'

interface ArticleCardProps {
  article: Article
  className?: string
}

/** Vertical article card for grids (the full Blog page). The Home page uses `ArticleRow`. */
export function ArticleCard({ article, className }: ArticleCardProps) {
  const { t, locale } = useI18n()
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-8 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line shadow-card">
        <CoverImage
          src={article.image ? { src: article.image } : resolveImage('articles', article.id)}
          variant={article.cover}
          sizes="(min-width: 768px) 30vw, 92vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge variant="outline" className="absolute start-3 top-3 border-line bg-canvas/75 text-fg backdrop-blur">
          {article.category}
        </Badge>
      </div>

      <div className="mt-5 flex items-center gap-3 text-sm text-fg-subtle">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
        <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
        <span>{fmt(t.insights.minRead, { n: formatNumber(article.readingMinutes, locale) })}</span>
      </div>

      <h3 className="mt-3 text-heading font-semibold text-fg transition-colors group-hover:text-accent-text">
        <SmartLink href={article.href} className="outline-none after:absolute after:inset-0 after:content-['']">
          {article.title}
        </SmartLink>
      </h3>
      <p className="mt-3 line-clamp-3 text-fg-muted">{article.excerpt}</p>

      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <span className="flex min-w-0 items-center gap-2.5 text-sm text-fg-muted">
          <Avatar name={article.author} />
          <span className="truncate">{article.author}</span>
        </span>
        <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
          {t.insights.read}
          <ArrowRightIcon size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </article>
  )
}
