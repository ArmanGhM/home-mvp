import { useId, type CSSProperties } from 'react'
import { memberText } from '../../../shared/data/member-text'
import { members } from '../../../shared/data/members'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { contributionForMember, teamOverviewFacts } from '../../../shared/data/team-contributions'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { ArrowRightIcon, BookOpenIcon, CodeIcon, LayersIcon, PenToolIcon, SparklesIcon, UsersIcon } from '../../../shared/prism-design/components/icons/index'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { siteConfig } from '../../../shared/prism-design/data/site'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'
import aboutStyles from './AboutSection.module.css'

const PRINCIPLE_ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const
const SCOPE_ICONS = [LayersIcon, UsersIcon, CodeIcon, BookOpenIcon] as const

/** Softened rounded-triangle path (smooth Bezier vertices, zero harsh corners) */
const ROUNDED_TRI_PATH = 'M 22 4.5 Q 24 1.8 26 4.5 L 40.5 29.8 Q 42 32.6 38.8 32.6 L 9.2 32.6 Q 6 32.6 7.5 29.8 Z'

function SoftTriCrest({ accent, className }: { accent?: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 38" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={ROUNDED_TRI_PATH} fill={accent ? `${accent}1a` : 'rgb(233 99 32 / 0.12)'} stroke={accent ?? 'var(--accent)'} strokeOpacity="0.62" strokeWidth="1.45" />
      <path d="M 24 9.5 Q 25 8 26 9.5 L 34.8 25.4 Q 35.6 27 33.8 27 L 14.2 27 Q 12.4 27 13.2 25.4 Z" stroke="#f59a48" strokeOpacity="0.4" strokeWidth="0.9" />
    </svg>
  )
}

function CentralPrismMedallion({ uid }: { uid: string }) {
  return (
    <div className={aboutStyles.centralTriCrown} aria-hidden="true">
      <svg viewBox="0 0 96 84" fill="none" strokeLinecap="round" strokeLinejoin="round" className="size-full">
        <defs>
          <linearGradient id={`${uid}-crown-grad`} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="#ff7628" stopOpacity="0.26" />
            <stop offset="0.55" stopColor="#f59a48" stopOpacity="0.16" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id={`${uid}-crown-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff7628" stopOpacity="0.82" />
            <stop offset="0.6" stopColor="#f59a48" stopOpacity="0.72" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {/* Outer softened equilateral prism triangle */}
        <path d="M 44 8.5 Q 48 2.5 52 8.5 L 86 67 Q 89.5 73.5 82 73.5 L 14 73.5 Q 6.5 73.5 10 67 Z" fill={`url(#${uid}-crown-grad)`} stroke={`url(#${uid}-crown-stroke)`} strokeWidth="1.4" />
        {/* Inverted subtle inner prism refraction ring */}
        <path d="M 27 26 Q 23.5 20.5 30 20.5 L 66 20.5 Q 72.5 20.5 69 26 L 51 56 Q 48 61 45 56 Z" stroke="#3b82f6" strokeOpacity="0.34" strokeWidth="1" />
      </svg>
      <div className="absolute inset-0 grid place-items-center pt-2.5">
        <PrismMark size={24} />
      </div>
    </div>
  )
}

export function AboutSection() {
  const { t, locale } = useI18n()
  const english = locale === 'en'
  const uid = useId().replace(/:/g, '')
  const copy = homeCopy[locale]
  const leftScopes = copy.about.pillars.slice(0, 2)
  const rightScopes = copy.about.pillars.slice(2, 4)

  const renderScopeCard = (pillar: (typeof copy.about.pillars)[number], idx: number) => {
    const Icon = SCOPE_ICONS[idx] ?? LayersIcon
    const accent = slidesBase[idx]?.accent ?? '#ff7628'
    const member = members.find((m) => m.id === pillar.memberId)
    const localized = member ? memberText(member, english) : null
    const contrib = member ? contributionForMember(member.id) : undefined
    const projectCount = member ? projectsForMember(member.id).length : 0
    const articleCount = member ? articlesForMember(member.id).length : 0
    const deliverables = contrib?.verifiedDeliverables.slice(0, 3) ?? []

    return (
      <div className={aboutStyles.dimensionPod} style={{ '--pod-accent': accent } as CSSProperties}>
        {/* Soft spectral arc along top crest */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] rounded-full opacity-55 transition-opacity duration-200"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, #f59a48, transparent)`,
          }}
        />

        <div className="min-w-0 space-y-3">
          {/* Pod Header: Rounded Triangle Crest + Package Scope + Lead Marker */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className={aboutStyles.dimensionCrestSvg}>
                <SoftTriCrest accent={accent} className="size-full" />
                <span aria-hidden="true" className="relative z-10 pt-1 text-[11px] font-extrabold tracking-tight" style={{ color: accent }}>
                  {pillar.code}
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Icon size={13} aria-hidden="true" className="text-accent-text shrink-0 opacity-80" />
                  <h4 className="text-fg min-w-0 text-sm font-bold break-words sm:text-[0.96rem]">{pillar.label}</h4>
                </div>
                <p className="text-fg-muted mt-0.5 text-xs leading-relaxed break-words">{pillar.lead}</p>
              </div>
            </div>

            {contrib?.leadershipNote ? <span className={aboutStyles.dimensionLeadTag}>{copy.about.teamLeadBadge}</span> : null}
          </div>

          {/* Contributor Identity Row linking directly to Member Resume (semantic <a>, never <button>) */}
          {member && localized ? (
            <SmartLink
              href={`/team/${encodeURIComponent(member.slug)}`}
              aria-label={`${copy.about.openMemberPrefix} ${localized.name}`}
              className={cn('group/member', aboutStyles.dimensionMemberLink)}
            >
              {member.avatar ? (
                <span className="border-line-strong bg-surface size-8 shrink-0 overflow-hidden rounded-xl border">
                  <img src={member.avatar.thumbnail ?? member.avatar.src} alt="" width={32} height={32} loading="lazy" decoding="async" className="size-full object-contain object-bottom" />
                </span>
              ) : null}
              <span className="min-w-0 flex-1">
                <span className="text-fg group-hover/member:text-accent-text block truncate text-xs font-bold transition-colors">{localized.name}</span>
                <span className="text-fg-subtle block truncate text-[11px]">{localized.role}</span>
              </span>
              <ArrowRightIcon
                size={13}
                aria-hidden="true"
                className="text-fg-subtle group-hover/member:text-accent-text shrink-0 transition-transform group-hover/member:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/member:-translate-x-0.5"
              />
            </SmartLink>
          ) : null}

          {/* Verified Deliverables with softened rounded-triangle bullets */}
          {deliverables.length > 0 ? (
            <ul aria-label={copy.about.deliverablesHeading} className="space-y-1.5 pt-0.5">
              {deliverables.map((item) => (
                <li key={item.en} className="text-fg-muted flex items-start gap-2 text-[0.8rem] leading-relaxed">
                  <svg viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true" className="mt-1.5 shrink-0">
                    <path d="M 5.4 2.2 Q 6 1.2 6.6 2.2 L 10.2 8.6 Q 10.8 9.6 9.6 9.6 L 2.4 9.6 Q 1.2 9.6 1.8 8.6 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.15" />
                  </svg>
                  <span className="min-w-0 break-words">{item[locale]}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Softened Baseline Footer: Factual Output Counts + Package Route Link */}
        <div className="border-line/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11.5px]">
          <span className="text-fg-subtle font-medium tabular-nums">
            {formatNumber(projectCount, locale)} {copy.about.projectsUnit}
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            {formatNumber(articleCount, locale)} {copy.about.articlesUnit}
          </span>
          <SmartLink href={pillar.routeTo} className="text-accent-text hover:text-fg inline-flex items-center gap-1 font-semibold whitespace-nowrap transition-colors">
            <span>{pillar.routeLabel}</span>
            <ArrowRightIcon size={12} aria-hidden="true" className="rtl:-scale-x-100" />
          </SmartLink>
        </div>
      </div>
    )
  }

  return (
    <Section id="about" labelledBy="about-title" tone="alt" className="isolate overflow-x-clip">
      <SectionBackdrop variant="about" />
      <div aria-hidden="true" className={styles.aboutAtmosphere} />

      {/* ====================================================================
       * CHAPTER 1: TEAM PHILOSOPHY — FOUR MINDS, ONE VISION
       * Softened Triangular Monumental Four + Organic 3-Facet Triad
       * ==================================================================== */}
      <Reveal kind="clipReveal" className="min-w-0">
        <div className={cn(aboutStyles.chapterHeader, 'grid min-w-0 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8')}>
          <div className="min-w-0 lg:col-span-7">
            <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:text-sm">
              <svg viewBox="0 0 14 14" width="12" height="12" fill="none" aria-hidden="true" className="shrink-0">
                <path d="M 6.3 2.3 Q 7 1.2 7.7 2.3 L 12 10 Q 12.6 11.2 11.2 11.2 L 2.8 11.2 Q 1.4 11.2 2 10 Z" fill="rgb(233 99 32 / 0.24)" stroke="var(--accent)" strokeWidth="1.3" />
              </svg>
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.about}</span>
            </p>

            <div className="mt-2.5 flex flex-wrap items-end gap-x-4 gap-y-2 sm:mt-3">
              <span className={aboutStyles.fourCrestWrap}>
                <svg viewBox="0 0 120 104" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={aboutStyles.fourCrestSvg}>
                  <path d="M 54 11 Q 60 3 66 11 L 109 86 Q 114 95 103 95 L 17 95 Q 6 95 11 86 Z" fill="rgb(233 99 32 / 0.08)" stroke="var(--accent)" strokeOpacity="0.34" strokeWidth="1.4" />
                </svg>
                <span aria-hidden="true" className={cn(styles.architecturalFour, 'relative z-10')}>
                  {formatNumber(4, locale, 2)}
                </span>
              </span>

              <h2 id="about-title" className={cn(styles.sectionHeading, 'text-fg min-w-0 flex-1 pb-1 font-semibold break-words')}>
                {t.about.lines.map((line, i) => (
                  <span key={line} className={cn('inline', i > 0 && 'ms-2', i === 2 && 'text-gradient')}>
                    {line}
                  </span>
                ))}
              </h2>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <p className="text-lead text-fg-muted">{t.about.intro}</p>
            <div className="border-line/75 mt-3 flex flex-wrap items-center justify-between gap-3 border-t pt-2.5 text-xs font-medium sm:text-sm">
              <span className="text-fg-subtle">{t.hero.visualLabels.vision}</span>
              <SmartLink href="/team" className="text-accent-text hover:text-fg inline-flex items-center gap-1.5 font-semibold whitespace-nowrap transition-colors">
                <span>{t.team.viewAll}</span>
                <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
              </SmartLink>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Organic Softened-Geometric Triad (01 Design | 02 Engineering | 03 Experience) */}
      <ol className={cn('about-principles', aboutStyles.principleGrid)}>
        {t.about.principles.map((principle, i) => {
          const Icon = PRINCIPLE_ICONS[i] ?? SparklesIcon

          return (
            <li key={principle.title} className="min-w-0">
              <Reveal delay={i * 75} kind="prismRise" className="h-full min-w-0">
                <div className={cn('about-principle group', aboutStyles.principleFacet)}>
                  <span aria-hidden="true" className={cn('about-principle-seam', aboutStyles.principleApexArc)} />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'about-principle-number outline-num text-2xl leading-none font-bold tabular-nums transition-transform duration-300 sm:text-[2rem]',
                          'group-hover:scale-105 group-hover:[-webkit-text-stroke-color:var(--accent)]',
                        )}
                      >
                        {formatNumber(i + 1, locale, 2)}
                      </span>

                      <span aria-hidden="true" className={cn('about-principle-icon', aboutStyles.principleTriCrest)}>
                        <SoftTriCrest className="size-full" />
                        <span className="relative z-10 pt-1.5">
                          <Icon size={14} />
                        </span>
                      </span>
                    </div>

                    <h3 className="about-principle-title text-heading text-fg group-hover:text-accent-text mt-3 font-bold break-words transition-colors duration-200">{principle.title}</h3>
                  </div>

                  <p className="text-fg-muted text-[0.86rem] leading-[1.72] sm:text-[0.9rem]">{principle.description}</p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>

      {/* ====================================================================
       * CHAPTER 2: "ONE TEAM, FOUR DIMENSIONS" — CENTRAL OPTICAL CONVERGENCE
       * Rounded Triangular Core + Curved Refraction Paths to 4 Dimension Pods
       * ==================================================================== */}
      <div aria-labelledby="expertise-title" className={aboutStyles.nexusSection}>
        <Reveal kind="clipReveal" className="min-w-0">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-2xl min-w-0">
              <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:text-sm">
                <svg viewBox="0 0 14 14" width="12" height="12" fill="none" aria-hidden="true" className="shrink-0">
                  <path d="M 6.3 2.3 Q 7 1.2 7.7 2.3 L 12 10 Q 12.6 11.2 11.2 11.2 L 2.8 11.2 Q 1.4 11.2 2 10 Z" fill="rgb(233 99 32 / 0.24)" stroke="var(--accent)" strokeWidth="1.3" />
                </svg>
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary))]"
                />
                <span className={styles.gradientTextAccent}>{copy.about.pillarsEyebrow}</span>
              </p>
              <h3 id="expertise-title" className={cn(styles.sectionHeading, 'text-fg mt-2 font-semibold break-words')}>
                {copy.about.pillarsTitle}
              </h3>
            </div>
            <p className="text-fg-muted max-w-md text-sm leading-relaxed sm:text-[0.9rem]">{copy.about.pillarsSubtitle}</p>
          </div>
        </Reveal>

        {/* Mobile & Tablet (< lg): Unified Soft-Triangular Focal Hub Above Pods */}
        <div className={aboutStyles.mobileCentralHub}>
          <div className="grid gap-4 md:grid-cols-[1.05fr_1fr] md:items-center">
            <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
              <div className="shrink-0">
                <CentralPrismMedallion uid={`${uid}-mob`} />
              </div>
              <div className="min-w-0">
                <p dir="ltr" className="text-fg inline-flex items-center gap-1.5 text-xs font-bold tracking-wider">
                  PRISM<span className={styles.gradientTextAccent}>4</span>
                  <span aria-hidden="true" className="text-fg-subtle">
                    ·
                  </span>
                  <span dir={english ? 'ltr' : 'rtl'} className="text-accent-text font-semibold">
                    {copy.about.sharedCore.title}
                  </span>
                </p>
                <p className="text-fg mt-1 text-base font-bold leading-snug">{copy.about.pillarsFocalStatement}</p>
                <p className="text-fg-muted mt-1 text-xs leading-relaxed">{teamOverviewFacts.collaborationModel[locale]}</p>
              </div>
            </div>

            <ul className="grid gap-2 sm:grid-cols-3 md:grid-cols-1">
              {copy.about.sharedCore.layers.map((layer) => (
                <li key={layer.path} className={aboutStyles.coreLayerPill}>
                  <p dir="ltr" className="text-accent-text font-mono text-[11px] font-semibold">
                    {layer.path}
                  </p>
                  <p className="text-fg-muted mt-0.5 text-[11px] leading-snug">{layer.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-line/70 text-fg-subtle mt-3 border-t pt-2.5 text-center text-[11px] font-semibold">{copy.about.sharedCore.rule}</p>
        </div>

        {/* Desktop & Tablet 3-Zone Optical Convergence Diagram */}
        <div className={aboutStyles.convergenceStage}>
          {/* Curved Bezier Refraction Paths Connecting the 4 Dimensions into the Central Triangular Core (lg+) */}
          <svg viewBox="0 0 1120 520" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn(aboutStyles.convergenceBeamsSvg, 'hidden lg:block rtl:-scale-x-100')}>
            <defs>
              <linearGradient id={`${uid}-beam-warm`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7628" stopOpacity="0.65" />
                <stop offset="0.5" stopColor="#f59a48" stopOpacity="0.7" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* Outer Softened Concentric Convergence Triangle behind Central Core */}
            <path d="M 544 42 Q 560 16 576 42 L 734 328 Q 748 354 718 354 L 402 354 Q 372 354 386 328 Z" stroke={`url(#${uid}-beam-warm)`} strokeOpacity="0.28" strokeWidth="1.25" />
            <path d="M 420 144 Q 406 122 432 122 L 688 122 Q 714 122 700 144 L 572 372 Q 560 394 548 372 Z" stroke="#3b82f6" strokeOpacity="0.18" strokeWidth="1" />

            {/* Four Curved Cubic Refraction Filaments into Pods A, B, C, D */}
            <path d="M 430 225 C 392 175, 360 132, 315 128" stroke={`url(#${uid}-beam-warm)`} strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M 430 285 C 392 335, 360 382, 315 388" stroke={`url(#${uid}-beam-warm)`} strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M 690 225 C 728 175, 760 132, 805 128" stroke={`url(#${uid}-beam-warm)`} strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M 690 285 C 728 335, 760 382, 805 388" stroke={`url(#${uid}-beam-warm)`} strokeOpacity="0.55" strokeWidth="1.4" />
          </svg>

          {/* Left Pair: Dimension A & B */}
          <ol className={aboutStyles.dimensionColumn}>
            {leftScopes.map((pillar, i) => (
              <li key={pillar.code} className="min-w-0">
                <Reveal delay={i * 75} kind="prismRise" className="h-full min-w-0">
                  {renderScopeCard(pillar, i)}
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Center Focal Composition ("یک تیم در چهار بُعد" — Desktop lg+) */}
          <div className={aboutStyles.centralFocalCore}>
            <Reveal kind="scaleIn" delay={90} className="w-full">
              <div className={aboutStyles.centralPrismMedallion}>
                <CentralPrismMedallion uid={uid} />

                <div className="mt-3 text-center">
                  <p dir="ltr" className="text-fg inline-flex items-center gap-1.5 text-xs font-bold tracking-wider">
                    PRISM<span className={styles.gradientTextAccent}>4</span>
                    <span aria-hidden="true" className="text-fg-subtle">
                      ·
                    </span>
                    <span dir={english ? 'ltr' : 'rtl'} className="text-accent-text font-semibold">
                      {copy.about.sharedCore.title}
                    </span>
                  </p>
                  <p className="text-fg mt-1.5 text-[1.02rem] font-bold leading-snug">{copy.about.pillarsFocalStatement}</p>
                  <p className="text-fg-muted mt-1 text-xs leading-relaxed">{copy.about.pillarsFocalNote}</p>
                </div>

                <ul className={aboutStyles.coreLayerList}>
                  {copy.about.sharedCore.layers.map((layer) => (
                    <li key={layer.path} className={aboutStyles.coreLayerPill}>
                      <p dir="ltr" className="text-accent-text font-mono text-[11px] font-semibold">
                        {layer.path}
                      </p>
                      <p className="text-fg-muted mt-0.5 text-[11.5px] leading-snug">{layer.detail}</p>
                    </li>
                  ))}
                </ul>

                <p className="border-line/70 text-fg-subtle mt-3.5 border-t pt-2.5 text-center text-[11px] font-semibold">{copy.about.sharedCore.rule}</p>
              </div>
            </Reveal>
          </div>

          {/* Right Pair: Dimension C & D */}
          <ol start={3} className={aboutStyles.dimensionColumn}>
            {rightScopes.map((pillar, i) => (
              <li key={pillar.code} className="min-w-0">
                <Reveal delay={(i + 2) * 75} kind="prismRise" className="h-full min-w-0">
                  {renderScopeCard(pillar, i + 2)}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Optional Video Stage when siteConfig.storyVideoSrc is provided */}
      {siteConfig.storyVideoSrc ? (
        <div className={cn(styles.prismCardFrame, 'mt-8 w-full sm:mt-9')}>
          <div className="bg-surface-raised relative aspect-video w-full overflow-hidden rounded-[1.45rem]">
            <video src={siteConfig.storyVideoSrc} aria-label={t.a11y.storyVideo} playsInline preload="metadata" className="block size-full object-cover">
              {siteConfig.storyCaptionsSrc ? <track kind="captions" src={siteConfig.storyCaptionsSrc} default /> : null}
            </video>
          </div>
        </div>
      ) : null}
    </Section>
  )
}
