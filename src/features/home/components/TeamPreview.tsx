import { MemberCard } from '@/shared/components/cards/MemberCard'
import { Button } from '@/shared/components/ui/Button'
import { Reveal } from '@/shared/components/ui/Reveal'
import { Deferred } from '@/shared/components/ui/Deferred'
import { Section } from '@/shared/components/ui/Section'
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { useTeam } from '@/shared/hooks/useContent'
import { useI18n } from '@/shared/hooks/useI18n'

export function TeamPreview() {
  const { t } = useI18n()
  const team = useTeam()
  return (
    <Section id="team" labelledBy="team-title" className="cv-auto isolate overflow-hidden">
      <SectionBackdrop variant="team" />
      <Reveal>
        <SectionHeader
          id="team-title"
          caps
          eyebrow={t.nav.team}
          title={t.team.title}
          description={t.team.description}
          action={
            <Button to="/team" variant="secondary" size="sm" withArrow>
              {t.team.viewAll}
            </Button>
          }
        />
      </Reveal>
      {/* Even columns sit lower on desktop: a quiet stagger instead of a flat row of boxes */}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <li key={member.id} className="lg:[&:nth-child(even)]:mt-12">
            <Deferred className="min-h-[24rem] sm:min-h-[26rem]">
              <Reveal delay={i * 70} kind="scaleIn" className="h-full">
                <MemberCard member={member} />
              </Reveal>
            </Deferred>
          </li>
        ))}
      </ul>
    </Section>
  )
}
