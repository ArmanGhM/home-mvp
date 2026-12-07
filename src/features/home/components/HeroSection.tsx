import { useMemo, useRef, type CSSProperties } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Container } from '@/shared/components/ui/Container';
import { useSlides, useTeam } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';
import { useMouseParallax } from '@/shared/hooks/useMouseParallax';
import { usePerformanceProfile } from '@/shared/hooks/usePerformanceProfile';
import { slidesBase } from '../data/slides';
import { buildHeroItems } from '../data/heroItems';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroStats } from './HeroStats';
import { HeroVisualSlot } from './HeroVisualSlot';
import { TypewriterPhrase } from './TypewriterPhrase';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function HeroSection() {
  const { t, locale } = useI18n();
  const rootRef = useRef<HTMLElement>(null);
  const { tier } = usePerformanceProfile();
  const team = useTeam();
  const slides = useSlides(slidesBase);
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team]);
  useMouseParallax(rootRef, tier === 'high');

  return (
    <section
      id="top"
      ref={rootRef}
      data-perf={tier}
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip pt-6 pb-14 sm:pt-11 sm:pb-16 md:pt-14 lg:pt-16 lg:pb-24"
    >
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop tier={tier} />
      </div>

      <Container className="grid min-w-0 items-center gap-x-10 gap-y-8 sm:gap-y-10 lg:grid-cols-[1.06fr_1fr] lg:gap-x-12 xl:gap-x-16">
        <div className="max-w-2xl min-w-0 lg:self-end">
          <div className="hero-in" style={delay(100)}>
            <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-medium sm:gap-3 sm:text-sm">
              <span
                aria-hidden="true"
                className="h-px w-7 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000_65%,#6b7cff)] sm:w-8 rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000_65%,#6b7cff)]"
              />
              <span>{t.hero.badge}</span>
            </p>
          </div>

          <h1
            id="hero-title"
            className="hero-rise text-display text-fg mt-4 font-semibold break-words sm:mt-5 md:max-lg:text-[2.9rem]"
          >
            <span className="block">{t.hero.headlineLead}</span>
            <TypewriterPhrase
              key={locale}
              phrases={t.hero.headlinePhrases}
              className="hero-slogan-text"
            />
          </h1>

          <p
            className="hero-in text-lead text-fg-muted mt-5 max-w-[35rem] sm:mt-7"
            style={delay(240)}
          >
            {t.hero.description}
          </p>

          <div
            className="hero-in mt-7 grid grid-cols-1 items-center gap-3 min-[420px]:flex min-[420px]:flex-wrap sm:mt-9 sm:gap-4"
            style={delay(340)}
          >
            <Button
              to="/projects"
              size="lg"
              withArrow
              className="w-full min-[420px]:w-auto"
            >
              {t.hero.ctaPrimary}
            </Button>
            <Button
              to="/#contact"
              variant="secondary"
              size="lg"
              withArrow
              className={
                tier === 'high'
                  ? 'glass-panel hover:shadow-card w-full min-[420px]:w-auto'
                  : 'bg-surface/92 border-line hover:shadow-card w-full min-[420px]:w-auto'
              }
            >
              {t.hero.ctaTalk}
            </Button>
          </div>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <HeroVisualSlot items={items} tier={tier} />
        </div>

        <div
          className="hero-in min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start"
          style={delay(440)}
        >
          <HeroStats tier={tier} />
        </div>
      </Container>
    </section>
  );
}
