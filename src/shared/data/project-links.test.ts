import { describe, expect, it } from 'vitest'
import { formatProjectHost, isValidHttpUrl, resolveProjectLinks } from './project-links'

describe('resolveProjectLinks', () => {
  it('resolves valid http and https live/repository links and hostnames', () => {
    const resolved = resolveProjectLinks({
      live: 'https://sam-market.vercel.app/',
      repository: 'https://github.com/Sami-gh05/tdd-shop',
    })
    expect(resolved).toEqual({
      liveUrl: 'https://sam-market.vercel.app/',
      repoUrl: 'https://github.com/Sami-gh05/tdd-shop',
      liveHost: 'sam-market.vercel.app',
      repoHost: 'github.com',
      hasLive: true,
      hasRepo: true,
    })
  })

  it('handles repository-only, live-only, and missing link combinations cleanly', () => {
    expect(resolveProjectLinks({ repository: 'https://github.com/armin-panahi/PRISM4' })).toEqual({
      liveUrl: undefined,
      repoUrl: 'https://github.com/armin-panahi/PRISM4',
      liveHost: null,
      repoHost: 'github.com',
      hasLive: false,
      hasRepo: true,
    })

    expect(resolveProjectLinks({ live: 'http://localhost:3000/demo' })).toEqual({
      liveUrl: 'http://localhost:3000/demo',
      repoUrl: undefined,
      liveHost: 'localhost',
      repoHost: null,
      hasLive: true,
      hasRepo: false,
    })

    expect(resolveProjectLinks(undefined)).toEqual({
      liveUrl: undefined,
      repoUrl: undefined,
      liveHost: null,
      repoHost: null,
      hasLive: false,
      hasRepo: false,
    })
  })

  it('rejects empty, malformed, and unsafe non-http(s) URLs', () => {
    expect(isValidHttpUrl('')).toBe(false)
    expect(isValidHttpUrl('not-a-url')).toBe(false)
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false)
    expect(formatProjectHost('mailto:test@example.com')).toBeNull()
    expect(
      resolveProjectLinks({
        live: 'javascript:void(0)',
        repository: 'ftp://example.com/repo',
      }),
    ).toEqual({
      liveUrl: undefined,
      repoUrl: undefined,
      liveHost: null,
      repoHost: null,
      hasLive: false,
      hasRepo: false,
    })
  })
})
