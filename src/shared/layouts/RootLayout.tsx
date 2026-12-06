import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Deferred } from '@/shared/components/ui/Deferred'
import { MobileBottomNav } from './MobileBottomNav'
import { Navbar } from './Navbar'
import { ScrollManager } from './ScrollManager'

const Footer = lazy(() => import('./Footer').then((m) => ({ default: m.Footer })))

/** App shell: permanently fixed header (with integrated skip link), routed #main-content, lazy footer, and mobile bottom nav. */
export function RootLayout() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="pt-[var(--header-height)] outline-none">
        <Outlet />
      </main>
      <Deferred id="footer" className="min-h-[42rem] md:min-h-[30rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[42rem] md:min-h-[30rem]" />}>
          <Footer />
        </Suspense>
      </Deferred>
      <MobileBottomNav />
    </>
  )
}
