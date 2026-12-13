import { LocaleLink } from './LocaleLink'
import { memberText } from '../data/member-text'
import { useEnglish } from '../layouts/language'
import type { MemberCardProps } from './card-contracts'
import styles from './MemberCard.module.css'

function SocialIcon({ kind }: { kind: 'github' | 'linkedin' | 'email' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {kind === 'github' ? (
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c.1-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8 0-1.5-.5-2.7-1.4-3.7.1-.4.6-1.8-.1-3.6 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.5 1.4 4.3 1.8 4.3 1.8c-.7 1.8-.2 3.2-.1 3.6C3.3 6.4 2.8 7.6 2.8 9.1c0 5.3 3.2 6.5 6.2 6.8-.4.4-.9 1.1-.9 2.2V22" />
      ) : kind === 'email' ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      ) : (
        <>
          <rect x="3" y="9" width="4" height="12" rx="1" />
          <circle cx="5" cy="4" r="2" />
          <path d="M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7z" />
        </>
      )}
    </svg>
  )
}

export function MemberCard({ member }: MemberCardProps) {
  const english = useEnglish()
  const localized = memberText(member, english)
  const profilePath = `/team/${encodeURIComponent(member.slug)}`

  return (
    <article className={styles.card} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <LocaleLink className={styles.portrait} to={profilePath} aria-label={english ? `View ${localized.name}'s profile` : `مشاهده رزومه ${localized.name}`}>
        {member.avatar ? (
          <img className={styles.avatar} src={member.avatar.src} alt={english ? `Portrait of ${localized.name}` : member.avatar.alt} width={600} height={720} loading="lazy" decoding="async" />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {localized.name
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join(' ')}
          </span>
        )}
        <span className={styles.arrow} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <path d={english ? 'M7 17 17 7M7 7h10v10' : 'M17 17 7 7M7 17V7h10'} />
          </svg>
        </span>
        {localized.projectRole && (
          <span className={styles.specialty}>
            <span className={styles.diamond} aria-hidden="true" />
            <span>{localized.projectRole}</span>
          </span>
        )}
      </LocaleLink>
      <div className={styles.content}>
        <h2 className={styles.name}>
          <LocaleLink to={profilePath}>{localized.name}</LocaleLink>
        </h2>
        <p className={styles.role}>{localized.role}</p>
        <p className={styles.bio}>{localized.bio}</p>
        <footer className={styles.footer}>
          <div className={styles.socials}>
            {(['github', 'linkedin'] as const).map(
              (kind) =>
                member.links[kind] && (
                  <a
                    key={kind}
                    href={member.links[kind]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      english
                        ? `${kind === 'github' ? 'GitHub' : 'LinkedIn'} profile of ${localized.name} (opens in a new tab)`
                        : `${kind === 'github' ? 'گیت هاب' : 'لینکدین'} ${localized.name} (باز شدن در زبانه جدید)`
                    }
                  >
                    <SocialIcon kind={kind} />
                  </a>
                ),
            )}
            {member.links.email && (
              <a
                href={`mailto:${member.links.email}`}
                aria-label={english ? `Send email to ${localized.name}` : `ارسال ایمیل به ${localized.name}`}
                title={english ? `Send email to ${localized.name}` : `ارسال ایمیل به ${localized.name}`}
              >
                <SocialIcon kind="email" />
              </a>
            )}
          </div>
          <span className={styles.brand}>PRISM4</span>
        </footer>
      </div>
    </article>
  )
}
