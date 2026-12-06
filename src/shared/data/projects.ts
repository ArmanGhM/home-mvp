import type { ProjectBase } from '@/shared/types'

/** Placeholder projects (structure only; titles and summaries live in `i18n/`). */
export const projectsBase: ProjectBase[] = [
  { id: 'techsphere', technologies: ['React', 'TypeScript', 'Node.js'], cover: 'editorial', href: '/projects/techsphere' },
  { id: 'devconnect', technologies: ['React', 'Express', 'MongoDB'], cover: 'network', href: '/projects/devconnect' },
  { id: 'taskflow', technologies: ['React', 'Tailwind', 'PostgreSQL'], cover: 'board', href: '/projects/taskflow' },
  { id: 'ai-studio', technologies: ['Python', 'FastAPI', 'React'], cover: 'facets', href: '/projects/ai-studio' },
]
