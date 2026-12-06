import { fmt } from '@/i18n'
import { Button } from '@/shared/components/ui/Button'
import { Section } from '@/shared/components/ui/Section'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useI18n } from '@/shared/hooks/useI18n'
import type { NavId } from '@/shared/types'

/**
 * Temporary route targets so navigation works end to end. Each owner replaces
 * the matching route in `router/index.tsx` with their feature page.
 */
export function PlaceholderPage({ section }: { section: NavId }) {
  const { t } = useI18n()
  const name = t.nav[section]
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader as="h1" title={name} description={fmt(t.pages.placeholder, { section: name })} />
      <Button to="/" variant="secondary" withArrow>
        {t.pages.backHome}
      </Button>
    </Section>
  )
}

export function NotFoundPage() {
  const { t } = useI18n()
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader as="h1" title={t.pages.notFoundTitle} description={t.pages.notFoundDescription} />
      <Button to="/" withArrow>
        {t.pages.backHome}
      </Button>
    </Section>
  )
}
