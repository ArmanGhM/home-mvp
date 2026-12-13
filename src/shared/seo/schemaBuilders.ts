import { articleReadingMinutes, articleText } from '../data/article-text'
import { localizeExperiences, memberText } from '../data/member-text'
import { members } from '../data/members'
import { getProjectCategory } from '../data/project-categories'
import { resolveProjectLinks } from '../data/project-links'
import { projectText } from '../data/project-text'
import { findMember } from '../data/selectors'
import type { Article, Member, Project } from '../types/content'
import { localizePath, type RouteLocale } from './localePath'
import { DEFAULT_OG_IMAGE_PATH, PRISM4_REPO_URL, toAbsoluteUrl } from './siteOrigin'

export function buildOrganizationSchema(origin: string, locale: RouteLocale) {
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
      const memberUrl = toAbsoluteUrl(
        localizePath(`/team/${encodeURIComponent(member.slug)}`, locale),
        origin,
      )
      return {
        '@type': 'Person',
        '@id': `${memberUrl}#person`,
        name: local.name,
        alternateName: alt.name,
        url: memberUrl,
      }
    }),
  }
}

export function buildWebsiteSchema(origin: string, locale: RouteLocale) {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: toAbsoluteUrl(localizePath('/', locale), origin),
    name: 'PRISM4',
    inLanguage: ['fa', 'en'],
    publisher: { '@id': `${origin}/#organization` },
    description:
      locale === 'en'
        ? 'Collaborative frontend engineering portfolio, member resumes, 32 projects, and technical articles by PRISM4.'
        : 'پورتفولیوی تیمی PRISM4 شامل پروفایل و رزومه ۴ عضو، ۳۲ پروژه وب و نرم‌افزار و مقالات فنی.',
  }
}

export function buildBreadcrumbSchema(
  origin: string,
  locale: RouteLocale,
  items: ReadonlyArray<{ readonly name: string; readonly path: string }>,
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(localizePath(item.path, locale), origin),
    })),
  }
}

export function buildMemberPersonSchema(
  member: Member,
  origin: string,
  locale: RouteLocale,
  resolveAssetUrl?: (url: string) => string,
) {
  const english = locale === 'en'
  const local = memberText(member, english)
  const alt = memberText(member, !english)
  const memberUrl = toAbsoluteUrl(
    localizePath(`/team/${encodeURIComponent(member.slug)}`, locale),
    origin,
  )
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

export function buildProjectSchema(
  project: Project,
  origin: string,
  locale: RouteLocale,
  resolveAssetUrl?: (url: string) => string,
) {
  const english = locale === 'en'
  const localized = projectText(project, english)
  const alt = projectText(project, !english)
  const category = getProjectCategory(project)
  const { liveUrl, repoUrl } = resolveProjectLinks(project.links)
  const projectUrl = toAbsoluteUrl(
    localizePath(`/projects/${encodeURIComponent(project.id)}`, locale),
    origin,
  )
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
    genre: category[locale],
    creator: creators.map((c) => ({
      '@id': `${toAbsoluteUrl(localizePath(`/team/${encodeURIComponent(c.slug)}`, locale), origin)}#person`,
    })),
    author: creators.map((c) => ({
      '@id': `${toAbsoluteUrl(localizePath(`/team/${encodeURIComponent(c.slug)}`, locale), origin)}#person`,
    })),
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

export function buildArticleSchema(article: Article, origin: string, locale: RouteLocale) {
  const english = locale === 'en'
  const text = articleText(article, english)
  const altText = articleText(article, !english)
  const author = findMember(article.authorId)
  const articleUrl = toAbsoluteUrl(
    localizePath(`/blog/${encodeURIComponent(article.slug)}`, locale),
    origin,
  )
  const articleOgPath = `/og/articles/${encodeURIComponent(article.slug)}.png`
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
    image: toAbsoluteUrl(articleOgPath, origin),
    author: author
      ? {
          '@id': `${toAbsoluteUrl(localizePath(`/team/${encodeURIComponent(author.slug)}`, locale), origin)}#person`,
        }
      : { '@id': `${origin}/#organization` },
    publisher: { '@id': `${origin}/#organization` },
    isPartOf: { '@id': `${origin}/#website` },
  }
}
