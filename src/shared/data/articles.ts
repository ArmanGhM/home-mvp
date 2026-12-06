import type { ArticleBase } from '@/shared/types'

/** Placeholder articles (structure only; titles, excerpts and categories live in `i18n/`). */
export const articlesBase: ArticleBase[] = [
  {
    id: 'building-scalable-react-apps',
    publishedAt: '2026-11-20',
    authorId: 'sara-ahmadi',
    readingMinutes: 8,
    cover: 'code',
    href: '/blog/building-scalable-react-apps',
  },
  {
    id: 'one-design-system-four-people',
    publishedAt: '2026-11-12',
    authorId: 'nika-farahani',
    readingMinutes: 6,
    cover: 'layers',
    href: '/blog/one-design-system-four-people',
  },
  {
    id: 'ci-for-a-student-team',
    publishedAt: '2026-10-28',
    authorId: 'ali-hosseini',
    readingMinutes: 5,
    cover: 'pipeline',
    href: '/blog/ci-for-a-student-team',
  },
]
