import type { ProjectBase } from '@/shared/types';

export const projectsBase: ProjectBase[] = [
  {
    id: 'techsphere',
    technologies: ['React', 'TypeScript', 'Node.js'],
    cover: 'editorial',
    href: '/projects/techsphere',
  },
  {
    id: 'devconnect',
    technologies: ['React', 'Express', 'MongoDB'],
    cover: 'network',
    href: '/projects/devconnect',
  },
  {
    id: 'taskflow',
    technologies: ['React', 'Tailwind', 'PostgreSQL'],
    cover: 'board',
    href: '/projects/taskflow',
  },
  {
    id: 'ai-studio',
    technologies: ['Python', 'FastAPI', 'React'],
    cover: 'facets',
    href: '/projects/ai-studio',
  },
  {
    id: 'prism-ui',
    technologies: ['CSS Tokens', 'React', 'Vitest'],
    cover: 'layers',
    href: '/projects/prism-ui',
  },
];
