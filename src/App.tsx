import { RouterProvider } from 'react-router/dom'

type AppRouter = Parameters<typeof RouterProvider>[0]['router']

export default function App({ router }: { router: AppRouter }) {
  return <RouterProvider router={router} />
}
