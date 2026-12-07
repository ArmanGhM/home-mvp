import { useTypewriter } from '../hooks/useTypewriter';
import { cn } from '@/shared/utils/cn';

interface TypewriterPhraseProps {
  phrases: readonly string[];
  className?: string;
}

export function TypewriterPhrase({ phrases, className }: TypewriterPhraseProps) {
  const { displayText, activeFullPhrase, isStatic, isTypingOrDeleting } = useTypewriter({
    phrases,
  });

  return (
    <span className="inline-grid max-w-full min-w-0 align-bottom">
      <span className="sr-only">{activeFullPhrase}</span>

      {phrases.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className={cn(
            'pointer-events-none invisible col-start-1 row-start-1 min-w-0 pe-[0.22em] break-words select-none',
            className,
          )}
        >
          {phrase}
        </span>
      ))}

      <span
        aria-hidden="true"
        className={cn('col-start-1 row-start-1 min-w-0 break-words', className)}
      >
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
  );
}
