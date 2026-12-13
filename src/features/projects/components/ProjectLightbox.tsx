import type { RefObject } from 'react'
import { CloseIcon } from '../../../shared/prism-design/components/icons/index'
import styles from '../pages/ProjectDetailPage.module.css'

interface ProjectLightboxProps {
  title: string
  imageSrc: string
  imageAlt: string
  caption: string
  closeLabel: string
  lightboxTitleId: string
  closeButtonRef: RefObject<HTMLButtonElement | null>
  onClose: () => void
}

export function ProjectLightbox({ title, imageSrc, imageAlt, caption, closeLabel, lightboxTitleId, closeButtonRef, onClose }: ProjectLightboxProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={lightboxTitleId}
      className={styles.lightboxBackdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.lightboxPanel}>
        <div className={styles.lightboxHeader}>
          <div className={styles.lightboxTitleWrap}>
            <span aria-hidden="true" className={styles.categoryDiamond} />
            <span id={lightboxTitleId} className={styles.lightboxTitle}>
              {title}
            </span>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label={closeLabel} className={styles.lightboxClose}>
            <CloseIcon size={18} />
          </button>
        </div>
        <div className={styles.lightboxImageWrap}>
          <img src={imageSrc} alt={imageAlt} className={styles.lightboxImage} />
        </div>
        <p className={styles.lightboxCaption}>{caption}</p>
      </div>
    </div>
  )
}
