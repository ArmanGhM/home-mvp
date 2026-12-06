import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { CloseIcon, PlayIcon } from '@/shared/components/icons'
import { IconButton } from '@/shared/components/ui/IconButton'
import { siteConfig } from '@/shared/data/site'
import { useI18n } from '@/shared/hooks/useI18n'

const LABEL_CLASS =
  'group/story inline-flex min-h-11 items-center gap-3 rounded-full py-1 pe-3 text-[0.9375rem] font-semibold text-fg transition-colors hover:text-accent-text'

function PlayBadge() {
  return (
    <span className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface/60 transition group-hover/story:border-accent group-hover/story:bg-accent group-hover/story:text-accent-fg">
      <PlayIcon size={14} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />
    </span>
  )
}

/**
 * "Watch Our Story": opens a native <dialog> player when `siteConfig.storyVideoSrc`
 * is set, otherwise scrolls to the About section so the button is never a dead end.
 */
export function StoryButton() {
  const { t } = useI18n()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const src = siteConfig.storyVideoSrc

  if (!src) {
    return (
      <Link to="/#about" className={LABEL_CLASS}>
        <PlayBadge />
        {t.hero.ctaSecondary}
      </Link>
    )
  }

  return (
    <>
      <button type="button" className={LABEL_CLASS} onClick={() => dialogRef.current?.showModal()}>
        <PlayBadge />
        {t.hero.ctaSecondary}
      </button>
      {/* Backdrop click is a pointer convenience only: Esc and the Close button cover the keyboard. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events */}
      <dialog
        ref={dialogRef}
        aria-label={t.a11y.storyVideo}
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto w-[min(92vw,64rem)] overflow-hidden rounded-card border border-line bg-canvas p-0 text-fg backdrop:bg-black/80"
      >
        <div className="relative">
          {/* Add a <track kind="captions"> for the real film before shipping `storyVideoSrc`. */}
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
          <video ref={videoRef} src={src} controls playsInline className="aspect-video w-full bg-black" />
          <IconButton label={t.a11y.closeVideo} variant="solid" size="sm" className="absolute end-3 top-3" onClick={() => dialogRef.current?.close()}>
            <CloseIcon size={16} />
          </IconButton>
        </div>
      </dialog>
    </>
  )
}
