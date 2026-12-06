import type { Member, Slide } from '@/shared/types'

export interface HeroItem {
  slide: Slide
  member: Member
}

/** Joins localized slides with their localized member; slides whose member is missing are skipped. */
export function buildHeroItems(slides: Slide[], team: Member[]): HeroItem[] {
  return slides.flatMap((slide) => {
    const member = team.find((m) => m.id === slide.memberId)
    return member ? [{ slide, member }] : []
  })
}
