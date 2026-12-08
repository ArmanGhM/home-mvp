import { useMemo, useRef, type CSSProperties } from 'react'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Container } from '../../../shared/prism-design/components/ui/Container'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useSlides, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMouseParallax } from '../../../shared/prism-design/hooks/useMouseParallax'
import { usePerformanceProfile } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import { buildHeroItems } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'
import { HeroBackdrop } from './HeroBackdrop'
import { HeroStats } from './HeroStats'
import { HeroVisual } from './HeroVisual'
import { TypewriterPhrase } from './TypewriterPhrase'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function HeroSection() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale]
  const rootRef = useRef<HTMLElement>(null)
  const { tier } = usePerformanceProfile()
  const team = useTeam()
  const slides = useSlides(slidesBase)
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team])
  useMouseParallax(rootRef, tier === 'high')

  return (
    <section id="top" ref={rootRef} data-perf={tier} aria-labelledby="hero-title" className="relative isolate overflow-x-clip pt-3 pb-8 sm:pt-6 sm:pb-10 md:pt-8 md:pb-12 lg:pt-11 lg:pb-14">
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop tier={tier} />
      </div>

      <Container className="min-w-0">
        {/* Architectural Masthead Coordinate Bar */}
        <div
          className="hero-in border-line/85 mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b pb-3 text-[11px] font-semibold tracking-wider uppercase sm:mb-8"
          style={delay(30)}
        >
          <div className="flex items-center gap-2.5">
            <PrismMark size={16} className="shrink-0" />
            <span className={styles.gradientTextAccent}>{t.hero.badge}</span>
          </div>
          <p className="text-fg-muted hidden sm:block">{copy.hero.studioCue}</p>
          <p className={cn(styles.indexNumeral, 'text-[11px]')}>{copy.hero.blueprintTag}</p>
        </div>

        <div className="grid min-w-0 items-center gap-x-8 gap-y-10 md:grid-cols-[1.06fr_0.94fr] lg:gap-x-12 xl:gap-x-16">
          {/* Monumental Asymmetric Typography & Four-Facet Convergence */}
          <div className="relative min-w-0">
            <span aria-hidden="true" className={cn(styles.heroWatermark, 'pointer-events-none absolute -top-5 -start-2 -z-10 opacity-70 max-sm:hidden lg:-top-9 lg:-start-4')}>
              {formatNumber(4, locale, 2)}
            </span>

            <p className="text-fg-subtle mb-3 text-xs font-semibold tracking-wider uppercase sm:hidden">{copy.hero.studioCue}</p>

            <h1 id="hero-title" data-document-title={t.meta.title} tabIndex={-1} className={cn('hero-rise text-fg font-semibold break-words', styles.heroHeading)}>
              <span className="block">{t.hero.headlineLead}</span>
              <TypewriterPhrase key={locale} phrases={t.hero.headlinePhrases} className={styles.heroSlogan} />
            </h1>

            <p className="hero-in text-lead text-fg-muted mt-4 max-w-[34rem] sm:mt-5 md:text-[0.98rem] lg:mt-6 lg:text-[1.08rem]" style={delay(160)}>
              {t.hero.description}
            </p>

            {/* Four-Perspective Spectral Index Ribbon */}
            <div aria-hidden="true" className="hero-in border-line/75 mt-5 grid grid-cols-4 gap-2 border-y py-2.5" style={delay(200)}>
              {copy.about.pillars.map((pillar, i) => (
                <div key={pillar.code} className="flex min-w-0 items-center gap-1.5">
                  <span className="size-1.5 shrink-0 rotate-45" style={{ backgroundColor: slidesBase[i]?.accent ?? 'var(--accent)' }} />
                  <span className="text-fg-subtle truncate text-[10px] font-semibold tracking-wider uppercase sm:text-[11px]">
                    {pillar.code} · {pillar.label.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Hierarchy */}
            <div className="hero-in mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5" style={delay(240)}>
              <Button to="/projects" size="lg" withArrow className={cn(styles.gradientPrimaryBtn, 'w-full whitespace-nowrap min-[430px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm')}>
                {t.hero.ctaPrimary}
              </Button>
              <Button
                to="/team"
                variant="secondary"
                size="lg"
                withArrow
                className={cn(styles.gradientOutlineBtn, 'w-full whitespace-nowrap min-[430px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm')}
              >
                {copy.hero.teamCta}
              </Button>
              <SmartLink
                href="/#contact"
                className="text-fg-muted hover:text-accent-text inline-flex h-10 items-center gap-1.5 px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm"
              >
                <span>{t.hero.ctaTalk}</span>
                <ArrowRightIcon size={14} className="text-accent-text rtl:-scale-x-100" />
              </SmartLink>
            </div>
          </div>

          {/* Suspended Prismatic Monolith & Four-Member Cast */}
          <div className="min-w-0">
            <HeroVisual items={items} tier={tier} />
          </div>
        </div>

        {/* Open Architectural Ledger Plinth bridging Hero into About */}
        <div className="hero-in mt-9 sm:mt-11 lg:mt-14" style={delay(300)}>
          <HeroStats tier={tier} />
        </div>
      </Container>

      {/* Refracted Triangular Apex Seam guiding down into #about */}
      <div aria-hidden="true" className="pointer-events-none mt-7 flex items-center justify-center sm:mt-9 lg:mt-10">
        <span className={cn(styles.spectralHairline, 'w-20 opacity-55 sm:w-36')} />
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none" className="mx-3 shrink-0">
          <path d="M1 1 14 14 27 1" stroke="var(--accent)" strokeOpacity="0.78" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 1 14 7 20 1" stroke="var(--prism-secondary)" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={cn(styles.spectralHairline, 'w-20 opacity-55 sm:w-36')} />
      </div>
    </section>
  )
}
