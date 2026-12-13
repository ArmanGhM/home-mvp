import type { Ref } from 'react'
import { Link, type LinkProps, type To } from 'react-router'
import { useEnglish } from '../layouts/language'
import { localizePath } from '../seo/localePath'

export interface LocaleLinkProps extends LinkProps {
  ref?: Ref<HTMLAnchorElement>
}

function localizeTo(to: To, english: boolean): To {
  const locale = english ? 'en' : 'fa'
  if (typeof to === 'string') {
    return localizePath(to, locale)
  }
  return {
    ...to,
    ...(to.pathname !== undefined ? { pathname: localizePath(to.pathname, locale) } : {}),
  }
}

export function LocaleLink({ to, ref, ...rest }: LocaleLinkProps) {
  const english = useEnglish()
  return <Link ref={ref} to={localizeTo(to, english)} {...rest} />
}
