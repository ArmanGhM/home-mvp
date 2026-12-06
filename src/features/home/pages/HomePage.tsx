import { lazy, Suspense } from 'react'
import { Deferred } from '@/shared/components/ui/Deferred'
import { HeroSection } from '../components/HeroSection'

const AboutSection = lazy(() => import('../components/AboutSection').then((m) => ({ default: m.AboutSection })))
const TeamPreview = lazy(() => import('../components/TeamPreview').then((m) => ({ default: m.TeamPreview })))
const ProjectsShowcase = lazy(() => import('../components/ProjectsShowcase').then((m) => ({ default: m.ProjectsShowcase })))
const InsightsPreview = lazy(() => import('../components/InsightsPreview').then((m) => ({ default: m.InsightsPreview })))
const ContactSection = lazy(() => import('../components/ContactSection').then((m) => ({ default: m.ContactSection })))

/**
 * The hero renders immediately. Below-the-fold sections are code-split and
 * mounted progressively inside Deferred slots with matched min-heights for zero CLS.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <Deferred id="about" className="min-h-[62rem] sm:min-h-[54rem] lg:min-h-[44rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[62rem] sm:min-h-[54rem] lg:min-h-[44rem]" />}>
          <AboutSection />
        </Suspense>
      </Deferred>
      <Deferred id="team" className="min-h-[120rem] sm:min-h-[74rem] lg:min-h-[48rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[120rem] sm:min-h-[74rem] lg:min-h-[48rem]" />}>
          <TeamPreview />
        </Suspense>
      </Deferred>
      <Deferred id="projects" className="min-h-[44rem] sm:min-h-[48rem] lg:min-h-[46rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[44rem] sm:min-h-[48rem] lg:min-h-[46rem]" />}>
          <ProjectsShowcase />
        </Suspense>
      </Deferred>
      <Deferred id="insights" className="min-h-[44rem] sm:min-h-[46rem] lg:min-h-[44rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[44rem] sm:min-h-[46rem] lg:min-h-[44rem]" />}>
          <InsightsPreview />
        </Suspense>
      </Deferred>
      <Deferred id="contact" className="min-h-[64rem] md:min-h-[68rem] lg:min-h-[54rem]">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[64rem] md:min-h-[68rem] lg:min-h-[54rem]" />}>
          <ContactSection />
        </Suspense>
      </Deferred>
    </>
  )
}
