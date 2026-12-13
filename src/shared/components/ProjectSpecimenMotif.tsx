import type { Project } from '../types/content'

type SpecimenArchetype = 'algorithm' | 'terminal' | 'matrix' | 'installer' | 'ui-blueprint'

function resolveArchetype(project: Project): SpecimenArchetype {
  const id = project.id.toLowerCase()
  if (id === 'skip-list' || id === 'autocomplete') return 'algorithm'
  if (id === 'cinema-reservation') return 'matrix'
  if (id === 'nasbyar') return 'installer'
  if (id === 'milou-email' || id === 'todolist' || id === 'rss-reader') return 'terminal'
  return 'ui-blueprint'
}

export function ProjectSpecimenMotif({ project }: { project: Project }) {
  const kind = resolveArchetype(project)

  switch (kind) {
    case 'algorithm':
      return (
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-55">
          <path d="M36 42h288M36 86h288M36 122h288" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 5" />
          <path d="M58 42h96l54 44h68l42 36" stroke="#ff6a14" strokeOpacity="0.68" strokeWidth="1.6" />
          {[
            [58, 42],
            [154, 42],
            [208, 86],
            [276, 86],
            [318, 122],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5.5" fill="#ff7a1a" fillOpacity={i === 0 || i === 4 ? 0.72 : 0.45} stroke="#ffb000" strokeOpacity="0.7" />
          ))}
          <circle cx="110" cy="86" r="4" stroke="currentColor" strokeOpacity="0.3" />
          <circle cx="148" cy="122" r="4" stroke="currentColor" strokeOpacity="0.3" />
          <circle cx="238" cy="122" r="4" stroke="currentColor" strokeOpacity="0.3" />
        </svg>
      )

    case 'matrix':
      return (
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-55">
          {Array.from({ length: 18 }, (_, i) => {
            const col = i % 6
            const row = Math.floor(i / 6)
            const active = (row === 1 && (col === 2 || col === 3)) || (row === 0 && col === 4)
            return (
              <rect
                key={i}
                x={148 + col * 30}
                y={22 + row * 28}
                width="20"
                height="18"
                rx="3.5"
                fill={active ? '#ff6a14' : 'currentColor'}
                fillOpacity={active ? 0.42 : 0.08}
                stroke={active ? '#ffb000' : 'currentColor'}
                strokeOpacity={active ? 0.78 : 0.22}
              />
            )
          })}
          <path d="M168 118h140" stroke="#ffb000" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )

    case 'installer':
      return (
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-55">
          <rect x="182" y="20" width="64" height="46" rx="6" fill="#ff6a14" fillOpacity="0.16" stroke="#ff7a1a" strokeOpacity="0.55" />
          <rect x="260" y="20" width="64" height="46" rx="6" stroke="currentColor" strokeOpacity="0.24" />
          <rect x="182" y="78" width="64" height="46" rx="6" stroke="currentColor" strokeOpacity="0.24" />
          <rect x="260" y="78" width="64" height="46" rx="6" fill="#ffb000" fillOpacity="0.14" stroke="#ffb000" strokeOpacity="0.52" />
          <path d="M214 34v18m-7-7 7 7 7-7" stroke="#ffb000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'terminal':
      return (
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-55">
          <rect x="166" y="18" width="166" height="110" rx="8" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.22" />
          <path d="M166 38h166" stroke="currentColor" strokeOpacity="0.18" />
          <path d="m182 58 10 8-10 8" stroke="#ff6a14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="200" y="63" width="68" height="6" rx="3" fill="#ffb000" fillOpacity="0.45" />
          <rect x="182" y="84" width="112" height="5" rx="2.5" fill="currentColor" fillOpacity="0.18" />
          <rect x="182" y="98" width="84" height="5" rx="2.5" fill="#ff7a1a" fillOpacity="0.34" />
        </svg>
      )

    case 'ui-blueprint':
      return (
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-55">
          <polygon points="262,16 336,130 188,130" fill="#ff6a14" fillOpacity="0.12" stroke="#ff7a1a" strokeOpacity="0.5" strokeWidth="1.2" />
          <polygon points="262,42 308,116 216,116" stroke="#ffb000" strokeOpacity="0.42" strokeWidth="1" />
          <rect x="164" y="26" width="54" height="54" rx="5" stroke="currentColor" strokeOpacity="0.2" />
        </svg>
      )
  }
}
