import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '@/features/home/pages/HomePage'
import { RootLayout } from '@/shared/layouts/RootLayout'
import { NotFoundPage, PlaceholderPage } from './PlaceholderPage'

/**
 * Package A owns `/`. The other routes are placeholders, so replace the
 * `element` of your route with your own feature page.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'team/*', element: <PlaceholderPage section="team" /> },
      { path: 'projects/*', element: <PlaceholderPage section="projects" /> },
      { path: 'blog/*', element: <PlaceholderPage section="insights" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
