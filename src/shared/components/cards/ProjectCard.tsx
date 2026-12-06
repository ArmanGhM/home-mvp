import { ArrowUpRightIcon } from '@/shared/components/icons'
import { CoverImage } from '@/shared/components/media/CoverImage'
import { Badge } from '@/shared/components/ui/Badge'
import { SmartLink } from '@/shared/components/ui/SmartLink'
import { useI18n } from '@/shared/hooks/useI18n'
import type { Project } from '@/shared/types'
import { resolveImage } from '@/shared/utils/assets'
import { cn } from '@/shared/utils/cn'

interface ProjectCardProps {
  project: Project
  /** Taller cover, for the large tiles of a bento grid. */
  featured?: boolean
  className?: string
}

/** Compact project card for grid layouts (the full Projects page). The Home page uses an editorial showcase instead. */
export function ProjectCard({ project, featured = false, className }: ProjectCardProps) {
  const { t } = useI18n()
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        'transition duration-300 hover:border-accent/40',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <div className={cn('relative min-h-52 flex-1 overflow-hidden', featured && 'lg:min-h-80')}>
        <CoverImage
          src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
          variant={project.cover}
          sizes="(min-width: 1024px) 40vw, 92vw"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex items-start justify-between gap-4 border-t border-line p-5 sm:p-6">
        <div className="min-w-0">
          <h3 className="text-heading font-semibold text-fg">
            <SmartLink href={project.href} className="outline-none after:absolute after:inset-0 after:content-['']">
              {project.title}
            </SmartLink>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-fg-muted">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.a11y.technologies}>
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge variant="muted">{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
        >
          <ArrowUpRightIcon size={18} className="rtl:-scale-x-100" />
        </span>
      </div>
    </article>
  )
}
