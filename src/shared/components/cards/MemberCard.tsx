import { Link } from 'react-router-dom'
import { ArrowRightIcon, GithubIcon, LinkedinIcon } from '@/shared/components/icons'
import { MemberPhoto } from '@/shared/components/media/MemberPhoto'
import { IconButton } from '@/shared/components/ui/IconButton'
import { fmt } from '@/i18n'
import { useI18n } from '@/shared/hooks/useI18n'
import type { Member } from '@/shared/types'
import { cn } from '@/shared/utils/cn'

interface MemberCardProps {
  member: Member
  /** Show the short bio (used on the full Team page). */
  showBio?: boolean
  className?: string
}

/** Team member preview. The whole card is one link (stretched); social links sit above it. */
export function MemberCard({ member, showBio = false, className }: MemberCardProps) {
  const { t } = useI18n()
  const { github, linkedin } = member.socials
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        'transition duration-300 hover:border-accent/40 hover:shadow-[0_0_44px_-14px_rgb(255_90_0/0.55)]',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <div className="relative aspect-[4/3.5] overflow-hidden border-b border-line bg-surface-raised sm:aspect-[4/4.3]">
        <MemberPhoto
          member={member}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Gradient reveal on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-accent/40 via-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="flex flex-1 flex-col px-5 pt-5 pb-5">
        <h3 className="text-heading font-semibold text-fg">
          <Link
            to={`/team/${member.id}`}
            aria-label={fmt(t.team.profile, { name: member.name })}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {member.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-accent-text">{member.role}</p>
        {showBio ? <p className="mt-3 line-clamp-3 text-sm text-fg-muted">{member.bio}</p> : null}

        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="relative z-10 flex gap-1.5">
            {github ? (
              <IconButton href={github} label={fmt(t.team.github, { name: member.name })} variant="outline" size="sm">
                <GithubIcon size={16} />
              </IconButton>
            ) : null}
            {linkedin ? (
              <IconButton href={linkedin} label={fmt(t.team.linkedin, { name: member.name })} variant="outline" size="sm">
                <LinkedinIcon size={16} />
              </IconButton>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-text transition duration-300 group-hover:bg-accent group-hover:text-accent-fg"
          >
            <ArrowRightIcon size={18} className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  )
}
