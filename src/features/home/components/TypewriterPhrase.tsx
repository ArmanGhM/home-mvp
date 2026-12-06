import { useTypewriter } from '../hooks/useTypewriter'
import { cn } from '@/shared/utils/cn'

interface TypewriterPhraseProps {
  phrases: readonly string[]
  className?: string
}

/**
 * Zero-CLS Typewriter headline display:
 * - Invisible grid sizer stack locks the max width and height across every phrase in the active language.
 * - Full current phrase stays exposed cleanly via `.sr-only` for screen readers without character spam.
 * - Visual layer types and deletes character-by-character with an amber-orange blinking caret at the logical end.
 */
export function TypewriterPhrase({ phrases, className }: TypewriterPhraseProps) {
  const { displayText, activeFullPhrase, isStatic, isTypingOrDeleting } = useTypewriter({ phrases })

  return (
    <span className="inline-grid max-w-full align-bottom">
      {/* Screen readers always get the complete, uninterrupted phrase immediately */}
      <span className="sr-only">{activeFullPhrase}</span>

      {/* Invisible sizer stack prevents horizontal or vertical layout shifts across all phrases */}
      {phrases.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className={cn('invisible pointer-events-none select-none col-start-1 row-start-1 pe-[0.22em]', className)}
        >
          {phrase}
        </span>
      ))}

      {/* Live character-by-character typed output + logical-end blinking caret */}
      <span aria-hidden="true" className={cn('col-start-1 row-start-1', className)}>
        <span>{displayText}</span>
        {!isStatic ? (
          <span
            className={cn(
              'typewriter-caret ms-[0.06em] inline-block h-[0.84em] w-[0.065em] min-w-[2.5px] rounded-full align-[-0.08em]',
              isTypingOrDeleting && 'is-active',
            )}
          />
        ) : null}
      </span>
    </span>
  )
}
