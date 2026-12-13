import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { BlogShell } from './BlogShell'
import { useEnglish } from './language'
import motionFeatures from '../prism-design/animations/motionFeatures'
import { PRISM_DURATION, PRISM_EASE } from '../prism-design/animations/presets'
import { DesignProviders } from '../prism-design/layouts/DesignProviders'
import { Navbar } from '../prism-design/layouts/Navbar'
import { Footer } from '../prism-design/layouts/Footer'
import { MobileBottomNav } from '../prism-design/layouts/MobileBottomNav'
import { useTheme } from '../prism-design/hooks/useTheme'
import '@fontsource-variable/geist'
import '../prism-design/styles/prism.css'

function SiteMain({ className }: { className?: string }) {
  const { pathname, hash, key } = useLocation()
  const english = useEnglish()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    document.title = heading?.dataset.documentTitle ?? (heading ? heading.textContent + ' | PRISM4' : 'PRISM4')
  }, [pathname, english])

  useEffect(() => {
    if (!hash) return
    let targetId: string
    try {
      targetId = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(targetId)
      if (!target) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      // Hash links to content move keyboard focus as well as the viewport.
      if (!target.hasAttribute('tabindex') && target.tabIndex < 0) target.tabIndex = -1
      target.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  useEffect(() => {
    if (hash) return
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    } else {
      mainRef.current?.focus({ preventScroll: true })
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <main className={className} id="main-content" ref={mainRef} tabIndex={-1}>
      <LazyMotion features={motionFeatures}>
        <MotionConfig reducedMotion="user">
          <m.div key={pathname} initial={{ opacity: 0.94, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: PRISM_DURATION.fast, ease: PRISM_EASE }}>
            <Outlet />
          </m.div>
        </MotionConfig>
      </LazyMotion>
    </main>
  )
}

function SiteChrome() {
  const { pathname } = useLocation()
  const { theme } = useTheme()
  const blog = pathname === '/blog' || pathname.startsWith('/blog/')
  const home = pathname === '/'
  const projectsRoute = pathname === '/projects' || pathname.startsWith('/projects/')
  const teamRoute = pathname === '/team' || pathname.startsWith('/team/')
  const mainClassName = home ? 'prism-design prism-home-main' : projectsRoute ? 'prism-design prism-projects-main' : 'prism-page-main'

  return (
    <div className="prism-layout" data-design-page={home || blog || projectsRoute || teamRoute} data-theme={theme}>
      <div className="prism-design">
        <Navbar />
      </div>
      <div className="prism-layout-body">
        {blog ? (
          <BlogShell>
            <SiteMain />
          </BlogShell>
        ) : (
          <SiteMain className={mainClassName} />
        )}
      </div>
      <div className="prism-design">
        <Footer />
        <MobileBottomNav />
      </div>
    </div>
  )
}

/** Preserve the existing route tree and Outlet. Only package A's visual shell changes. */
export function SiteLayout() {
  return (
    <DesignProviders>
      <SiteChrome />
    </DesignProviders>
  )
}
