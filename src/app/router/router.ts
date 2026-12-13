import { createBrowserRouter } from 'react-router'
import { resolveRoutesForLocation, routes } from './routes'

export async function createAppRouter(
  pathname = typeof window !== 'undefined' ? window.location.pathname : '/',
) {
  const resolvedRoutes = await resolveRoutesForLocation(routes, pathname)
  return createBrowserRouter(resolvedRoutes, {
    basename: import.meta.env.BASE_URL,
  })
}
