import { ArrowRightIcon } from '@/shared/components/icons'
import { CoverImage } from '@/shared/components/media/CoverImage'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Parallax } from '@/shared/components/ui/Parallax'
import { Deferred } from '@/shared/components/ui/Deferred'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { SmartLink } from '@/shared/components/ui/SmartLink'
import { formatNumber } from '@/i18n'
import { useProjects } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'
import type { Project } from '@/shared/types'
import { resolveImage } from '@/shared/utils/assets'
import { cn } from '@/shared/utils/cn'

function ShowcaseItem({ project, index }: { project: Project; index: number }) {
  const { t, locale } = useI18n()
  const flip = index % 2 === 1
  return (
    <div className="group relative grid items-center gap-8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-(--focus-ring) lg:grid-cols-12 lg:gap-14">
      <Reveal kind={flip ? 'slideIn' : 'fadeUp'} className={cn('lg:col-span-7', flip && 'lg:order-2')}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-surface-raised shadow-card transition-colors duration-300 group-hover:border-accent/40">
          {/* Oversized so the scroll parallax never reveals an edge */}
          <Parallax distance={26} className="absolute -inset-[8%]">
            <CoverImage
              src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
              variant={project.cover}
              sizes="(min-width: 1024px) 56vw, 92vw"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </Parallax>
        </div>
      </Reveal>

      <Reveal delay={90} className={cn('lg:col-span-5', flip && 'lg:order-1')}>
        <span
          aria-hidden="true"
          className="outline-num block text-[clamp(4rem,9vw,7.5rem)] leading-none font-semibold tabular-nums"
        >
          {formatNumber(index + 1, locale, 2)}
        </span>
        <h3 className="mt-4 text-title font-semibold text-fg">{project.title}</h3>
        <p className="mt-4 max-w-md text-lead text-fg-muted">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.a11y.technologies}>
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className="[direction:ltr]">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
        <SmartLink
          href={project.href}
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text outline-none after:absolute after:inset-0 after:content-['']"
        >
          {t.projects.explore}
          <ArrowRightIcon size={18} className="transition-transform duration-300 group-hover:translate-x-1.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-1.5" />
        </SmartLink>
      </Reveal>
    </div>
  )
}

/** Editorial project showcase: large alternating image/text rows on desktop, a clean vertical stack on mobile. */
export function ProjectsShowcase() {
  const { t } = useI18n()
  const projects = useProjects()
  return (
    <Section id="projects" labelledBy="projects-title" tone="alt">
      <Reveal>
        <SectionHeader
          id="projects-title"
          title={t.projects.title}
          description={t.projects.description}
          action={
            <Button to="/projects" variant="ghost" size="sm" withArrow>
              {t.projects.viewAll}
            </Button>
          }
        />
      </Reveal>
      <ol className="grid gap-20 sm:gap-24 lg:gap-32">
        {projects.map((project, i) => (
          <li key={project.id}>
            <Deferred className="min-h-[40rem] sm:min-h-[48rem] lg:min-h-[30rem]">
              <ShowcaseItem project={project} index={i} />
            </Deferred>
          </li>
        ))}
      </ol>
    </Section>
  )
}
