export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'youtube'

export interface SocialLink {
  platform: SocialPlatform
  /** Accessible name, e.g. "PRISM4 on GitHub". Platform names are universal, so this stays in one language. */
  label: string
  href: string
}

/** Generated portrait style used when a member has no photo yet. */
export type PortraitVariant = 'short' | 'long' | 'bun' | 'beard'

/** Generated cover art used when a project / article has no image yet. */
export type CoverVariant = 'editorial' | 'network' | 'board' | 'facets' | 'code' | 'layers' | 'pipeline'

/** A responsive raster image produced by the build (AVIF/WebP + fallback) or a plain URL. */
export interface ImageSource {
  src: string
  width?: number
  height?: number
  sources?: Array<{ type: string; srcSet: string }>
}

/* ── Structural data (language-independent). Text lives in `i18n/`. ── */

export interface MemberBase {
  id: string
  portrait: PortraitVariant
  skills: string[]
  socials: Partial<Record<'github' | 'linkedin', string>>
  /** Optional photo URL. Falls back to `src/assets/team/<id>.*` and then a generated portrait. */
  image?: string
}

export interface ProjectBase {
  id: string
  technologies: string[]
  image?: string
  cover: CoverVariant
  /** Route (or external URL) of the project's detail page. */
  href: string
}

export interface ArticleBase {
  id: string
  /** ISO date, e.g. 2026-11-20 */
  publishedAt: string
  authorId: MemberBase['id']
  readingMinutes: number
  image?: string
  cover: CoverVariant
  href: string
}

export interface SlideBase {
  id: string
  memberId: MemberBase['id']
  /** Hex colour (orange family) that tints the hero glow while this slide is active. */
  accent: string
}

/* ── Localized shapes: what UI components consume (see `shared/hooks/useContent`). ── */

export interface Member extends MemberBase {
  name: string
  role: string
  bio: string
}

export interface Project extends ProjectBase {
  title: string
  summary: string
}

export interface Article extends ArticleBase {
  title: string
  excerpt: string
  category: string
  author: string
}

/** A hero-slider slide: one per team member. */
export interface Slide extends SlideBase {
  caption: string
  focus: string[]
}

export type NavId = 'home' | 'team' | 'projects' | 'insights' | 'about'

export interface NavItem {
  id: NavId
  /** Route path, optionally with a hash, e.g. `/#about`. */
  to: string
}

export interface Stat {
  id: 'members' | 'projects' | 'years'
  value: number
  suffix?: string
}

export interface SiteConfig {
  name: string
  email: string
  socials: SocialLink[]
  /** Placeholder figures for the hero: replace with real numbers. */
  stats: Stat[]
  /** Optional story video. When omitted, "Watch Our Story" scrolls to the About section. */
  storyVideoSrc?: string
}
