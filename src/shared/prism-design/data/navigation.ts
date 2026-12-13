import { stripLocalePrefix } from '../../seo/localePath'
import type { NavItem } from '../types/index'

export const navItems: NavItem[] = [
  { id: 'home', to: '/' },
  { id: 'team', to: '/team' },
  { id: 'projects', to: '/projects' },
  { id: 'insights', to: '/blog' },
]

function splitTo(to: string): { path: string; hash: string } {
  const i = to.indexOf('#')
  return i === -1 ? { path: to, hash: '' } : { path: to.slice(0, i) || '/', hash: to.slice(i) }
}

export function getActiveNavTo(
  items: NavItem[],
  pathname: string,
  hash: string,
): string | undefined {
  const basePath = stripLocalePrefix(pathname)
  const byHash = items.find((item) => {
    const t = splitTo(item.to)
    return t.hash !== '' && t.path === basePath && t.hash === hash
  })
  if (byHash) return byHash.to

  return items
    .filter((item) => {
      const t = splitTo(item.to)
      if (t.hash !== '') return false
      return t.path === '/'
        ? basePath === '/'
        : basePath === t.path || basePath.startsWith(`${t.path}/`)
    })
    .sort((a, b) => b.to.length - a.to.length)[0]?.to
}
