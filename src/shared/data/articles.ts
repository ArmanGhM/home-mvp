import type { ArticleBase } from '@/shared/types'

/** Structural article catalog (titles, excerpts and categories live in `i18n/`). */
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
  {
    id: 'rtl-persian-typography-at-scale',
    publishedAt: '2026-10-14',
    authorId: 'nika-farahani',
    readingMinutes: 7,
    cover: 'editorial',
    href: '/blog/rtl-persian-typography-at-scale',
  },
  {
    id: 'zero-shift-web-performance',
    publishedAt: '2026-09-30',
    authorId: 'arman-rahimi',
    readingMinutes: 6,
    cover: 'network',
    href: '/blog/zero-shift-web-performance',
  },
]
