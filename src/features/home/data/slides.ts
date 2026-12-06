import type { SlideBase } from '@/shared/types'

/**
 * One slide per team member. `accent` stays inside the orange family so the
 * hero shifts mood without ever leaving the brand. Captions are in `i18n/`.
 */
export const slidesBase: SlideBase[] = [
  { id: 'slide-sara', memberId: 'sara-ahmadi', accent: '#ff5a00' },
  { id: 'slide-arman', memberId: 'arman-rahimi', accent: '#ff7200' },
  { id: 'slide-nika', memberId: 'nika-farahani', accent: '#ff4a1a' },
  { id: 'slide-ali', memberId: 'ali-hosseini', accent: '#ff9a00' },
]
