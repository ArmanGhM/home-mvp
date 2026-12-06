import { Fragment } from 'react'
import { ArrowUpRightIcon } from '@/shared/components/icons'
import { CoverImage } from '@/shared/components/media/CoverImage'
import { SmartLink } from '@/shared/components/ui/SmartLink'
import { formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import type { Project } from '@/shared/types'
import { resolveImage } from '@/shared/utils/assets'
import { cn } from '@/shared/utils/cn'

interface ProjectCardProps {
  project: Project
  index?: number
  featured?: boolean
  className?: string
}

/** Architectural project showcase card with 16:10 media, editorial index, and unboxed tech stack metadata. */
export function ProjectCard({ project, index, featured = false, className }: ProjectCardProps) {
  const { t, locale } = useI18n()

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        'transition-[border-color] duration-300 hover:border-accent/45',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <div className={cn('relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-raised', featured && 'lg:aspect-[16/9]')}>
        <CoverImage
          src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
          variant={project.cover}
          loading="eager"
          sizes="(min-width: 1024px) 44vw, (min-width: 640px) 72vw, 88vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {index !== undefined ? (
              <span className="block text-xs font-semibold tabular-nums text-accent-text">
                {formatNumber(index + 1, locale, 2)}
              </span>
            ) : null}
            <h3 className="mt-1 text-heading font-semibold text-fg transition-colors group-hover:text-accent-text">
              <SmartLink href={project.href} className="outline-none after:absolute after:inset-0 after:content-['']">
                {project.title}
              </SmartLink>
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
          >
            <ArrowUpRightIcon size={18} className="rtl:-scale-x-100" />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-fg-muted sm:text-[0.9375rem]">{project.summary}</p>

        <ul
          className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line/70 pt-4 mt-5 text-xs font-medium text-fg-subtle"
          aria-label={t.a11y.technologies}
        >
          {project.technologies.map((tech, techIdx) => (
            <Fragment key={tech}>
              {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
              <li dir="ltr">{tech}</li>
            </Fragment>
          ))}
        </ul>
      </div>
    </article>
  )
}
