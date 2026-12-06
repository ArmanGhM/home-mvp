import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { scheduleScrollAnimations } from '@/shared/animations/scrollReveal'
import { Deferred } from '@/shared/components/ui/Deferred'
import { useI18n } from '@/shared/hooks/useI18n'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { ScrollManager } from './ScrollManager'

/** App shell: skip link, navbar, routed content, footer. Every feature renders inside <Outlet/>. */
export function RootLayout() {
  const { t } = useI18n()

  // GSAP loads on first interaction (or a long idle): the hero never waits for it.
  useEffect(() => scheduleScrollAnimations(), [])

  return (
    <>
      <a href="#main" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Deferred id="footer" className="min-h-[55rem] md:min-h-[27.5rem]">
        <Footer />
      </Deferred>
    </>
  )
}
