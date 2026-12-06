import { ProjectCard } from '@/shared/components/cards/ProjectCard'
import { Carousel } from '@/shared/components/carousel/Carousel'
import { Button } from '@/shared/components/ui/Button'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useProjects } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'

/** Projects showcase powered by the reusable multi-item Carousel across 5 projects. */
export function ProjectsShowcase() {
  const { t } = useI18n()
  const projects = useProjects()

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className="cv-auto isolate overflow-hidden">
      <SectionBackdrop variant="projects" />
      <Reveal>
        <SectionHeader
          id="projects-title"
          eyebrow={t.nav.projects}
          title={t.projects.title}
          description={t.projects.description}
          action={
            <Button to="/projects" variant="secondary" size="sm" withArrow>
              {t.projects.viewAll}
            </Button>
          }
        />
      </Reveal>

      <Reveal delay={80}>
        <Carousel
          items={projects}
          getKey={(project) => project.id}
          label={t.projects.title}
          columns={2}
          renderItem={(project, index) => <ProjectCard project={project} index={index} />}
        />
      </Reveal>
    </Section>
  )
}
