import type { MemberBase } from '@/shared/types'

/**
 * Placeholder team data (structure only; names, roles and bios live in `i18n/`).
 * Drop photos into `src/assets/team/<id>.webp` and they are picked up automatically.
 */
export const teamBase: MemberBase[] = [
  {
    id: 'sara-ahmadi',
    portrait: 'long',
    skills: ['React', 'TypeScript'],
    socials: { github: 'https://github.com', linkedin: 'https://www.linkedin.com' },
  },
  {
    id: 'arman-rahimi',
    portrait: 'beard',
    skills: ['Node.js', 'PostgreSQL'],
    socials: { github: 'https://github.com', linkedin: 'https://www.linkedin.com' },
  },
  {
    id: 'nika-farahani',
    portrait: 'bun',
    skills: ['Figma', 'Prototyping'],
    socials: { github: 'https://github.com', linkedin: 'https://www.linkedin.com' },
  },
  {
    id: 'ali-hosseini',
    portrait: 'short',
    skills: ['Docker', 'GitHub Actions'],
    socials: { github: 'https://github.com', linkedin: 'https://www.linkedin.com' },
  },
]
