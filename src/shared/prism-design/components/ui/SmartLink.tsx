import type { AnchorHTMLAttributes } from 'react'
import { LocaleLink } from '../../../components/LocaleLink'

export function SmartLink({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }
  return (
    <LocaleLink to={href} {...props}>
      {children}
    </LocaleLink>
  )
}
