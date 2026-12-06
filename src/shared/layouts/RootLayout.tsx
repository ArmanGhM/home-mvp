import { lazy, Suspense, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { scheduleScrollAnimations } from '@/shared/animations/scrollReveal'
import { Deferred } from '@/shared/components/ui/Deferred'
import { ScrollProgress } from '@/shared/components/ui/ScrollProgress'
import { useI18n } from '@/shared/hooks/useI18n'
import { MobileBottomNav } from './MobileBottomNav'
import { Navbar } from './Navbar'
import { ScrollManager } from './ScrollManager'

const Footer = lazy(() => import('./Footer').then((m) => ({ default: m.Footer })))

/** App shell: skip link, desktop header, routed content, lazy footer, and mobile floating bottom nav. */
export function RootLayout() {
  const { t } = useI18n()

  // GSAP loads on first interaction (or a long idle): the hero never waits for it.
  useEffect(() => scheduleScrollAnimations(), [])

  return (
    <>
      <a href="#main" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      {/* Phone top reading progress bar (2px fixed) */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 md:hidden">
        <ScrollProgress />
      </div>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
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
