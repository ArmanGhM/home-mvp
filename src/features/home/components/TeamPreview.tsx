import { Fragment, useCallback, useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { LocaleLink } from '../../../shared/components/LocaleLink'
import { MemberCard } from '../../../shared/components/MemberCard'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember } from '../../../shared/data/team-contributions'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'
import sectionStyles from './TeamPreview.module.css'

const GALLERY_OFFSETS = ['lg:mt-0', 'lg:mt-2.5', 'lg:mt-0', 'lg:mt-2.5'] as const

function SoftPrismQuartetCrest() {
  return (
    <svg viewBox="0 0 54 48" width="46" height="42" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M 24 5.5 Q 27 1.5 30 5.5 L 48.5 36.5 Q 51 41 46 41 L 8 41 Q 3 41 5.5 36.5 Z" fill="rgb(233 99 32 / 0.1)" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.4" />
      <path d="M 25 13.5 Q 27 10.5 29 13.5 L 39.5 32.5 Q 41 35 38 35 L 16 35 Q 13 35 14.5 32.5 Z" stroke="#f59a48" strokeOpacity="0.68" strokeWidth="1.1" />
      <path d="M 27 5.5 C 27 18, 27 28, 27 40" stroke="#3b82f6" strokeOpacity="0.48" strokeWidth="1.05" />
      <path d="M 25.4 25 Q 27 22.5 28.6 25 L 30.8 29 Q 31.8 30.8 29.8 30.8 L 24.2 30.8 Q 22.2 30.8 23.2 29 Z" fill="var(--accent)" />
    </svg>
  )
}

function PackageTriBadge({ code, accent }: { code: string; accent: string }) {
  return (
    <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center">
      <svg viewBox="0 0 36 32" fill="none" strokeLinecap="round" strokeLinejoin="round" className="size-full">
        <path d="M 16 3.5 Q 18 1 20 3.5 L 32 25.2 Q 33.5 28 30.5 28 L 5.5 28 Q 2.5 28 4 25.2 Z" fill={`${accent}1f`} stroke={accent} strokeOpacity="0.72" strokeWidth="1.3" />
      </svg>
      <span className="relative z-10 pt-1 text-[10.5px] font-extrabold tracking-tight" style={{ color: accent }}>
        {code}
      </span>
    </span>
  )
}

export function TeamPreview() {
  const { t, locale } = useI18n()
  const english = locale === 'en'
  const copy = homeCopy[locale]
  const uid = useId().replace(/:/g, '')
  const team = members
  const [activeSlide, setActiveSlide] = useState(0)
  const trackRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const scrollRafRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current)
      }
    }
  }, [])

  const jumpToMember = useCallback((index: number) => {
    setActiveSlide(index)
    const node = itemRefs.current[index]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof window !== 'undefined' && window.innerWidth < 600) {
      node?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'start' })
    }
  }, [])

  const handleTrackScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null
      const track = trackRef.current
      if (!track || itemRefs.current.length === 0) return
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth * 0.45
      let closestIndex = 0
      let minDistance = Infinity
      itemRefs.current.forEach((node, idx) => {
        if (!node) return
        const rect = node.getBoundingClientRect()
        const distance = Math.abs(rect.left + rect.width * 0.45 - trackCenter)
        if (distance < minDistance) {
          minDistance = distance
          closestIndex = idx
        }
      })
      setActiveSlide((prev) => (prev === closestIndex ? prev : closestIndex))
    })
  }, [])

  const activeMember = team[activeSlide] ?? team[0]
  const activeLocalized = activeMember ? memberText(activeMember, english) : null
  const activeContrib = activeMember ? contributionForMember(activeMember.id) : undefined
  const activeAccent = slidesBase[activeSlide]?.accent ?? '#ff7628'
  const activeProjectCount = activeMember ? projectsForMember(activeMember.id).length : 0
  const activeArticleCount = activeMember ? articlesForMember(activeMember.id).length : 0
  const activeDeliverables = activeContrib?.verifiedDeliverables.slice(0, 2) ?? []

  return (
    <Section id="team" labelledBy="team-title" className="isolate overflow-x-clip">
      <SectionBackdrop variant="team" />
      <div aria-hidden="true" className={styles.teamAtmosphere} />

      <Reveal kind="clipReveal" className="min-w-0">
        <div className="border-line mb-6 grid min-w-0 gap-4 border-b pb-4 sm:mb-7 sm:pb-5 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-accent-text mb-2 inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:mb-2.5 sm:text-sm">
              <svg viewBox="0 0 14 14" width="12" height="12" fill="none" aria-hidden="true" className="shrink-0">
                <path d="M 6.3 2.3 Q 7 1.2 7.7 2.3 L 12 10 Q 12.6 11.2 11.2 11.2 L 2.8 11.2 Q 1.4 11.2 2 10 Z" fill="rgb(233 99 32 / 0.24)" stroke="var(--accent)" strokeWidth="1.3" />
              </svg>
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.team}</span>
            </p>
            <h2 id="team-title" className={cn(styles.sectionHeading, 'text-fg caps-en font-semibold break-words')}>
              {t.team.title}
            </h2>
          </div>

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:col-span-5 lg:flex-col lg:items-end lg:text-end">
            <p className="text-lead text-fg-muted max-w-md break-words lg:ms-auto">{t.team.description}</p>
            <div className="shrink-0">
              <Button to="/team" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
                {t.team.viewAll}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ====================================================================
       * UNIFIED RESPONSIVE STAGE:
       * 1) "همیار چهارپک · همگرایی چهار پکیج" (<aside> Four-Package Collective Hub)
       * 2) Connected 4-Member Exhibition (#team ul)
       * ==================================================================== */}
      <div className={cn(styles.teamStageGlow, sectionStyles.sectionLayout, 'lg:pb-3')}>
        {/* Unified Four-Package Collective Studio Hub (<aside> visible & tailored on ALL breakpoints) */}
        <aside aria-label={copy.team.tabletConnectLabel} className={sectionStyles.collectiveHub}>
          {/* Left / Top Pane: Collective Identity + Live Active Package Spotlight */}
          <div className={sectionStyles.hubIntroPane}>
            <div>
              <div className={sectionStyles.hubHeaderRow}>
                <div className="min-w-0">
                  <p className={sectionStyles.hubEyebrow}>{copy.team.tabletEyebrow}</p>
                  <h3 className={sectionStyles.hubHeading}>{copy.team.tabletTitle}</h3>
                </div>
                <SoftPrismQuartetCrest />
              </div>
              <p className={sectionStyles.hubSummary}>{copy.team.tabletSummary}</p>
            </div>

            {/* Live Package Spotlight Panel — dynamically synced with activeSlide */}
            {activeMember && activeLocalized && activeContrib ? (
              <div className={sectionStyles.spotlightPanel} style={{ '--pkg-accent': activeAccent } as CSSProperties}>
                <div className={sectionStyles.spotlightTop}>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PackageTriBadge code={activeContrib.packageCode} accent={activeAccent} />
                    <div className="min-w-0">
                      <p className="text-fg truncate text-xs font-bold sm:text-[0.82rem]">{activeLocalized.name}</p>
                      <p className="text-accent-text truncate text-[11px] font-semibold">{activeContrib.packageTitle[locale]}</p>
                    </div>
                  </div>
                  <div className={sectionStyles.spotlightCounts}>
                    <span>
                      {formatNumber(activeProjectCount, locale)} {copy.team.statsProjects}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {formatNumber(activeArticleCount, locale)} {copy.team.statsArticles}
                    </span>
                  </div>
                </div>

                <p className="text-fg-muted text-xs leading-relaxed">{activeContrib.studioSummary[locale]}</p>

                {activeDeliverables.length > 0 ? (
                  <div role="list" aria-label={copy.team.activeDeliverablesHeading} className="hidden space-y-1 sm:block">
                    {activeDeliverables.map((item) => (
                      <div key={item.en} role="listitem" className="text-fg-muted flex items-start gap-2 text-[11.5px] leading-snug">
                        <svg viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true" className="mt-1 shrink-0">
                          <path
                            d="M 5.4 2.2 Q 6 1.2 6.6 2.2 L 10.2 8.6 Q 10.8 9.6 9.6 9.6 L 2.4 9.6 Q 1.2 9.6 1.8 8.6 Z"
                            fill={activeAccent}
                            fillOpacity="0.28"
                            stroke={activeAccent}
                            strokeWidth="1.15"
                          />
                        </svg>
                        <span className="min-w-0 break-words">{item[locale]}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="border-line/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2">
                  <LocaleLink to={`/team/${encodeURIComponent(activeMember.slug)}`} className="text-accent-text hover:text-fg inline-flex items-center gap-1.5 text-xs font-bold transition-colors">
                    <span>{copy.team.openDossierLabel}</span>
                    <ArrowRightIcon size={13} aria-hidden="true" className="rtl:-scale-x-100" />
                  </LocaleLink>
                  {activeContrib.leadershipNote ? <span className="text-fg-subtle text-[11px] font-semibold">{activeContrib.leadershipNote[locale]}</span> : null}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right / Bottom Pane: Interactive Four-Package Selector Matrix (<ol> with 4 items) */}
          <div className={sectionStyles.rosterPane}>
            <div className={sectionStyles.rosterHeader}>
              <span className={sectionStyles.rosterLabel}>{copy.team.tabletConnectLabel}</span>
              <div className={sectionStyles.rosterMeta}>
                {copy.team.tabletMeta.map((item, idx) => (
                  <Fragment key={item}>
                    {idx > 0 ? <span aria-hidden="true">·</span> : null}
                    <span>{item}</span>
                  </Fragment>
                ))}
              </div>
            </div>

            <ol className={sectionStyles.rosterGrid}>
              {team.map((member, i) => {
                const localized = memberText(member, english)
                const contrib = contributionForMember(member.id)
                const accent = slidesBase[i]?.accent ?? '#ff7628'
                const pkgCode = contrib?.packageCode ?? String.fromCharCode(65 + i)
                const pkgLabel = copy.team.packageLabels[i] ?? ''
                const isActive = activeSlide === i
                const firstName = localized.name.split(' ')[0] ?? localized.name

                return (
                  <li
                    key={member.id}
                    data-active={isActive ? 'true' : 'false'}
                    style={{ '--pkg-accent': accent } as CSSProperties}
                    className={sectionStyles.rosterItem}
                    onMouseEnter={() => setActiveSlide(i)}
                  >
                    <button type="button" aria-pressed={isActive} onClick={() => jumpToMember(i)} className={sectionStyles.rosterSelectBtn}>
                      <span className="flex min-w-0 items-center gap-2">
                        <PackageTriBadge code={pkgCode} accent={accent} />
                        <span className="min-w-0">
                          <span className="text-accent-text hidden text-[10.5px] font-bold tracking-wide uppercase sm:block">{pkgLabel}</span>
                          <span className="text-fg block truncate text-[11px] font-bold sm:text-xs">
                            <span className="sm:hidden">{firstName}</span>
                            <span className="hidden sm:inline">{localized.name}</span>
                          </span>
                        </span>
                      </span>
                    </button>

                    <div className="border-line/65 hidden items-center justify-between gap-2 border-t pt-1.5 sm:flex md:border-t-0 md:pt-0 lg:border-t lg:pt-1.5">
                      <span className="text-fg-muted min-w-0 truncate text-[11px] md:hidden lg:block">{localized.projectRole || localized.role}</span>
                      <LocaleLink
                        to={`/team/${encodeURIComponent(member.slug)}`}
                        onFocus={() => setActiveSlide(i)}
                        aria-label={english ? `View ${localized.name}'s profile` : `پروفایل ${localized.name}`}
                        className={cn(sectionStyles.rosterProfileLink, 'shrink-0')}
                      >
                        <span className="md:hidden lg:inline">{copy.hero.viewProfile}</span>
                        <ArrowRightIcon size={12} aria-hidden="true" className="rtl:-scale-x-100" />
                      </LocaleLink>
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="hidden lg:block">
              <Button to="/team" variant="secondary" size="sm" withArrow className={cn(styles.gradientOutlineBtn, 'w-full justify-between')}>
                {copy.team.viewTeamCta}
              </Button>
            </div>
          </div>
        </aside>

        {/* Connected Optical Convergence Filaments + Quartet Member Exhibition (#team ul) */}
        <div className={sectionStyles.stageColumn}>
          {/* Tablet 2x2 Softened Diamond/Triangle Optical Mesh behind member grid */}
          <svg viewBox="0 0 600 540" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn(sectionStyles.stageConvergenceSvg, 'lg:hidden!')}>
            <defs>
              <linearGradient id={`${uid}-tab-mesh`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7628" stopOpacity="0.48" />
                <stop offset="0.5" stopColor="#f59a48" stopOpacity="0.42" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            <path d="M 282 70 Q 300 44 318 70 L 492 252 Q 512 270 492 288 L 318 470 Q 300 496 282 470 L 108 288 Q 88 270 108 252 Z" stroke={`url(#${uid}-tab-mesh)`} strokeWidth="1.25" />
            <path d="M 80 270 Q 300 245 520 270" stroke={`url(#${uid}-tab-mesh)`} strokeOpacity="0.45" strokeWidth="1" />
          </svg>

          {/* Desktop Curved Refraction Beams Flowing Down From Hub to All 4 Cards */}
          <svg viewBox="0 0 1120 60" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn(sectionStyles.stageConvergenceSvg, 'hidden! lg:block!')}>
            <defs>
              <linearGradient id={`${uid}-desk-beams`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ff7628" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#f59a48" stopOpacity="0.52" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path d="M 560 0 C 420 24, 210 22, 130 56" stroke={`url(#${uid}-desk-beams)`} strokeWidth="1.2" />
            <path d="M 560 0 C 500 24, 430 28, 415 56" stroke={`url(#${uid}-desk-beams)`} strokeWidth="1.2" />
            <path d="M 560 0 C 620 24, 690 28, 705 56" stroke={`url(#${uid}-desk-beams)`} strokeWidth="1.2" />
            <path d="M 560 0 C 700 24, 910 22, 990 56" stroke={`url(#${uid}-desk-beams)`} strokeWidth="1.2" />
          </svg>

          <ul ref={trackRef} onScroll={handleTrackScroll} className={cn(sectionStyles.memberList, 'no-scrollbar')}>
            {team.map((member, i) => {
              const accent = slidesBase[i]?.accent ?? '#ff7628'
              const pkgLabel = copy.team.packageLabels[i] ?? ''

              return (
                <li
                  key={member.id}
                  ref={(el) => {
                    itemRefs.current[i] = el
                  }}
                  data-highlighted={activeSlide === i ? 'true' : 'false'}
                  className={cn(sectionStyles.memberItem, GALLERY_OFFSETS[i] ?? '')}
                  onMouseEnter={() => setActiveSlide(i)}
                >
                  <Reveal kind="prismRise" delay={i * 55} className="flex h-full min-w-0 flex-col">
                    {/* Softened Specimen Header Bar with Rounded Triangle Marker */}
                    <div className="border-line/85 mb-2 flex items-center justify-between gap-2 border-b pb-1.5">
                      <div className="flex items-center gap-2">
                        <svg viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden="true" className="shrink-0">
                          <path d="M 5.4 2.1 Q 6 1.1 6.6 2.1 L 10.2 8.7 Q 10.8 9.8 9.5 9.8 L 2.5 9.8 Q 1.2 9.8 1.8 8.7 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.2" />
                        </svg>
                        <span className={styles.indexNumeral}>{formatNumber(i + 1, locale, 2)}</span>
                      </div>
                      {pkgLabel ? <span className="text-fg-subtle text-[11px] font-semibold tracking-wider uppercase">{pkgLabel}</span> : null}
                    </div>

                    {/* Canonical MemberCard preserved verbatim inside .canonical-member-card */}
                    <div className="canonical-member-card h-full flex-1" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
                      <MemberCard member={member} />
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <p className={sectionStyles.mobileSwipeHint}>{t.carousel.hint}</p>
    </Section>
  )
}
