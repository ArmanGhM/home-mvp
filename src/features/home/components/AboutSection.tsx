import { CodeIcon, PenToolIcon, SparklesIcon } from '@/shared/components/icons';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';

const ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const;

export function AboutSection() {
  const { t, locale } = useI18n();
  return (
    <Section
      id="about"
      labelledBy="about-title"
      tone="alt"
      className="cv-auto isolate overflow-x-clip"
    >
      <SectionBackdrop variant="about" />

      <div className="relative grid min-w-0 gap-10 sm:gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Reveal kind="clipReveal" className="min-w-0 lg:sticky lg:top-28 lg:col-span-6">
          <p className="text-accent-text inline-flex items-center gap-3 text-xs font-medium sm:text-sm">
            <span
              aria-hidden="true"
              className="h-px w-7 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
            />
            <span>{t.nav.about}</span>
          </p>

          <h2
            id="about-title"
            className="text-headline text-fg mt-4 flex flex-col gap-1.5 font-semibold break-words sm:mt-5 sm:gap-2.5"
          >
            {t.about.lines.map((line, i) => (
              <span key={line} className={cn('block', i === 2 && 'text-gradient')}>
                {line}
              </span>
            ))}
          </h2>

          <p className="text-lead text-fg-muted mt-5 max-w-xl sm:mt-7">{t.about.intro}</p>

          <div className="border-line/80 text-fg-subtle mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-5 text-xs font-medium sm:mt-8 sm:text-sm">
            <span className="text-fg font-semibold">{t.hero.visualLabels.studio}</span>
            <span aria-hidden="true">·</span>
            <span>{t.site.location}</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent-text">{t.hero.visualLabels.craft}</span>
          </div>
        </Reveal>

        <ol className="min-w-0 lg:col-span-6">
          {t.about.principles.map((principle, i) => {
            const Icon = ICONS[i] ?? SparklesIcon;
            return (
              <li key={principle.title} className="min-w-0">
                <Reveal delay={i * 95} kind="prismRise" className="min-w-0">
                  <div className="group border-line hover:border-accent/55 hover:bg-fg/[0.02] relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3.5 overflow-hidden border-t py-6 transition-[border-color,background-color] duration-300 last:border-b sm:gap-x-6 sm:px-5 sm:py-9">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgb(255_90_0/0.78),rgb(255_176_0/0.45),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 rtl:bg-[linear-gradient(270deg,rgb(255_90_0/0.78),rgb(255_176_0/0.45),transparent)]"
                    />
                    <span className="outline-num pt-0.5 text-3xl leading-none font-semibold tabular-nums transition-transform duration-300 group-hover:scale-105 sm:text-5xl">
                      {formatNumber(i + 1, locale, 2)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 sm:gap-3.5">
                        <span
                          aria-hidden="true"
                          className="border-line-strong/75 bg-surface/80 text-accent-text group-hover:border-accent/60 group-hover:bg-accent/12 grid size-9 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[border-color,background-color,box-shadow,transform] duration-300 group-hover:scale-105 group-hover:rotate-3 sm:size-10"
                        >
                          <Icon size={18} />
                        </span>
                        <h3 className="text-heading text-fg group-hover:text-accent-text min-w-0 font-semibold break-words transition-colors duration-200">
                          {principle.title}
                        </h3>
                      </div>
                      <p className="text-fg-muted mt-3 text-sm leading-[1.85] sm:mt-3.5 sm:text-[0.96rem]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
