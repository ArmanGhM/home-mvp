import { ArticleRow } from '@/shared/components/cards/ArticleRow'
import { Button } from '@/shared/components/ui/Button'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Deferred } from '@/shared/components/ui/Deferred'
import { Section } from '@/shared/components/ui/Section'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useArticles } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'

export function InsightsPreview() {
  const { t } = useI18n()
  const articles = useArticles()
  return (
    <Section id="insights" labelledBy="insights-title" size="content">
      <Reveal>
        <SectionHeader
          id="insights-title"
          caps
          title={t.insights.title}
          description={t.insights.description}
          action={
            <Button to="/blog" variant="ghost" size="sm" withArrow>
              {t.insights.viewAll}
            </Button>
          }
        />
      </Reveal>
      <ul className="border-t border-line">
        {articles.slice(0, 3).map((article, i) => (
          <li key={article.id}>
            <Deferred className="min-h-[30rem] sm:min-h-[11rem]">
              <Reveal delay={i * 70}>
                <ArticleRow article={article} />
              </Reveal>
            </Deferred>
          </li>
        ))}
      </ul>
    </Section>
  )
}
