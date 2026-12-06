import { CodeIcon, PenToolIcon, SparklesIcon } from '@/shared/components/icons'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'

const ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const

/**
 * Editorial About: asymmetrical manifesto statement paired with three luminous
 * numbered principle rows separated by fine hairlines and subtle hover sheen.
 */
export function AboutSection() {
  const { t, locale } = useI18n()
  return (
    <Section id="about" labelledBy="about-title" tone="alt" className="cv-auto isolate overflow-hidden">
      <SectionBackdrop variant="about" />

      <div className="relative grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Reveal className="lg:col-span-6 lg:sticky lg:top-28">
          <p className="inline-flex items-center gap-3 text-sm font-medium text-accent-text">
            <span aria-hidden="true" className="h-px w-7 bg-[linear-gradient(90deg,#ff5a00,#ffb000)]" />
            <span>{t.nav.about}</span>
          </p>
          <h2 id="about-title" className="mt-4 text-headline font-semibold text-fg">
            {t.about.lines.map((line, i) => (
              <span key={line} className={cn('block', i === 2 && 'text-gradient')}>
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-7 max-w-xl text-lead text-fg-muted">{t.about.intro}</p>
        </Reveal>

        <ol className="lg:col-span-6">
          {t.about.principles.map((principle, i) => {
            const Icon = ICONS[i] ?? SparklesIcon
            return (
              <li key={principle.title}>
                <Reveal delay={i * 90} kind="slideIn">
                  <div className="group relative grid grid-cols-[auto_1fr] items-start gap-x-6 overflow-hidden border-t border-line py-8 transition-[border-color,background-color] duration-300 hover:border-accent/55 hover:bg-fg/[0.02] last:border-b sm:px-4">
                    {/* Subtle directional highlight edge on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgb(255_90_0/0.75),rgb(255_176_0/0.4),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 rtl:bg-[linear-gradient(270deg,rgb(255_90_0/0.75),rgb(255_176_0/0.4),transparent)]"
                    />
                    <span className="outline-num text-5xl font-semibold tabular-nums leading-none">
                      {formatNumber(i + 1, locale, 2)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="grid size-10 shrink-0 place-items-center rounded-xl border border-line-strong/75 bg-surface/80 text-accent-text shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[border-color,background-color,box-shadow] duration-300 group-hover:border-accent/60 group-hover:bg-accent/10"
                        >
                          <Icon size={19} />
                        </span>
                        <h3 className="text-heading font-semibold text-fg transition-colors duration-200 group-hover:text-accent-text">
                          {principle.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-[0.96rem] leading-relaxed text-fg-muted">{principle.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
