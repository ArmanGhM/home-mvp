import { MemberCard } from '@/shared/components/cards/MemberCard';
import { Button } from '@/shared/components/ui/Button';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Deferred } from '@/shared/components/ui/Deferred';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { useTeam } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';

export function TeamPreview() {
  const { t } = useI18n();
  const team = useTeam();
  return (
    <Section
      id="team"
      labelledBy="team-title"
      className="cv-auto isolate overflow-x-clip"
    >
      <SectionBackdrop variant="team" />
      <Reveal kind="clipReveal" className="min-w-0">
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
      <ul className="no-scrollbar max-sm:-mx-[var(--spacing-gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3.5 max-sm:overflow-x-auto max-sm:px-[var(--spacing-gutter)] max-sm:pt-2 max-sm:pb-3 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {team.map((member, i) => (
          <li
            key={member.id}
            className="min-w-0 max-sm:w-[min(78vw,19rem)] max-sm:shrink-0 max-sm:snap-start lg:[&:nth-child(even)]:mt-10"
          >
            <Deferred className="min-h-[24rem] sm:min-h-[26rem]">
              <Reveal delay={i * 75} kind="prismRise" className="h-full min-w-0">
                <MemberCard member={member} index={i} />
              </Reveal>
            </Deferred>
          </li>
        ))}
      </ul>
    </Section>
  );
}
