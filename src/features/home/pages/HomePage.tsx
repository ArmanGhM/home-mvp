import { Deferred } from '@/shared/components/ui/Deferred'
import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { HeroSection } from '../components/HeroSection'
import { InsightsPreview } from '../components/InsightsPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { TeamPreview } from '../components/TeamPreview'

/**
 * The hero renders immediately. Everything below the fold mounts progressively
 * (one section per idle slice, or sooner when scrolled near), which keeps the
 * start-up main thread free. Placeholders keep each section's `#id` and rough height.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <Deferred id="about" className="min-h-[66rem] sm:min-h-[60rem] lg:min-h-[48rem]">
        <AboutSection />
      </Deferred>
      <Deferred id="team" className="min-h-[136rem] sm:min-h-[80rem] md:min-h-[92rem] lg:min-h-[54rem]">
        <TeamPreview />
      </Deferred>
      <Deferred id="projects" className="min-h-[178rem] sm:min-h-[221rem] md:min-h-[253rem] lg:min-h-[145rem] xl:min-h-[157rem]">
        <ProjectsShowcase />
      </Deferred>
      <Deferred id="insights" className="min-h-[104rem] sm:min-h-[60rem] lg:min-h-[64rem]">
        <InsightsPreview />
      </Deferred>
      <Deferred id="contact" className="min-h-[68rem] md:min-h-[72rem] lg:min-h-[60rem] xl:min-h-[64rem]">
        <ContactSection />
      </Deferred>
    </>
  )
}
