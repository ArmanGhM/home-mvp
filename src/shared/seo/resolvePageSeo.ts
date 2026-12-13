import { articleReadingMinutes, articleText } from '../data/article-text'
import { articles } from '../data/articles'
import { localizeExperiences, memberText } from '../data/member-text'
import { members } from '../data/members'
import { getProjectDossier } from '../data/project-details'
import { resolveProjectLinks } from '../data/project-links'
import { projectText } from '../data/project-text'
import { projects } from '../data/projects'
import {
  articlesForMember,
  findArticle,
  findMember,
  findProject,
  projectsForMember,
} from '../data/selectors'
import { contributionForMember } from '../data/team-contributions'
import type { Article, Member, Project } from '../types/content'
import {
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_WIDTH,
  PRISM4_REPO_URL,
  getSiteOrigin,
  normalizeCanonicalPath,
  toAbsoluteUrl,
} from './siteOrigin'

export type SeoLocale = 'fa' | 'en'

export interface PageSeoMetadata {
  readonly routeKey: string
  readonly isNotFound: boolean
  readonly locale: SeoLocale
  readonly dir: 'rtl' | 'ltr'
  readonly title: string
  readonly description: string
  readonly canonical?: string
  readonly robots: string
  readonly ogType: 'website' | 'profile' | 'article'
  readonly ogTitle: string
  readonly ogDescription: string
  readonly ogUrl: string
  readonly ogImage: string
  readonly ogImageAlt: string
  readonly ogImageWidth: number
  readonly ogImageHeight: number
  readonly ogLocale: string
  readonly ogLocaleAlternate: string
  readonly twitterCard: 'summary_large_image' | 'summary'
  readonly articleMeta?: {
    readonly publishedTime: string
    readonly authorUrl: string
    readonly tags: readonly string[]
  }
  readonly profileMeta?: {
    readonly firstName: string
    readonly lastName: string
    readonly username?: string
  }
  readonly jsonLd: Record<string, unknown>
}

export interface ResolveSeoOptions {
  readonly pathname: string
  readonly search?: string
  readonly locale?: SeoLocale
  readonly origin?: string
  readonly resolveAssetUrl?: (assetUrl: string) => string
}

const MEMBER_SEO_TITLES: Record<string, { fa: string; en: string }> = {
  'arman-gholamali': {
    fa: 'آرمان غلامعلی (Arman Gholamali) | متخصص React در PRISM4',
    en: 'Arman Gholamali — Front-End & React.js Developer | PRISM4',
  },
  'armin-panahi': {
    fa: 'آرمین پناهی (Armin Panahi) | مهندس نرم‌افزار | PRISM4',
    en: 'Armin Panahi — Software Engineer & PRISM4 Team Lead',
  },
  'sam-ghorbani': {
    fa: 'سام قربانی (Sam Ghorbani) | مهندس فول‌استک | PRISM4',
    en: 'Sam Ghorbani — Full-Stack Software Engineer | PRISM4',
  },
  'amirhossein-feizi': {
    fa: 'امیرحسین فیضی (Amirhossein Feizi) | توسعه‌دهنده وب PRISM4',
    en: 'Amirhossein Feizi — Front-End Software Engineer | PRISM4',
  },
}

function clampMetaDescription(text: string, maxLength = 162): string {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLength) return normalized
  const cut = normalized.slice(0, maxLength - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 90 ? cut.slice(0, lastSpace) : cut).replace(/[،,.؛:]+$/, '')}…`
}

function extractGithubUsername(url?: string): string | undefined {
  if (!url) return undefined
  try {
    const parsed = new URL(url)
    const seg = parsed.pathname.split('/').filter(Boolean)[0]
    return seg || undefined
  } catch {
    return undefined
  }
}

function resolvePublicImage(
  assetUrl: string | undefined,
  origin: string,
  resolveAssetUrl?: (url: string) => string,
): string {
  const defaultOg = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin)
  if (!assetUrl) return defaultOg
  const mapped = resolveAssetUrl ? resolveAssetUrl(assetUrl) : assetUrl
  if (/\.svg(?:\?.*)?$/i.test(mapped)) return defaultOg
  return toAbsoluteUrl(mapped, origin)
}

function buildOrganizationSchema(origin: string, locale: SeoLocale) {
  const english = locale === 'en'
  const orgId = `${origin}/#organization`
  return {
    '@type': 'Organization',
    '@id': orgId,
    name: 'PRISM4',
    alternateName: english
      ? 'تیم طراحی و مهندسی فرانت اند PRISM4'
      : 'PRISM4 Frontend Engineering Team',
    url: origin,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl('/favicon.svg', origin),
    },
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin),
    description: english
      ? 'PRISM4 is a collaborative four-engineer frontend team featuring Arman Gholamali, Armin Panahi, Sam Ghorbani, and Amirhossein Feizi.'
      : 'PRISM4 تیم مهندسی فرانت‌اند چهارنفره متشکل از آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی.',
    sameAs: [PRISM4_REPO_URL],
    member: members.map((member) => {
      const local = memberText(member, english)
      const alt = memberText(member, !english)
      return {
        '@type': 'Person',
        '@id': `${origin}/team/${encodeURIComponent(member.slug)}#person`,
        name: local.name,
        alternateName: alt.name,
        url: `${origin}/team/${encodeURIComponent(member.slug)}`,
      }
    }),
  }
}

function buildWebsiteSchema(origin: string, locale: SeoLocale) {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: origin,
    name: 'PRISM4',
    inLanguage: ['fa', 'en'],
    publisher: { '@id': `${origin}/#organization` },
    description:
      locale === 'en'
        ? 'Collaborative frontend engineering portfolio, member resumes, 32 projects, and technical articles by PRISM4.'
        : 'پورتفولیوی تیمی PRISM4 شامل پروفایل و رزومه ۴ عضو، ۳۲ پروژه وب و نرم‌افزار و مقالات فنی.',
  }
}

function buildBreadcrumbSchema(
  origin: string,
  items: ReadonlyArray<{ readonly name: string; readonly path: string }>,
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path, origin),
    })),
  }
}

function buildMemberPersonSchema(
  member: Member,
  origin: string,
  locale: SeoLocale,
  resolveAssetUrl?: (url: string) => string,
) {
  const english = locale === 'en'
  const local = memberText(member, english)
  const alt = memberText(member, !english)
  const memberUrl = `${origin}/team/${encodeURIComponent(member.slug)}`
  const personId = `${memberUrl}#person`
  const education = localizeExperiences(member.education, english)
  const experience = localizeExperiences(member.experience, english)

  const uniqueSchools = [...new Set(education.map((item) => item.organization).filter(Boolean))]
  const uniqueOrgs = [...new Set(experience.map((item) => item.organization).filter(Boolean))]
  const sameAs = [member.links.github, member.links.linkedin].filter((href): href is string =>
    Boolean(href),
  )

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: local.name,
    alternateName: alt.name,
    url: memberUrl,
    mainEntityOfPage: memberUrl,
    jobTitle: local.role,
    description: local.bio,
    knowsAbout: [...member.skills],
    worksFor: { '@id': `${origin}/#organization` },
    memberOf: { '@id': `${origin}/#organization` },
  }

  if (member.avatar?.src) {
    const mappedImage = resolveAssetUrl ? resolveAssetUrl(member.avatar.src) : member.avatar.src
    person.image = {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(mappedImage, origin),
      width: 600,
      height: 720,
      caption: english ? `Portrait of ${local.name}` : member.avatar.alt,
    }
  }

  if (sameAs.length > 0) person.sameAs = sameAs
  if (uniqueSchools.length > 0) {
    person.alumniOf = uniqueSchools.map((school) => ({
      '@type': 'EducationalOrganization',
      name: school,
    }))
  }
  if (uniqueOrgs.length > 0) {
    person.affiliation = uniqueOrgs.map((org) => ({
      '@type': 'Organization',
      name: org,
    }))
  }

  return person
}

function buildProjectSchema(
  project: Project,
  origin: string,
  locale: SeoLocale,
  resolveAssetUrl?: (url: string) => string,
) {
  const english = locale === 'en'
  const localized = projectText(project, english)
  const alt = projectText(project, !english)
  const dossier = getProjectDossier(project)
  const { liveUrl, repoUrl } = resolveProjectLinks(project.links)
  const projectUrl = `${origin}/projects/${encodeURIComponent(project.id)}`
  const creators = members.filter((m) => project.memberIds.includes(m.id))

  const schema: Record<string, unknown> = {
    '@type': repoUrl ? ['SoftwareSourceCode', 'CreativeWork'] : 'CreativeWork',
    '@id': `${projectUrl}#project`,
    name: localized.title,
    ...(alt.title !== localized.title ? { alternateName: alt.title } : {}),
    description: localized.summary,
    url: projectUrl,
    inLanguage: english ? 'en' : 'fa',
    keywords: project.tags.join(', '),
    genre: dossier.category[locale],
    creator: creators.map((c) => ({
      '@id': `${origin}/team/${encodeURIComponent(c.slug)}#person`,
    })),
    author: creators.map((c) => ({ '@id': `${origin}/team/${encodeURIComponent(c.slug)}#person` })),
    publisher: { '@id': `${origin}/#organization` },
  }

  if (repoUrl) {
    schema.codeRepository = repoUrl
    schema.programmingLanguage = project.tags.filter((tag) =>
      ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'HTML', 'CSS', 'SQL'].includes(tag),
    )
  }
  if (liveUrl) {
    schema.sameAs = [liveUrl]
  }
  if (project.image?.src) {
    const mapped = resolveAssetUrl ? resolveAssetUrl(project.image.src) : project.image.src
    schema.image = toAbsoluteUrl(mapped, origin)
  }

  return schema
}

function buildArticleSchema(article: Article, origin: string, locale: SeoLocale) {
  const english = locale === 'en'
  const text = articleText(article, english)
  const altText = articleText(article, !english)
  const author = findMember(article.authorId)
  const articleUrl = `${origin}/blog/${encodeURIComponent(article.slug)}`
  const wordCount = [
    text.title,
    text.summary,
    ...text.paragraphs,
    ...(text.sections?.flatMap((s) => [s.title, ...s.paragraphs]) ?? []),
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  return {
    '@type': 'TechArticle',
    '@id': `${articleUrl}#article`,
    headline: text.title,
    ...(altText.title !== text.title ? { alternativeHeadline: altText.title } : {}),
    description: text.summary,
    datePublished: article.publishedAt,
    inLanguage: english ? 'en' : 'fa',
    ...(text.tags[0] ? { articleSection: text.tags[0] } : {}),
    keywords: text.tags.join(', '),
    about: text.tags.map((tag) => ({ '@type': 'Thing', name: tag })),
    wordCount,
    timeRequired: `PT${articleReadingMinutes(article, english)}M`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin),
    author: author
      ? { '@id': `${origin}/team/${encodeURIComponent(author.slug)}#person` }
      : { '@id': `${origin}/#organization` },
    publisher: { '@id': `${origin}/#organization` },
    isPartOf: { '@id': `${origin}/#website` },
  }
}

export function resolvePageSeo(options: ResolveSeoOptions): PageSeoMetadata {
  const origin = (options.origin ?? getSiteOrigin()).replace(/\/+$/, '')
  const locale: SeoLocale = options.locale === 'en' ? 'en' : 'fa'
  const english = locale === 'en'
  const dir: 'rtl' | 'ltr' = english ? 'ltr' : 'rtl'
  const pathname = normalizeCanonicalPath(options.pathname)
  const search = options.search ?? ''
  const defaultOgImage = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin)

  const orgNode = buildOrganizationSchema(origin, locale)
  const websiteNode = buildWebsiteSchema(origin, locale)

  // 1. Home
  if (pathname === '/') {
    const title = english
      ? 'PRISM4 | Frontend Engineering & Design Capstone Team'
      : 'PRISM4 | تیم طراحی و مهندسی فرانت‌اند و محصولات دیجیتال'
    const description = english
      ? 'PRISM4 is a four-engineer frontend team—Arman Gholamali, Armin Panahi, Sam Ghorbani, and Amirhossein Feizi—featuring 32 projects, articles, and resumes.'
      : 'تیم چهارنفره PRISM4 با حضور آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی؛ طراحی رابط کاربری، ۳۲ پروژه وب و فول‌استک، مقالات فنی و رزومه‌ها.'
    const canonical = `${origin}/`

    return {
      routeKey: 'home',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonical,
      ogImage: defaultOgImage,
      ogImageAlt: english ? 'PRISM4 Engineering Team Social Banner' : 'بنر معرفی تیم مهندسی PRISM4',
      ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
      ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
      ogLocale: english ? 'en_US' : 'fa_IR',
      ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${origin}/#website` },
            about: { '@id': `${origin}/#organization` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultOgImage,
            },
          },
          ...members.map((member) =>
            buildMemberPersonSchema(member, origin, locale, options.resolveAssetUrl),
          ),
        ],
      },
    }
  }

  // 2. Team directory
  if (pathname === '/team') {
    const title = english
      ? 'PRISM4 Team | Engineers, Package Roles & Resumes'
      : 'تیم PRISM4 | معرفی اعضا، نقش‌ها و رزومه‌ها'
    const description = english
      ? 'Meet the PRISM4 engineers: Arman Gholamali, Armin Panahi (Team Lead), Sam Ghorbani, and Amirhossein Feizi—explore package ownership, projects, and PDF resumes.'
      : 'آشنایی با اعضای تیم PRISM4: آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی؛ بررسی مالکیت پکیج‌ها، پروژه‌ها، مقالات فنی و رزومه PDF هر عضو.'
    const canonical = `${origin}/team`

    return {
      routeKey: 'team',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonical,
      ogImage: defaultOgImage,
      ogImageAlt: english
        ? 'PRISM4 team: Arman Gholamali, Armin Panahi, Sam Ghorbani, Amirhossein Feizi'
        : 'اعضای تیم PRISM4: آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی',
      ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
      ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
      ogLocale: english ? 'en_US' : 'fa_IR',
      ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${origin}/#website` },
            about: { '@id': `${origin}/#organization` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: members.length,
              itemListElement: members.map((member, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: { '@id': `${origin}/team/${encodeURIComponent(member.slug)}#person` },
              })),
            },
          },
          ...members.map((member) =>
            buildMemberPersonSchema(member, origin, locale, options.resolveAssetUrl),
          ),
          buildBreadcrumbSchema(origin, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Team' : 'تیم', path: '/team' },
          ]),
        ],
      },
    }
  }

  // 3. Individual Member Profile & Resume (/team/:slug)
  if (pathname.startsWith('/team/')) {
    const rawSlug = pathname.slice('/team/'.length)
    let decodedSlug: string
    try {
      decodedSlug = decodeURIComponent(rawSlug)
    } catch {
      decodedSlug = ''
    }
    const member = rawSlug.includes('/') ? undefined : findMember(decodedSlug)
    if (member) {
      const local = memberText(member, english)
      const alt = memberText(member, !english)
      const contrib = contributionForMember(member.id)
      const memberProjects = projectsForMember(member.id)
      const memberArticles = articlesForMember(member.id)
      const canonical = `${origin}/team/${encodeURIComponent(member.slug)}`
      const title = MEMBER_SEO_TITLES[member.slug]?.[locale] ?? `${local.name} | PRISM4`
      const description = clampMetaDescription(
        english
          ? `${local.name} — ${local.role} at PRISM4 (${contrib?.packageTitle.en ?? local.projectRole}). ${memberProjects.length} projects, ${memberArticles.length} articles & PDF resume. ${local.bio}`
          : `${local.name} (${alt.name}) — ${local.role} در PRISM4؛ ${memberProjects.length} پروژه، ${memberArticles.length} مقاله و رزومه PDF. ${local.bio}`,
      )

      const personNode = buildMemberPersonSchema(member, origin, locale, options.resolveAssetUrl)
      if (member.resumePdf) {
        personNode.subjectOf = {
          '@type': 'DigitalDocument',
          name: english ? `${local.name} Resume (PDF)` : `رزومه PDF ${local.name}`,
          url: toAbsoluteUrl(`/${member.resumePdf}`, origin),
          encodingFormat: 'application/pdf',
        }
      }

      const nameParts = alt.name.split(/\s+/)
      const englishNameParts = (english ? local.name : alt.name).split(/\s+/)

      return {
        routeKey: `member:${member.slug}`,
        isNotFound: false,
        locale,
        dir,
        title,
        description,
        canonical,
        robots: 'index, follow',
        ogType: 'profile',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonical,
        ogImage: defaultOgImage,
        ogImageAlt: english
          ? `${local.name} — PRISM4 Profile & Resume`
          : `${local.name} (${alt.name}) — پروفایل و رزومه در PRISM4`,
        ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
        ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
        ogLocale: english ? 'en_US' : 'fa_IR',
        ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
        twitterCard: 'summary_large_image',
        profileMeta: {
          firstName: englishNameParts[0] ?? local.name,
          lastName: englishNameParts.slice(1).join(' ') || nameParts.slice(1).join(' '),
          username: extractGithubUsername(member.links.github),
        },
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            {
              '@type': 'ProfilePage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              inLanguage: locale,
              isPartOf: { '@id': `${origin}/#website` },
              mainEntity: { '@id': `${canonical}#person` },
            },
            personNode,
            buildBreadcrumbSchema(origin, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Team' : 'تیم', path: '/team' },
              { name: local.name, path: `/team/${encodeURIComponent(member.slug)}` },
            ]),
          ],
        },
      }
    }
  }

  // 4. Projects catalog
  if (pathname === '/projects') {
    const params = new URLSearchParams(search)
    const hasFilterQuery = Boolean(
      (params.get('q') ?? '').trim() ||
      params.get('member') ||
      params.get('type') ||
      params.getAll('tag').length > 0,
    )
    const title = english
      ? 'PRISM4 Projects | 32 Web, Full-Stack & Systems Builds'
      : 'پروژه‌های تیم PRISM4 | کاتالوگ ۳۲ پروژه وب و نرم‌افزار'
    const description = english
      ? 'Browse 32 real engineering projects built by the PRISM4 team across React, TypeScript, WebGL, FastAPI, and Django with live demos, dossiers, and GitHub source.'
      : 'مرور ۳۲ پروژه واقعی اعضای PRISM4 در حوزه‌های React، TypeScript، فروشگاه آنلاین، گرافیک سه‌بعدی WebGL، FastAPI و Django همراه با دمو آنلاین و کد منبع.'
    const canonical = `${origin}/projects`

    return {
      routeKey: 'projects',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      robots: hasFilterQuery ? 'noindex, follow' : 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogUrl: canonical,
      ogImage: defaultOgImage,
      ogImageAlt: english
        ? 'PRISM4 32 Engineering Projects Catalog'
        : 'کاتالوگ ۳۲ پروژه مهندسی تیم PRISM4',
      ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
      ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
      ogLocale: english ? 'en_US' : 'fa_IR',
      ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${origin}/#website` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: projects.length,
              itemListElement: projects.map((project, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${origin}/projects/${encodeURIComponent(project.id)}`,
                name: projectText(project, english).title,
              })),
            },
          },
          buildBreadcrumbSchema(origin, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Projects' : 'پروژه‌ها', path: '/projects' },
          ]),
        ],
      },
    }
  }

  // 5. Project detail (/projects/:id)
  if (pathname.startsWith('/projects/')) {
    const rawId = pathname.slice('/projects/'.length)
    let decodedId: string
    try {
      decodedId = decodeURIComponent(rawId)
    } catch {
      decodedId = ''
    }
    const project = rawId.includes('/') ? undefined : findProject(decodedId)
    if (project) {
      const local = projectText(project, english)
      const alt = projectText(project, !english)
      const creators = members.filter((m) => project.memberIds.includes(m.id))
      const creatorNames = creators
        .map((c) => memberText(c, english).name)
        .join(english ? ', ' : '، ')
      const canonical = `${origin}/projects/${encodeURIComponent(project.id)}`
      const dossier = getProjectDossier(project)
      const titleSuffix = english ? ' | PRISM4 Project' : ' | پروژه PRISM4'
      const bilingualLead =
        !english && alt.title !== local.title ? `${local.title} (${alt.title})` : local.title
      let title =
        bilingualLead.length + titleSuffix.length <= 64
          ? `${bilingualLead}${titleSuffix}`
          : `${local.title}${titleSuffix}`
      if (title.length < 36) {
        const enriched = `${local.title} — ${dossier.category[locale]}${titleSuffix}`
        if (enriched.length <= 66) {
          title = enriched
        }
      }
      const techSlice = project.tags.slice(0, 4).join('، ')
      const baseDesc = english
        ? `${local.summary} Built by ${creatorNames} with ${project.tags.slice(0, 4).join(', ')}.`
        : `${local.summary} ساخته شده توسط ${creatorNames} با ${techSlice}.`
      const expandedDesc =
        baseDesc.length < 110 ? `${baseDesc} ${dossier.overview.purposeAndNeed[locale]}` : baseDesc
      const description = clampMetaDescription(expandedDesc)
      const ogImage = resolvePublicImage(project.image?.src, origin, options.resolveAssetUrl)
      const usesCustomProjectShot = ogImage !== defaultOgImage

      return {
        routeKey: `project:${project.id}`,
        isNotFound: false,
        locale,
        dir,
        title,
        description,
        canonical,
        robots: 'index, follow',
        ogType: 'website',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonical,
        ogImage,
        ogImageAlt: local.alt,
        ogImageWidth: usesCustomProjectShot ? 1200 : DEFAULT_OG_IMAGE_WIDTH,
        ogImageHeight: usesCustomProjectShot ? 750 : DEFAULT_OG_IMAGE_HEIGHT,
        ogLocale: english ? 'en_US' : 'fa_IR',
        ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
        twitterCard: 'summary_large_image',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              inLanguage: locale,
              isPartOf: { '@id': `${origin}/#website` },
              mainEntity: { '@id': `${canonical}#project` },
            },
            buildProjectSchema(project, origin, locale, options.resolveAssetUrl),
            buildBreadcrumbSchema(origin, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Projects' : 'پروژه‌ها', path: '/projects' },
              { name: local.title, path: `/projects/${encodeURIComponent(project.id)}` },
            ]),
          ],
        },
      }
    }
  }

  // 6. Blog listing
  if (pathname === '/blog') {
    const params = new URLSearchParams(search)
    const pageParam = Number.parseInt(params.get('page') ?? '1', 10)
    const hasFilterOrExtraPage = Boolean(
      (params.get('q') ?? '').trim() ||
      params.get('author') ||
      params.get('tag') ||
      (Number.isFinite(pageParam) && pageParam > 1),
    )
    const title = english ? 'Blog | PRISM4' : 'وبلاگ | PRISM4'
    const ogTitle = english
      ? 'PRISM4 Engineering Blog | Frontend, TypeScript & Architecture'
      : 'وبلاگ فنی PRISM4 | مهندسی فرانت‌اند، تایپ‌اسکریپت و معماری وب'
    const description = english
      ? 'Read technical articles by PRISM4 engineers covering TypeScript patterns, React Router, Lighthouse performance, authentication, and team web architecture.'
      : 'وبلاگ فنی تیم PRISM4؛ مقالات کاربردی درباره تایپ‌اسکریپت، مسیریابی React Router، سنجش عملکرد Lighthouse، احراز هویت و مهندسی فرانت‌اند.'
    const canonical = `${origin}/blog`

    return {
      routeKey: 'blog',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      robots: hasFilterOrExtraPage ? 'noindex, follow' : 'index, follow',
      ogType: 'website',
      ogTitle,
      ogDescription: description,
      ogUrl: canonical,
      ogImage: defaultOgImage,
      ogImageAlt: english ? 'PRISM4 Technical Engineering Blog' : 'وبلاگ فنی تیم مهندسی PRISM4',
      ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
      ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
      ogLocale: english ? 'en_US' : 'fa_IR',
      ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          websiteNode,
          {
            '@type': 'Blog',
            '@id': `${canonical}#blog`,
            url: canonical,
            name: title,
            description,
            inLanguage: ['fa', 'en'],
            publisher: { '@id': `${origin}/#organization` },
            blogPost: articles.map((article) => ({
              '@type': 'BlogPosting',
              '@id': `${origin}/blog/${encodeURIComponent(article.slug)}#article`,
              headline: articleText(article, english).title,
              url: `${origin}/blog/${encodeURIComponent(article.slug)}`,
              datePublished: article.publishedAt,
            })),
          },
          buildBreadcrumbSchema(origin, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Blog' : 'وبلاگ', path: '/blog' },
          ]),
        ],
      },
    }
  }

  // 7. Blog article (/blog/:slug)
  if (pathname.startsWith('/blog/')) {
    const rawSlug = pathname.slice('/blog/'.length)
    let decodedSlug: string
    try {
      decodedSlug = decodeURIComponent(rawSlug)
    } catch {
      decodedSlug = ''
    }
    const article = rawSlug.includes('/') ? undefined : findArticle(decodedSlug)
    if (article) {
      const text = articleText(article, english)
      const author = findMember(article.authorId)
      const authorUrl = author ? `${origin}/team/${encodeURIComponent(author.slug)}` : origin
      const canonical = `${origin}/blog/${encodeURIComponent(article.slug)}`
      const title = `${text.title} | PRISM4`
      const description = clampMetaDescription(text.summary)

      return {
        routeKey: `article:${article.slug}`,
        isNotFound: false,
        locale,
        dir,
        title,
        description,
        canonical,
        robots: 'index, follow',
        ogType: 'article',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonical,
        ogImage: defaultOgImage,
        ogImageAlt: text.title,
        ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
        ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
        ogLocale: english ? 'en_US' : 'fa_IR',
        ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
        twitterCard: 'summary_large_image',
        articleMeta: {
          publishedTime: article.publishedAt,
          authorUrl,
          tags: text.tags,
        },
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            orgNode,
            websiteNode,
            buildArticleSchema(article, origin, locale),
            ...(author
              ? [buildMemberPersonSchema(author, origin, locale, options.resolveAssetUrl)]
              : []),
            buildBreadcrumbSchema(origin, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Blog' : 'وبلاگ', path: '/blog' },
              { name: text.title, path: `/blog/${encodeURIComponent(article.slug)}` },
            ]),
          ],
        },
      }
    }
  }

  // 8. Fallback 404 / Unknown Entity
  const notFoundTitle = english ? 'Page Not Found | PRISM4' : 'صفحه پیدا نشد | PRISM4'
  const notFoundDesc = english
    ? 'The page or resource requested could not be found on PRISM4.'
    : 'صفحه یا مسیر درخواستی در وب‌سایت PRISM4 پیدا نشد.'
  const notFoundUrl = toAbsoluteUrl(pathname, origin)

  return {
    routeKey: '404',
    isNotFound: true,
    locale,
    dir,
    title: notFoundTitle,
    description: notFoundDesc,
    canonical: undefined,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogTitle: notFoundTitle,
    ogDescription: notFoundDesc,
    ogUrl: notFoundUrl,
    ogImage: defaultOgImage,
    ogImageAlt: 'PRISM4',
    ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
    ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    ogLocale: english ? 'en_US' : 'fa_IR',
    ogLocaleAlternate: english ? 'fa_IR' : 'en_US',
    twitterCard: 'summary',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [orgNode, websiteNode],
    },
  }
}

export function getAllIndexableRoutes(): readonly string[] {
  return [
    '/',
    '/team',
    ...members.map((member) => `/team/${encodeURIComponent(member.slug)}`),
    '/projects',
    ...projects.map((project) => `/projects/${encodeURIComponent(project.id)}`),
    '/blog',
    ...articles.map((article) => `/blog/${encodeURIComponent(article.slug)}`),
  ]
}
