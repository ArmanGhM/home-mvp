export const DEFAULT_SITE_ORIGIN = 'https://home-mvp-five.vercel.app'
export const DEFAULT_OG_IMAGE_PATH = '/og/prism4-og.jpg'
export const DEFAULT_OG_IMAGE_WIDTH = 1376
export const DEFAULT_OG_IMAGE_HEIGHT = 768
export const PRISM4_REPO_URL = 'https://github.com/armin-panahi/PRISM4'

const PREVIEW_HOST_RE = /(?:localhost|127\.0\.0\.1|-git-|vercel\.app$)/i

export function getSiteOrigin(): string {
  const configured =
    typeof import.meta !== 'undefined'
      ? (import.meta.env?.VITE_SITE_URL as string | undefined)
      : undefined
  if (configured) {
    try {
      const parsed = new URL(configured)
      if (
        parsed.protocol === 'https:' &&
        (!PREVIEW_HOST_RE.test(parsed.hostname) || parsed.origin === DEFAULT_SITE_ORIGIN)
      ) {
        return parsed.origin.replace(/\/+$/, '')
      }
    } catch {
      // Fall back to the verified production Vercel origin when env URL is malformed.
    }
  }
  return DEFAULT_SITE_ORIGIN
}

export function normalizeCanonicalPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

export function toAbsoluteUrl(pathOrUrl: string, origin = getSiteOrigin()): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  if (/^(?:data|blob):/i.test(pathOrUrl)) return `${origin}${DEFAULT_OG_IMAGE_PATH}`
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${origin.replace(/\/+$/, '')}${normalizedPath}`
}
