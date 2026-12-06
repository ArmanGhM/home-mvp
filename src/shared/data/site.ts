import type { SiteConfig } from '@/shared/types'

export const siteConfig: SiteConfig = {
  name: 'PRISM4',
  email: 'hello@prism4.dev',
  // storyVideoSrc: '/media/prism4-story.mp4',
  socials: [
    { platform: 'github', label: 'PRISM4 on GitHub', href: 'https://github.com' },
    { platform: 'linkedin', label: 'PRISM4 on LinkedIn', href: 'https://www.linkedin.com' },
    { platform: 'twitter', label: 'PRISM4 on X', href: 'https://x.com' },
    { platform: 'youtube', label: 'PRISM4 on YouTube', href: 'https://www.youtube.com' },
  ],
  // Placeholder figures: replace with real numbers.
  stats: [
    { id: 'members', value: 4 },
    { id: 'projects', value: 12, suffix: '+' },
    { id: 'years', value: 3 },
  ],
}
