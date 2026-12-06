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

/**
 * Architectural project showcase card:
 * - Luminous top specular prism rim highlight
 * - 16:10 high-impact media frame with measured contrast scrim & hover sheen
 * - Tabular editorial numeral, bold typography, and clean unboxed tech stack footer
 */
export function ProjectCard({ project, index, featured = false, className }: ProjectCardProps) {
  const { t, locale } = useI18n()

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        'transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/55 active:scale-[0.99]',
        featured && 'lg:grid lg:grid-cols-[1.22fr_1fr] lg:items-stretch',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      {/* Top specular chromatic rim highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.78),rgb(255_176_0/0.65),rgb(107_124_255/0.45),transparent)] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-raised',
          featured && 'lg:h-full lg:min-h-[22rem] lg:border-b-0 lg:border-e',
        )}
      >
        <CoverImage
          src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
          variant={project.cover}
          loading="eager"
          sizes={featured ? '(min-width: 1024px) 54vw, 92vw' : '(min-width: 1024px) 44vw, (min-width: 640px) 72vw, 88vw'}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
        />
        {/* Subtle spectral corner tint on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_100%,rgb(255_90_0/0.24),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'lg:justify-between lg:p-9')}>
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {index !== undefined ? (
                <span className="block text-xs font-semibold tabular-nums text-accent-text">
                  {formatNumber(index + 1, locale, 2)}
                </span>
              ) : null}
              <h3
                className={cn(
                  'mt-1.5 font-semibold text-fg transition-colors duration-200 group-hover:text-accent-text',
                  featured ? 'text-title' : 'text-heading',
                )}
              >
                <SmartLink href={project.href} className="outline-none after:absolute after:inset-0 after:content-['']">
                  {project.title}
                </SmartLink>
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition duration-200 group-hover:border-transparent group-hover:bg-[linear-gradient(135deg,#ff5a00,#ffb000)] group-hover:text-accent-fg"
            >
              <ArrowUpRightIcon size={18} className="rtl:-scale-x-100" />
            </span>
          </div>

          <p
            className={cn(
              'mt-3.5 text-fg-muted',
              featured ? 'text-lead' : 'line-clamp-3 text-sm leading-[1.8] sm:text-[0.9375rem]',
            )}
          >
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-4">
          <ul
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-fg-subtle"
            aria-label={t.a11y.technologies}
          >
            {project.technologies.map((tech, techIdx) => (
              <Fragment key={tech}>
                {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                <li dir="ltr">{tech}</li>
              </Fragment>
            ))}
          </ul>

          {featured ? (
            <span aria-hidden="true" className="text-xs font-semibold text-accent-text">
              {t.projects.explore}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
