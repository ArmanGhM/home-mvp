import { m } from 'framer-motion';
import { Fragment, type CSSProperties } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from '@/shared/components/icons';
import { GlassPrism } from '@/shared/components/brand/GlassPrism';
import { MemberPhoto } from '@/shared/components/media/MemberPhoto';
import { IconButton } from '@/shared/components/ui/IconButton';
import { fmt, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import { useSwipe } from '@/shared/hooks/useSwipe';
import { cn } from '@/shared/utils/cn';
import type { HeroItem } from '../data/heroItems';
import { useHeroSlider } from '../hooks/useHeroSlider';

const BASE_SCALE = [0.94, 1, 0.97, 0.91];
const LIFT = ['1%', '-1%', '0%', '2%'];

function Trails() {
  return (
    <svg
      viewBox="0 0 600 520"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full opacity-65"
    >
      <defs>
        <linearGradient
          id="hv-trail"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="600"
          y2="0"
        >
          <stop offset="0" stopColor="#ffb000" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffb000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M-20 400C150 320 360 270 640 120"
        stroke="url(#hv-trail)"
        strokeWidth="1"
      />
      <path
        d="M-20 460C190 400 430 350 640 240"
        stroke="url(#hv-trail)"
        strokeWidth="0.8"
      />
      <path d="M40 80C220 150 420 120 640 40" stroke="url(#hv-trail)" strokeWidth="0.8" />
      <circle cx="486" cy="188" r="2.5" fill="#ffb000" />
      <circle cx="132" cy="352" r="2" fill="#ff7200" />
    </svg>
  );
}

export function HeroVisual({ items }: { items: HeroItem[] }) {
  const { t, dir, locale } = useI18n();
  const rtl = dir === 'rtl';
  const num = (n: number) => formatNumber(n, locale);
  const slider = useHeroSlider({ count: items.length, interval: 6500, rtl });
  const swipe = useSwipe({
    onSwipeLeft: rtl ? slider.prev : slider.next,
    onSwipeRight: rtl ? slider.next : slider.prev,
  });
  const { index, count, interval, isPlaying, running, canAutoplay, handlers } = slider;
  const current = items[index];
  if (!current) return null;
  const { member, slide } = current;
  const s = t.hero.slider;

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-label={s.label}
      style={
        {
          '--slide-glow': `color-mix(in srgb, ${slide.accent} 58%, transparent)`,
        } as CSSProperties
      }
      className="relative w-full max-w-full min-w-0 [transition:--slide-glow_900ms_ease]"
      onPointerEnter={handlers.onPointerEnter}
      onPointerLeave={handlers.onPointerLeave}
      onFocus={handlers.onFocus}
      onBlur={handlers.onBlur}
      onKeyDown={handlers.onKeyDown}
    >
      {/* Bounded showcase stage: sculpted architectural card on mobile, expansive prism aperture on tablet/desktop */}
      <div
        className="hero-scale-in max-md:border-line/75 max-md:bg-surface/45 max-md:shadow-card relative mx-auto aspect-[1/0.92] w-full max-w-[36rem] min-w-0 touch-pan-y overflow-hidden rounded-[1.75rem] max-md:border max-md:backdrop-blur-md sm:aspect-[1/0.86] md:rounded-[2rem] lg:max-w-none"
        style={{ '--d': '320ms' } as CSSProperties}
        {...swipe}
      >
        {/* Top subtle edge sheen on mobile architectural card */}
        <span
          aria-hidden="true"
          className="prism-seam pointer-events-none absolute inset-x-8 top-0 z-30 h-px opacity-75 md:hidden"
        />

        {/* Compact mobile studio metadata header bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3.5 top-3 z-30 flex items-center justify-between gap-2 md:hidden"
        >
          <span className="text-accent-text bg-surface/70 border-line/70 inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm">
            {t.hero.visualLabels.studio}
          </span>
          <span className="text-fg-muted bg-surface/70 border-line/70 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium tabular-nums backdrop-blur-sm">
            <span>{t.hero.visualLabels.craft}</span>
            <span aria-hidden="true">·</span>
            <span className="text-fg font-semibold">
              {num(index + 1)} / {num(count)}
            </span>
          </span>
        </div>

        <div className="px-layer pointer-events-none absolute -inset-[18%] rounded-full bg-[radial-gradient(closest-side,var(--slide-glow),transparent_72%)] [--k:9px]" />

        <svg
          viewBox="0 0 520 520"
          fill="none"
          aria-hidden="true"
          className="prism-orbit-slow pointer-events-none absolute inset-x-[6%] top-[-4%] hidden size-[88%] opacity-40 md:block"
        >
          <circle
            cx="260"
            cy="260"
            r="246"
            stroke="url(#hv-trail)"
            strokeWidth="0.9"
            strokeDasharray="6 14 28 14"
          />
          <circle
            cx="260"
            cy="260"
            r="218"
            className="stroke-indigo-400/20"
            strokeDasharray="2 12"
          />
        </svg>

        <div className="px-layer pointer-events-none absolute inset-x-[4%] top-[6%] bottom-0 [--k:5px] md:top-[2%]">
          <GlassPrism draw className="size-full" />
        </div>
        <Trails />

        <span
          aria-hidden="true"
          className="animate-float border-accent/60 absolute start-[6%] top-[12%] size-3.5 rotate-45 border will-change-transform max-md:hidden"
        />
        <span
          aria-hidden="true"
          className="animate-float border-prism-300/40 absolute start-[3%] bottom-[28%] size-6 rounded-full border will-change-transform [animation-delay:-6s] max-md:hidden"
        />

        {/* Tablet & Desktop floating glass studio badges kept strictly inset inside stage container */}
        <div
          aria-hidden="true"
          className="px-layer glass-panel pointer-events-none absolute start-2.5 top-3 z-30 hidden overflow-hidden rounded-2xl border px-3.5 py-2 [--k:-3px] md:block xl:start-4 xl:top-5 xl:px-4 xl:py-2.5"
        >
          <span className="pointer-events-none absolute inset-x-3 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_128_0/0.65),transparent)]" />
          <p className="text-accent-text text-[11px] font-medium">
            {t.hero.visualLabels.studio}
          </p>
          <p className="text-fg mt-0.5 text-xs font-semibold">
            {t.hero.visualLabels.vision}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="px-layer glass-panel pointer-events-none absolute end-2.5 top-[14%] z-30 hidden overflow-hidden rounded-2xl border px-3.5 py-2 text-end [--k:4px] md:block xl:end-4 xl:px-4 xl:py-2.5"
        >
          <span className="pointer-events-none absolute inset-x-3 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_176_0/0.65),transparent)]" />
          <p className="text-fg-subtle text-[11px] font-medium tabular-nums">
            {num(index + 1)} / {num(count)}
          </p>
          <p className="text-fg mt-0.5 text-xs font-semibold">
            {t.hero.visualLabels.craft}
          </p>
        </div>

        <ul className="px-layer absolute inset-0 [--k:3px]">
          {items.map((item, i) => {
            const active = i === index;
            const style = {
              '--x': `${(i - (count - 1) / 2) * 16}%`,
              '--s': BASE_SCALE[i] ?? 1,
              '--ty': LIFT[i] ?? '0%',
              zIndex: 20 - Math.abs(i - index),
            } as CSSProperties;
            return (
              <li key={item.slide.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  data-active={active}
                  onClick={() => slider.goTo(i)}
                  aria-label={fmt(s.show, {
                    name: item.member.name,
                    role: item.member.role,
                  })}
                  aria-current={active ? 'true' : undefined}
                  style={style}
                  className={cn(
                    'cast-member cast-fade absolute bottom-0 aspect-[4/5] w-[45%] sm:w-[46%]',
                    active ? 'cursor-default' : 'cursor-pointer',
                  )}
                >
                  <MemberPhoto
                    member={item.member}
                    accent={item.slide.accent}
                    blend
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 1024px) 24vw, 46vw"
                    className="size-full object-contain object-bottom"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Caption & semantic focus strip */}
      <div className="mx-auto mt-4 min-h-[10rem] max-w-md min-w-0 text-center min-[360px]:min-h-[8.75rem] sm:mt-5 sm:min-h-[8rem]">
        <m.div
          key={slide.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-heading text-fg font-semibold">{member.name}</p>
          <p className="text-accent-text mt-0.5 text-sm font-medium">{member.role}</p>
          <p className="text-fg-muted mt-2 text-sm leading-relaxed sm:mt-2.5">
            {slide.caption}
          </p>
          <ul
            className="text-fg-subtle mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium sm:mt-3 sm:gap-x-2.5"
            aria-label={t.a11y.focusAreas}
          >
            {slide.focus.map((tag, tagIdx) => (
              <Fragment key={tag}>
                {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                <li>{tag}</li>
              </Fragment>
            ))}
          </ul>
        </m.div>
      </div>

      <p className="sr-only" aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        {fmt(s.announce, {
          current: num(index + 1),
          total: num(count),
          name: member.name,
          role: member.role,
        })}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 sm:gap-x-3">
        <IconButton label={s.previous} variant="outline" onClick={slider.prev}>
          <ChevronLeftIcon className="rtl:-scale-x-100" />
        </IconButton>

        <fieldset className="flex min-w-0 items-center max-sm:order-first max-sm:w-full max-sm:justify-center">
          <legend className="sr-only">{s.choose}</legend>
          {items.map((item, i) => {
            const isActive = i === index;
            return (
              <button
                key={item.slide.id}
                type="button"
                onClick={() => slider.goTo(i)}
                aria-label={fmt(s.slideLabel, {
                  current: num(i + 1),
                  total: num(count),
                  name: item.member.name,
                })}
                aria-current={isActive ? 'true' : undefined}
                className="group/dot flex h-11 min-w-10 items-center justify-center px-1 sm:min-w-0"
              >
                <span
                  className={cn(
                    'bg-fg/15 relative block h-1 overflow-hidden rounded-full transition-[width,background-color] duration-300',
                    isActive ? 'w-10 sm:w-14' : 'group-hover/dot:bg-fg/30 w-4 sm:w-6',
                  )}
                >
                  {isActive ? (
                    canAutoplay && isPlaying ? (
                      <span
                        key={index}
                        className="slider-progress absolute inset-0 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)]"
                        style={{
                          animationDuration: `${interval}ms`,
                          animationPlayState: running ? 'running' : 'paused',
                        }}
                      />
                    ) : (
                      <span className="bg-accent absolute inset-0 rounded-full" />
                    )
                  ) : null}
                </span>
              </button>
            );
          })}
        </fieldset>

        <IconButton label={s.next} variant="outline" onClick={slider.next}>
          <ChevronRightIcon className="rtl:-scale-x-100" />
        </IconButton>

        {canAutoplay ? (
          <IconButton
            label={isPlaying ? s.pause : s.play}
            variant="ghost"
            aria-pressed={!isPlaying}
            onClick={slider.toggle}
          >
            {isPlaying ? (
              <PauseIcon size={16} fill="currentColor" />
            ) : (
              <PlayIcon
                size={16}
                fill="currentColor"
                className="ms-0.5 rtl:-scale-x-100"
              />
            )}
          </IconButton>
        ) : null}
      </div>
    </section>
  );
}
