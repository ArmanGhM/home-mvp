import { matchRoutes, Outlet, type RouteObject } from 'react-router'
import { NotFoundPage } from '../../shared/components/NotFoundPage'
import { SiteLayout } from '../../shared/layouts/SiteLayout'
import { RouteErrorPage } from './RouteErrorPage'

function createLocaleChildRoutes(): RouteObject[] {
  return [
    {
      index: true,
      lazy: () => import('../../features/home/pages/HomePage').then((m) => ({ Component: m.HomePage })),
    },
    {
      path: 'team',
      lazy: () => import('../../features/team/pages/TeamPage').then((m) => ({ Component: m.TeamPage })),
    },
    {
      path: 'team/:slug',
      lazy: () => import('../../features/team/pages/MemberPage').then((m) => ({ Component: m.MemberPage })),
    },
    {
      path: 'projects',
      lazy: () => import('../../features/projects/pages/ProjectsListPage').then((m) => ({ Component: m.ProjectsPage })),
    },
    {
      path: 'projects/:id',
      lazy: () => import('../../features/projects/pages/ProjectDetailPage').then((m) => ({ Component: m.ProjectPage })),
    },
    {
      path: 'blog',
      lazy: () => import('../../features/blog/pages/BlogPage').then((m) => ({ Component: m.BlogPage })),
    },
    {
      path: 'blog/:slug',
      lazy: () => import('../../features/blog/pages/ArticlePage').then((m) => ({ Component: m.ArticlePage })),
    },
    { path: '*', element: <NotFoundPage /> },
  ]
}

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    hydrateFallbackElement: null,
    children: [
      {
        element: <Outlet />,
        errorElement: <RouteErrorPage />,
        children: [
          ...createLocaleChildRoutes(),
          {
            path: 'en',
            element: <Outlet />,
            errorElement: <RouteErrorPage />,
            children: createLocaleChildRoutes(),
          },
        ],
      },
    ],
  },
]

function cloneRouteTree(routeList: RouteObject[]): RouteObject[] {
  return routeList.map((route) => {
    const cloned: RouteObject = { ...route }
    if (route.children) {
      cloned.children = cloneRouteTree(route.children)
    }
    return cloned
  })
}

/**
 * Resolves any lazy route module matching the initial pathname before router
 * creation so `hydrateRoot` renders the exact prerendered DOM synchronously
 * without flashing a HydrateFallback or triggering a hydration mismatch.
 */
export async function resolveRoutesForLocation(routeList: RouteObject[], pathname: string): Promise<RouteObject[]> {
  const cloned = cloneRouteTree(routeList)
  const matches = matchRoutes(cloned, pathname)
  if (!matches) return cloned

  await Promise.all(
    matches.map(async (match) => {
      const lazyFn = match.route.lazy
      if (typeof lazyFn === 'function') {
        const resolved = await lazyFn()
        Object.assign(match.route, resolved)
        delete match.route.lazy
      }
    }),
  )

  return cloned
}
