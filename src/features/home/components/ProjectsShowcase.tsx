import { ProjectCard } from '@/shared/components/cards/ProjectCard';
import { Carousel } from '@/shared/components/carousel/Carousel';
import { Button } from '@/shared/components/ui/Button';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { useProjects } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';

/**
 * Asymmetric flagship + responsive portfolio carousel:
 * - Flagship Case Study (01) presented as a full-width two-column architectural preview
 * - Selected Projects (02–05) showcased in an interactive 2-column responsive carousel with swipe, drag & RTL controls
 */
export function ProjectsShowcase() {
  const { t } = useI18n();
  const projects = useProjects();
  const [lead, ...rest] = projects;

  return (
    <Section
      id="projects"
      labelledBy="projects-title"
      tone="alt"
      className="cv-auto isolate overflow-hidden"
    >
      <SectionBackdrop variant="projects" />
      <Reveal kind="clipReveal">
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

      <div className="grid gap-8 lg:gap-10">
        {lead ? (
          <Reveal delay={60} kind="prismRise">
            <div className="prism-frame rounded-[calc(var(--radius-card)+1px)] p-px">
              <ProjectCard
                project={lead}
                index={0}
                featured
                className="border-0 shadow-none"
              />
            </div>
          </Reveal>
        ) : null}

        {rest.length > 0 ? (
          <Reveal delay={110} kind="fadeUp">
            <Carousel
              items={rest}
              columns={2}
              label={t.projects.title}
              getKey={(project) => project.id}
              renderItem={(project, i) => <ProjectCard project={project} index={i + 1} />}
            />
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
