import { ArticleCard } from '@/shared/components/cards/ArticleCard'
import { Carousel } from '@/shared/components/carousel/Carousel'
import { Button } from '@/shared/components/ui/Button'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Section } from '@/shared/components/ui/Section'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useArticles } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'

export function InsightsPreview() {
  const { t } = useI18n()
  const articles = useArticles()

  return (
    <Section id="insights" labelledBy="insights-title" className="cv-auto isolate overflow-hidden">
      <SectionBackdrop variant="insights" />
      <Reveal>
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

      <Reveal delay={80}>
        <Carousel
          items={articles}
          getKey={(article) => article.id}
          label={t.insights.title}
          columns={3}
          renderItem={(article, index) => <ArticleCard article={article} index={index} />}
        />
      </Reveal>
    </Section>
  )
}
