import type { Project } from '../types/content'

export interface ResolvedProjectLinks {
  liveUrl?: string
  repoUrl?: string
  liveHost: string | null
  repoHost: string | null
  hasLive: boolean
  hasRepo: boolean
}

export function isValidHttpUrl(url?: string): url is string {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

export function formatProjectHost(url?: string): string | null {
  if (!isValidHttpUrl(url)) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

export function resolveProjectLinks(links?: Project['links']): ResolvedProjectLinks {
  const liveUrl = isValidHttpUrl(links?.live) ? links.live : undefined
  const repoUrl = isValidHttpUrl(links?.repository) ? links.repository : undefined

  return {
    liveUrl,
    repoUrl,
    liveHost: formatProjectHost(liveUrl),
    repoHost: formatProjectHost(repoUrl),
    hasLive: Boolean(liveUrl),
    hasRepo: Boolean(repoUrl),
  }
}
