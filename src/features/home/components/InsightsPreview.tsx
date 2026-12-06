import { ArticleCard } from '@/shared/components/cards/ArticleCard'
import { Carousel } from '@/shared/components/carousel/Carousel'
import { Button } from '@/shared/components/ui/Button'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useArticles } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'

/**
 * Editorial Blog / Insights Showcase:
 * - Top: Broadsheet-proportioned Lead Monograph (01) with two-column editorial split
 * - Bottom: Responsive 3-column interactive carousel of dispatches (02–05) with alternating framing rhythm
 */
export function InsightsPreview() {
  const { t } = useI18n()
  const articles = useArticles()
  const [lead, ...dispatches] = articles

  return (
    <Section id="insights" labelledBy="insights-title" className="cv-auto isolate overflow-hidden">
      <SectionBackdrop variant="insights" />
      <Reveal kind="clipReveal">
        <SectionHeader
          id="insights-title"
          caps
          eyebrow={t.nav.insights}
          title={t.insights.title}
          description={t.insights.description}
          action={
            <Button to="/blog" variant="secondary" size="sm" withArrow>
              {t.insights.viewAll}
            </Button>
          }
        />
      </Reveal>

      <div className="grid gap-8 lg:gap-10">
        {lead ? (
          <Reveal delay={60} kind="prismRise">
            <div className="prism-frame rounded-[calc(var(--radius-card)+1px)] p-px">
              <ArticleCard article={lead} index={0} featured className="border-0 shadow-none" />
            </div>
          </Reveal>
        ) : null}

        {dispatches.length > 0 ? (
          <Reveal delay={110} kind="fadeUp">
            <Carousel
              items={dispatches}
              columns={3}
              label={t.insights.title}
              getKey={(article) => article.id}
              renderItem={(article, i) => (
                <ArticleCard article={article} index={i + 1} framed={i % 2 === 1} />
              )}
            />
          </Reveal>
        ) : null}
      </div>
    </Section>
  )
}
