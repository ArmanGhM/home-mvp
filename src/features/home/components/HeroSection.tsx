import { useMemo, useRef, type CSSProperties } from 'react'
import { Badge } from '@/shared/components/ui/Badge'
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
import { StoryButton } from './StoryButton'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * The hero's entrance is a pure-CSS sequence (backdrop → badge → heading → text → CTAs → stats → visual),
 * so the largest paint is the headline itself and never waits on a script.
 * Mobile order: headline, text, CTAs, visual, stats. Desktop: copy + stats on one side, visual on the other.
 */
export function HeroSection() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)
  const team = useTeam()
  const slides = useSlides(slidesBase)
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team])
  useMouseParallax(rootRef)

  return (
    <section id="top" ref={rootRef} aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop />
      </div>

      <Container className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-[1.1fr_1fr] xl:gap-x-16">
        <div className="max-w-2xl lg:self-end">
          <div className="hero-in" style={delay(120)}>
            <Badge dot>{t.hero.badge}</Badge>
          </div>

          <h1 id="hero-title" className="hero-rise mt-6 text-display font-semibold text-fg md:max-lg:text-[3.75rem]">
            <span className="block">{t.hero.titleLead}</span>{' '}
            <span className="block">
              {t.hero.titleConnector}
              <span className="text-gradient">{t.hero.titleHighlight}</span>
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-[34rem] text-lead text-fg-muted" style={delay(300)}>
            {t.hero.description}
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={delay(400)}>
            <Button to="/projects" size="lg" withArrow>
              {t.hero.ctaPrimary}
            </Button>
            <StoryButton />
          </div>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <HeroVisualSlot items={items} />
        </div>

        <div className="hero-in lg:col-start-1 lg:row-start-2 lg:self-start" style={delay(500)}>
          <HeroStats />
        </div>
      </Container>
    </section>
  )
}
