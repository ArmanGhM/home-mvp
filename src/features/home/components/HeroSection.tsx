import { useMemo, type CSSProperties } from 'react'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Container } from '../../../shared/prism-design/components/ui/Container'
import { useSlides, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePerformanceProfile } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { buildHeroItems } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import { HeroBackdrop } from './HeroBackdrop'
import { HeroStats } from './HeroStats'
import { HeroVisualSlot } from './HeroVisualSlot'
import { TypewriterPhrase } from './TypewriterPhrase'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function HeroSection() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale]
  const { tier } = usePerformanceProfile()
  const team = useTeam()
  const slides = useSlides(slidesBase)
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team])

  return (
    <section id="top" data-perf={tier} aria-labelledby="hero-title" className="relative isolate overflow-x-clip pt-4 pb-12 sm:pt-7 sm:pb-16 md:pt-10 md:pb-18 lg:pt-14 lg:pb-24">
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop tier={tier} />
      </div>

      <Container className="grid min-w-0 items-center gap-x-7 gap-y-7 sm:gap-y-9 md:grid-cols-[1.06fr_0.94fr] md:gap-x-8 md:gap-y-8 lg:grid-cols-[1.04fr_1fr] lg:gap-x-12 xl:gap-x-16">
        <div className="max-w-2xl min-w-0 md:self-center lg:self-end">
          <div className="hero-in" style={delay(60)}>
            <p className="text-accent-text inline-flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-wide sm:gap-3 sm:text-sm">
              <span aria-hidden="true" className="border-accent/70 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000_65%,#6b7cff)] sm:w-8 rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000_65%,#6b7cff)]" />
              <span>{t.hero.badge}</span>
              <span aria-hidden="true" className="text-fg-subtle hidden sm:inline">
                ·
              </span>
              <span className="text-fg-muted hidden font-medium sm:inline">{copy.hero.studioLabel}</span>
            </p>
          </div>

          <h1 id="hero-title" data-document-title={t.meta.title} tabIndex={-1} className="hero-rise text-display text-fg mt-3.5 font-semibold break-words sm:mt-4.5 md:max-lg:text-[2.1rem] lg:mt-5">
            <span className="block">{t.hero.headlineLead}</span>
            <TypewriterPhrase key={locale} phrases={t.hero.headlinePhrases} className="hero-slogan-text" />
          </h1>

          <p className="hero-in text-lead text-fg-muted mt-3.5 max-w-[34rem] sm:mt-5 md:text-[0.98rem] lg:mt-6 lg:text-[1.125rem]" style={delay(160)}>
            {t.hero.description}
          </p>

          <div className="hero-in mt-5 grid grid-cols-1 items-center gap-2.5 min-[420px]:flex min-[420px]:flex-wrap sm:mt-7 sm:gap-3.5" style={delay(220)}>
            <Button to="/projects" size="lg" withArrow className="w-full min-[420px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm">
              {t.hero.ctaPrimary}
            </Button>
            <Button
              to="/#contact"
              variant="secondary"
              size="lg"
              withArrow
              className={
                tier === 'high'
                  ? 'glass-panel hover:shadow-card w-full min-[420px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm'
                  : 'bg-surface/94 border-line-strong hover:shadow-card w-full min-[420px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm'
              }
            >
              {t.hero.ctaTalk}
            </Button>
          </div>
        </div>

        <div className="min-w-0 max-md:order-first md:col-start-2 md:row-start-1 md:self-center lg:row-span-2">
          <HeroVisualSlot items={items} tier={tier} />
        </div>

        <div className="hero-in min-w-0 md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-1 lg:row-start-2 lg:self-start" style={delay(280)}>
          <HeroStats tier={tier} className="md:max-lg:max-w-none" />
        </div>
      </Container>
    </section>
  )
}
