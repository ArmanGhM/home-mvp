import { CodeIcon, PenToolIcon, SparklesIcon } from '@/shared/components/icons'
import { GlassPrism } from '@/shared/components/brand/GlassPrism'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { formatNumber } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import { cn } from '@/shared/utils/cn'

const ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const

/** Editorial About: one big statement on the left, three numbered principles as ruled rows (no card boxes). */
export function AboutSection() {
  const { t, locale } = useI18n()
  return (
    <Section id="about" labelledBy="about-title" tone="alt" className="overflow-hidden">
      <GlassPrism aria-hidden className="pointer-events-none absolute -bottom-24 -start-40 w-[34rem] opacity-25 max-lg:hidden" />

      <div className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <h2 id="about-title" className="text-headline font-semibold text-fg">
            {t.about.lines.map((line, i) => (
              <span key={line} className={cn('block', i === 2 && 'text-gradient')}>
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-xl text-lead text-fg-muted">{t.about.intro}</p>
        </Reveal>

        <ol className="lg:col-span-5 lg:pt-4">
          {t.about.principles.map((principle, i) => {
            const Icon = ICONS[i] ?? SparklesIcon
            return (
              <li key={principle.title}>
                <Reveal delay={i * 90} kind="slideIn">
                  <div className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-line py-8 transition-colors hover:border-accent/60 last:border-b">
                    <span className="outline-num text-5xl font-semibold tabular-nums">
                      {formatNumber(i + 1, locale, 2)}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-3 text-heading font-semibold text-fg">
                        <Icon size={22} className="text-accent-text" />
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-fg-muted">{principle.description}</p>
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
