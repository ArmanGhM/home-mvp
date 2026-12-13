import { isRouteErrorResponse, useRouteError } from 'react-router'
import { LocaleLink } from '../../shared/components/LocaleLink'
import { NotFoundPage } from '../../shared/components/NotFoundPage'
import { useEnglish } from '../../shared/layouts/language'

export function RouteErrorPage() {
  const error = useRouteError()
  const english = useEnglish()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />
  return (
    <section lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <h1 id="page-title" tabIndex={-1} data-document-title={english ? 'Something went wrong | PRISM4' : 'نمایش صفحه با مشکل روبه‌رو شد | PRISM4'}>
        {english ? 'Something went wrong while loading this page' : 'نمایش صفحه با مشکل روبه‌رو شد'}
      </h1>
      <p>{english ? 'Please try again or return to the homepage.' : 'دوباره تلاش کنید.'}</p>
      <LocaleLink to="/">{english ? 'Back to Home' : 'بازگشت به خانه'}</LocaleLink>
    </section>
  )
}
