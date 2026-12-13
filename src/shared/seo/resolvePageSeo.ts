import { articleText } from '../data/article-text'
import { articles } from '../data/articles'
import { memberText } from '../data/member-text'
import { members } from '../data/members'
import { getProjectCategory } from '../data/project-categories'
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
import {
  extractLocaleFromPathname,
  getAlternateLocalePaths,
  localizePath,
  stripLocalePrefix,
} from './localePath'
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildMemberPersonSchema,
  buildOrganizationSchema,
  buildProjectSchema,
  buildWebsiteSchema,
} from './schemaBuilders'
import {
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_WIDTH,
  getSiteOrigin,
  normalizeCanonicalPath,
  toAbsoluteUrl,
} from './siteOrigin'

export type SeoLocale = 'fa' | 'en'

export interface HreflangAlternate {
  readonly hreflang: 'fa' | 'en' | 'x-default'
  readonly href: string
}

export interface PageSeoMetadata {
  readonly routeKey: string
  readonly isNotFound: boolean
  readonly locale: SeoLocale
  readonly dir: 'rtl' | 'ltr'
  readonly title: string
  readonly description: string
  readonly canonical?: string
  readonly alternates: readonly HreflangAlternate[]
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

function buildAlternates(basePath: string, origin: string): readonly HreflangAlternate[] {
  const { faPath, enPath } = getAlternateLocalePaths(basePath)
  const faUrl = toAbsoluteUrl(faPath, origin)
  const enUrl = toAbsoluteUrl(enPath, origin)
  return [
    { hreflang: 'fa', href: faUrl },
    { hreflang: 'en', href: enUrl },
    { hreflang: 'x-default', href: faUrl },
  ]
}

export function resolvePageSeo(options: ResolveSeoOptions): PageSeoMetadata {
  const origin = (options.origin ?? getSiteOrigin()).replace(/\/+$/, '')
  const rawPathname = normalizeCanonicalPath(options.pathname)
  const urlLocale = extractLocaleFromPathname(rawPathname)
  const locale: SeoLocale = urlLocale === 'en' ? 'en' : options.locale === 'en' ? 'en' : 'fa'
  const english = locale === 'en'
  const dir: 'rtl' | 'ltr' = english ? 'ltr' : 'rtl'
  const basePath = stripLocalePrefix(rawPathname)
  const search = options.search ?? ''
  const defaultOgImage = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin)

  const orgNode = buildOrganizationSchema(origin, locale)
  const websiteNode = buildWebsiteSchema(origin, locale)

  // 1. Home (/ or /en)
  if (basePath === '/') {
    const title = english
      ? 'PRISM4 | Frontend Engineering & Design Capstone Team'
      : 'PRISM4 | تیم طراحی و مهندسی فرانت‌اند و محصولات دیجیتال'
    const description = english
      ? 'PRISM4 is a four-engineer frontend team—Arman Gholamali, Armin Panahi, Sam Ghorbani, and Amirhossein Feizi—featuring 32 projects, articles, and resumes.'
      : 'تیم چهارنفره PRISM4 با حضور آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی؛ طراحی رابط کاربری، ۳۲ پروژه وب و فول‌استک، مقالات فنی و رزومه‌ها.'
    const canonical = toAbsoluteUrl(localizePath('/', locale), origin)

    return {
      routeKey: 'home',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      alternates: buildAlternates('/', origin),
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

  // 2. Team directory (/team or /en/team)
  if (basePath === '/team') {
    const title = english
      ? 'PRISM4 Team | Engineers, Package Roles & Resumes'
      : 'تیم PRISM4 | معرفی اعضا، نقش‌ها و رزومه‌ها'
    const description = english
      ? 'Meet the PRISM4 engineers: Arman Gholamali, Armin Panahi (Team Lead), Sam Ghorbani, and Amirhossein Feizi—explore package ownership, projects, and PDF resumes.'
      : 'آشنایی با اعضای تیم PRISM4: آرمان غلامعلی، آرمین پناهی، سام قربانی و امیرحسین فیضی؛ بررسی مالکیت پکیج‌ها، پروژه‌ها، مقالات فنی و رزومه PDF هر عضو.'
    const canonical = toAbsoluteUrl(localizePath('/team', locale), origin)

    return {
      routeKey: 'team',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      alternates: buildAlternates('/team', origin),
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
                item: {
                  '@id': `${toAbsoluteUrl(localizePath(`/team/${encodeURIComponent(member.slug)}`, locale), origin)}#person`,
                },
              })),
            },
          },
          ...members.map((member) =>
            buildMemberPersonSchema(member, origin, locale, options.resolveAssetUrl),
          ),
          buildBreadcrumbSchema(origin, locale, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Team' : 'تیم', path: '/team' },
          ]),
        ],
      },
    }
  }

  // 3. Individual Member Profile & Resume (/team/:slug or /en/team/:slug)
  if (basePath.startsWith('/team/')) {
    const rawSlug = basePath.slice('/team/'.length)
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
      const canonicalPath = `/team/${encodeURIComponent(member.slug)}`
      const canonical = toAbsoluteUrl(localizePath(canonicalPath, locale), origin)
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
      const ogImage = resolvePublicImage(member.avatar?.src, origin, options.resolveAssetUrl)
      const usesPortrait = Boolean(member.avatar?.src) && ogImage !== defaultOgImage

      return {
        routeKey: `member:${member.slug}`,
        isNotFound: false,
        locale,
        dir,
        title,
        description,
        canonical,
        alternates: buildAlternates(canonicalPath, origin),
        robots: 'index, follow',
        ogType: 'profile',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonical,
        ogImage,
        ogImageAlt: english
          ? `${local.name} — PRISM4 Profile & Resume`
          : `${local.name} (${alt.name}) — پروفایل و رزومه در PRISM4`,
        ogImageWidth: usesPortrait ? 600 : DEFAULT_OG_IMAGE_WIDTH,
        ogImageHeight: usesPortrait ? 720 : DEFAULT_OG_IMAGE_HEIGHT,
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
            buildBreadcrumbSchema(origin, locale, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Team' : 'تیم', path: '/team' },
              { name: local.name, path: canonicalPath },
            ]),
          ],
        },
      }
    }
  }

  // 4. Projects catalog (/projects or /en/projects)
  if (basePath === '/projects') {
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
    const canonical = toAbsoluteUrl(localizePath('/projects', locale), origin)

    return {
      routeKey: 'projects',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      alternates: buildAlternates('/projects', origin),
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
                url: toAbsoluteUrl(
                  localizePath(`/projects/${encodeURIComponent(project.id)}`, locale),
                  origin,
                ),
                name: projectText(project, english).title,
              })),
            },
          },
          buildBreadcrumbSchema(origin, locale, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Projects' : 'پروژه‌ها', path: '/projects' },
          ]),
        ],
      },
    }
  }

  // 5. Project detail (/projects/:id or /en/projects/:id)
  if (basePath.startsWith('/projects/')) {
    const rawId = basePath.slice('/projects/'.length)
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
      const canonicalPath = `/projects/${encodeURIComponent(project.id)}`
      const canonical = toAbsoluteUrl(localizePath(canonicalPath, locale), origin)
      const category = getProjectCategory(project)
      const titleSuffix = english ? ' | PRISM4 Project' : ' | پروژه PRISM4'
      const bilingualLead =
        !english && alt.title !== local.title ? `${local.title} (${alt.title})` : local.title
      let title =
        bilingualLead.length + titleSuffix.length <= 64
          ? `${bilingualLead}${titleSuffix}`
          : `${local.title}${titleSuffix}`
      if (title.length < 36) {
        const enriched = `${local.title} — ${category[locale]}${titleSuffix}`
        if (enriched.length <= 66) {
          title = enriched
        }
      }
      const techSlice = project.tags.slice(0, 4).join('، ')
      const baseDesc = english
        ? `${local.summary} Built by ${creatorNames} with ${project.tags.slice(0, 4).join(', ')}.`
        : `${local.summary} ساخته شده توسط ${creatorNames} با ${techSlice}.`
      const expandedDesc = baseDesc.length < 110 ? `${baseDesc} ${local.problem}` : baseDesc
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
        alternates: buildAlternates(canonicalPath, origin),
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
            buildBreadcrumbSchema(origin, locale, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Projects' : 'پروژه‌ها', path: '/projects' },
              { name: local.title, path: canonicalPath },
            ]),
          ],
        },
      }
    }
  }

  // 6. Blog listing (/blog or /en/blog)
  if (basePath === '/blog') {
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
    const canonical = toAbsoluteUrl(localizePath('/blog', locale), origin)

    return {
      routeKey: 'blog',
      isNotFound: false,
      locale,
      dir,
      title,
      description,
      canonical,
      alternates: buildAlternates('/blog', origin),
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
            blogPost: articles.map((article) => {
              const articleUrl = toAbsoluteUrl(
                localizePath(`/blog/${encodeURIComponent(article.slug)}`, locale),
                origin,
              )
              return {
                '@type': 'BlogPosting',
                '@id': `${articleUrl}#article`,
                headline: articleText(article, english).title,
                url: articleUrl,
                datePublished: article.publishedAt,
              }
            }),
          },
          buildBreadcrumbSchema(origin, locale, [
            { name: english ? 'Home' : 'خانه', path: '/' },
            { name: english ? 'Blog' : 'وبلاگ', path: '/blog' },
          ]),
        ],
      },
    }
  }

  // 7. Blog article (/blog/:slug or /en/blog/:slug)
  if (basePath.startsWith('/blog/')) {
    const rawSlug = basePath.slice('/blog/'.length)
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
      const authorUrl = author
        ? toAbsoluteUrl(localizePath(`/team/${encodeURIComponent(author.slug)}`, locale), origin)
        : origin
      const canonicalPath = `/blog/${encodeURIComponent(article.slug)}`
      const canonical = toAbsoluteUrl(localizePath(canonicalPath, locale), origin)
      const title = `${text.title} | PRISM4`
      const description = clampMetaDescription(text.summary)
      const ogImage = toAbsoluteUrl(`/og/articles/${encodeURIComponent(article.slug)}.png`, origin)

      return {
        routeKey: `article:${article.slug}`,
        isNotFound: false,
        locale,
        dir,
        title,
        description,
        canonical,
        alternates: buildAlternates(canonicalPath, origin),
        robots: 'index, follow',
        ogType: 'article',
        ogTitle: title,
        ogDescription: description,
        ogUrl: canonical,
        ogImage,
        ogImageAlt: text.title,
        ogImageWidth: 1200,
        ogImageHeight: 630,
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
            buildBreadcrumbSchema(origin, locale, [
              { name: english ? 'Home' : 'خانه', path: '/' },
              { name: english ? 'Blog' : 'وبلاگ', path: '/blog' },
              { name: text.title, path: canonicalPath },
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
  const notFoundUrl = toAbsoluteUrl(rawPathname, origin)

  return {
    routeKey: '404',
    isNotFound: true,
    locale,
    dir,
    title: notFoundTitle,
    description: notFoundDesc,
    canonical: undefined,
    alternates: [],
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

export function getAllIndexableRoutes(scope: 'all' | 'fa' | 'en' = 'all'): readonly string[] {
  const faRoutes = [
    '/',
    '/team',
    ...members.map((member) => `/team/${encodeURIComponent(member.slug)}`),
    '/projects',
    ...projects.map((project) => `/projects/${encodeURIComponent(project.id)}`),
    '/blog',
    ...articles.map((article) => `/blog/${encodeURIComponent(article.slug)}`),
  ]
  if (scope === 'fa') return faRoutes
  const enRoutes = faRoutes.map((route) => localizePath(route, 'en'))
  if (scope === 'en') return enRoutes
  return [...faRoutes, ...enRoutes]
}
