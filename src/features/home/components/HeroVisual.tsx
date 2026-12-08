import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { GlassPrism } from '../../../shared/prism-design/components/brand/GlassPrism'
import { ArrowUpRightIcon } from '../../../shared/prism-design/components/icons/index'
import { MemberPhoto } from '../../../shared/prism-design/components/media/MemberPhoto'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { cn } from '../../../shared/prism-design/utils/cn'
import type { HeroItem } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'

const BASE_SCALE = [0.93, 1.0, 1.0, 0.93]
const LIFT = ['3.5%', '0%', '0.5%', '3.5%']
const DEPTH_Z = [11, 14, 13, 10]

export function HeroVisual({ items, tier = 'high' }: { items: HeroItem[]; tier?: PerformanceTier }) {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale]

  if (items.length === 0) return null

  const isHigh = tier === 'high'
  const isLite = tier === 'lite'
  const count = items.length

  return (
    <div aria-label={t.hero.slider.label} className="relative w-full max-w-full min-w-0">
      {/* Restored original rounded-square .prism-frame Glass Prism showcase (no slider) */}
      <div className="prism-frame hero-scale-in mx-auto w-full max-w-[34rem] min-w-0 rounded-[1.8rem] p-px lg:max-w-none" style={{ '--d': '180ms' } as CSSProperties}>
        <div className={cn(styles.prismStageShell, 'relative aspect-[1/0.94] w-full min-w-0 overflow-hidden sm:aspect-[1/0.88] md:aspect-[1/0.92]', !isLite && 'backdrop-blur-md')}>
          <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-10 top-0 z-30 h-px opacity-85" />
          <div aria-hidden="true" className={styles.heroRefractionBeam} />

          {/* Warm optical prism ambient glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_46%,rgb(255_90_0/0.2),transparent_72%)]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75 dark:opacity-100"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 22%, rgb(255 114 0 / 0.14), transparent 48%), radial-gradient(circle at 82% 76%, rgb(107 124 255 / 0.12), transparent 52%)',
            }}
          />

          {/* Orbital refraction halo on high performance tier */}
          {isHigh ? (
            <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="prism-orbit-slow pointer-events-none absolute inset-0 m-auto w-[92%] opacity-60">
              <circle cx="200" cy="200" r="186" stroke="currentColor" className="text-line-strong" strokeDasharray="3 8" />
            </svg>
          ) : null}

          {/* Signature PRISM4 triangular glass prism */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[4%] top-[8%] bottom-0 md:top-[5%]">
            <GlassPrism draw={isHigh} className="size-full" />
          </div>

          <Trails animate={isHigh} />

          {/* Floating micro-geometry on high performance tier */}
          {isHigh ? (
            <>
              <div
                aria-hidden="true"
                className="border-line-strong/80 bg-surface/40 pointer-events-none absolute start-6 top-16 size-2.5 rotate-45 border backdrop-blur-sm sm:start-8 sm:top-20"
                style={{ animation: 'var(--animate-float)' }}
              />
              <div
                aria-hidden="true"
                className="border-accent/45 pointer-events-none absolute end-7 top-18 size-3.5 rounded-full border sm:end-9 sm:top-24"
                style={{ animation: 'var(--animate-float)', animationDelay: '3s' }}
              />
            </>
          ) : null}

          {/* Top studio label bar inside the square stage */}
          <div className="from-canvas/80 via-canvas/25 pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-linear-to-b to-transparent px-4 pt-3.5 pb-7 text-[10px] sm:px-6 sm:pt-5 sm:pb-9 sm:text-xs">
            <div className="min-w-0">
              <p className="text-accent-text truncate font-semibold tracking-wider uppercase">{t.hero.visualLabels.studio}</p>
              <p className="text-fg mt-0.5 text-xs font-semibold sm:text-sm">{t.hero.visualLabels.vision}</p>
            </div>
            <p className="text-fg-muted shrink-0 font-medium">{t.hero.visualLabels.craft}</p>
          </div>

          {/* Layered 4-member cast composition along the prism base */}
          <ul className="cast-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[78%] sm:h-[80%]">
            {items.map((item, i) => {
              const { member, slide } = item
              const offset = (i - (count - 1) / 2) * 18
              const focusLabel = slide.focus[0] ?? member.role
              return (
                <li
                  key={slide.id}
                  style={
                    {
                      '--x': `${offset}%`,
                      '--s': BASE_SCALE[i] ?? 0.96,
                      '--ty': LIFT[i] ?? '0%',
                      zIndex: DEPTH_Z[i] ?? 10 + i,
                    } as CSSProperties
                  }
                  className={cn(styles.prismCastMember, 'pointer-events-auto absolute bottom-0 h-full w-[50%] sm:w-[46%] md:w-[44%]')}
                >
                  <Link
                    to={`/team/${encodeURIComponent(member.slug)}`}
                    aria-label={`${member.name} — ${focusLabel}`}
                    className="block size-full rounded-t-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus-ring)"
                  >
                    <MemberPhoto
                      member={member}
                      accent={slide.accent}
                      blend
                      loading="eager"
                      fetchPriority={i === 0 ? 'high' : 'low'}
                      sizes="(min-width: 1024px) 16rem, (min-width: 768px) 13rem, 11rem"
                      className="size-full object-contain object-bottom"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Gentle bottom optical horizon blend */}
          <div aria-hidden="true" className="from-canvas/55 pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-linear-to-t to-transparent" />
        </div>
      </div>

      {/* Quiet single-line caption bar restoring original Hero proportions */}
      <div className="mx-auto mt-3 flex max-w-[34rem] items-center justify-between gap-2 px-1 text-xs font-medium lg:max-w-none">
        <span className="text-fg-muted truncate">{copy.hero.constellationLabel}</span>
        <Link to="/team" className="text-accent-text hover:text-fg inline-flex shrink-0 items-center gap-1 font-semibold transition-colors">
          <span>{t.team.viewAll}</span>
          <ArrowUpRightIcon size={13} aria-hidden="true" className="rtl:-scale-x-100" />
        </Link>
      </div>
    </div>
  )
}

function Trails({ animate }: { animate: boolean }) {
  const path = animate ? 'draw' : undefined
  return (
    <svg viewBox="0 0 600 540" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
      <defs>
        <linearGradient id="prism-hero-trail" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#ff5a00" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffb000" stopOpacity="0.48" />
          <stop offset="1" stopColor="#7a8bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M-20 400 Q175 340 296 270 T620 205" stroke="url(#prism-hero-trail)" strokeWidth="1" className={path} style={{ '--len': 720, '--d': '600ms' } as CSSProperties} />
      <path d="M-20 425 Q185 368 296 290 T620 245" stroke="url(#prism-hero-trail)" strokeWidth="0.9" className={path} style={{ '--len': 720, '--d': '850ms' } as CSSProperties} />
      <path d="M-20 450 Q195 395 296 310 T620 290" stroke="url(#prism-hero-trail)" strokeWidth="0.8" className={path} style={{ '--len': 720, '--d': '1100ms' } as CSSProperties} />
    </svg>
  )
}
