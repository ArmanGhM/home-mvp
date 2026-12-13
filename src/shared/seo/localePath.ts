export type RouteLocale = 'fa' | 'en'

function ensureLeadingSlash(path: string): string {
  if (!path) return '/'
  return path.startsWith('/') ? path : `/${path}`
}

function normalizeBasePath(pathname: string): string {
  const withLeading = ensureLeadingSlash(pathname)
  if (withLeading === '/') return '/'
  const trimmed = withLeading.replace(/\/+$/, '')
  return trimmed || '/'
}

export function extractLocaleFromPathname(pathname: string): RouteLocale {
  const normalized = normalizeBasePath(pathname)
  return normalized === '/en' || normalized.startsWith('/en/') ? 'en' : 'fa'
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizeBasePath(pathname)
  if (normalized === '/en') return '/'
  if (normalized.startsWith('/en/')) {
    return normalized.slice('/en'.length) || '/'
  }
  return normalized
}

export function localizePath(target: string, locale: RouteLocale): string {
  if (!target) return locale === 'en' ? '/en' : '/'
  if (/^(?:https?:|mailto:|tel:|data:|blob:)/i.test(target) || target.startsWith('#')) {
    return target
  }

  const hashIdx = target.indexOf('#')
  const beforeHash = hashIdx >= 0 ? target.slice(0, hashIdx) : target
  const hash = hashIdx >= 0 ? target.slice(hashIdx) : ''

  const queryIdx = beforeHash.indexOf('?')
  const rawPath = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash
  const search = queryIdx >= 0 ? beforeHash.slice(queryIdx) : ''

  const basePath = stripLocalePrefix(rawPath)
  const localizedPathname =
    locale === 'en' ? (basePath === '/' ? '/en' : `/en${basePath}`) : basePath

  return `${localizedPathname}${search}${hash}`
}

export function getAlternateLocalePaths(pathname: string): {
  readonly faPath: string
  readonly enPath: string
} {
  const basePath = stripLocalePrefix(pathname)
  return {
    faPath: basePath,
    enPath: basePath === '/' ? '/en' : `/en${basePath}`,
  }
}
