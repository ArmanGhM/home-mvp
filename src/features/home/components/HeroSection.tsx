import { useMemo, useRef, type CSSProperties } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'
import { useSlides, useTeam } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'
import { useMouseParallax } from '@/shared/hooks/useMouseParallax'
import { slidesBase } from '../data/slides'
import { buildHeroItems } from '../data/heroItems'
import { HeroBackdrop } from './HeroBackdrop'
import { HeroStats } from './HeroStats'
import { HeroVisualSlot } from './HeroVisualSlot'
import { TypewriterPhrase } from './TypewriterPhrase'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * Hero centerpiece with frame-1 LCP headline, zero-CLS real-time typewriter
 * identity phrases, focused CTAs, architectural proof metrics, and the 4-member prism stage.
 */
export function HeroSection() {
  const { t, locale } = useI18n()
  const rootRef = useRef<HTMLElement>(null)
  const team = useTeam()
  const slides = useSlides(slidesBase)
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team])
  useMouseParallax(rootRef)

  return (
    <section
      id="top"
      ref={rootRef}
      aria-labelledby="hero-title"
      className="relative isolate pt-8 pb-16 sm:pt-12 md:pt-14 lg:pt-16 lg:pb-24"
    >
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop />
      </div>

      <Container className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.08fr_1fr] xl:gap-x-16">
        <div className="max-w-2xl lg:self-end">
          <div className="hero-in" style={delay(100)}>
            <p className="inline-flex items-center gap-3 text-sm font-medium text-accent-text">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[linear-gradient(90deg,#ff5a00,#ffb000_65%,#6b7cff)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000_65%,#6b7cff)]"
              />
              <span>{t.hero.badge}</span>
            </p>
          </div>

          <h1
            id="hero-title"
            className="hero-rise mt-5 text-display font-semibold text-fg md:max-lg:text-[3.1rem]"
          >
            <span className="block">{t.hero.headlineLead}</span>
            <TypewriterPhrase
              key={locale}
              phrases={t.hero.headlinePhrases}
              className="mt-2.5 text-gradient sm:mt-3.5"
            />
          </h1>

          <p className="hero-in mt-7 max-w-[35rem] text-lead text-fg-muted" style={delay(240)}>
            {t.hero.description}
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4" style={delay(340)}>
            <Button to="/projects" size="lg" withArrow className="max-[400px]:w-full">
              {t.hero.ctaPrimary}
            </Button>
            <Button
              to="/#contact"
              variant="secondary"
              size="lg"
              withArrow
              className="glass-panel hover:shadow-card max-[400px]:w-full"
            >
              {t.hero.ctaTalk}
            </Button>
          </div>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <HeroVisualSlot items={items} />
        </div>

        <div className="hero-in lg:col-start-1 lg:row-start-2 lg:self-start" style={delay(440)}>
          <HeroStats />
        </div>
      </Container>
    </section>
  )
}
