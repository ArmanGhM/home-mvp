import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react'
import { PRISM_SPRING } from '../../../shared/prism-design/animations/presets'
import { CheckIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { cn } from '../../../shared/prism-design/utils/cn'
import styles from './Contact.module.css'

const loadFeatures = () => import('../../../shared/prism-design/animations/motionFeatures').then((module) => module.default)

interface FormStatusProps {
  status: 'idle' | 'sending' | 'sent' | 'error'
  successTitle: string
  successDetail: string
  sendAnotherLabel: string
  errorTitle: string
  errorMessage: string
  retryLabel: string
  onReset: () => void
  onRetry: () => void
}

export default function FormStatus({ status, successTitle, successDetail, sendAnotherLabel, errorTitle, errorMessage, retryLabel, onReset, onRetry }: FormStatusProps) {
  const reducedMotion = useReducedMotion()

  const successContent = (
    <div className={cn(styles.feedbackCard, styles.feedbackSuccess)}>
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-600/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
          <CheckIcon size={17} />
        </span>
        <div className="min-w-0">
          <p className="text-fg text-sm font-semibold">{successTitle}</p>
          <p className="text-fg-muted mt-1 text-xs leading-relaxed sm:text-sm">{successDetail}</p>
        </div>
      </div>
      <div className="pt-1">
        <Button type="button" variant="secondary" size="sm" onClick={onReset}>
          {sendAnotherLabel}
        </Button>
      </div>
    </div>
  )

  const errorContent = (
    <div role="alert" className={cn(styles.feedbackCard, styles.feedbackError)}>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-red-700 dark:text-red-300">{errorTitle}</p>
        <p className="text-fg-muted mt-1 text-xs leading-relaxed sm:text-sm">{errorMessage}</p>
      </div>
      <div className="pt-1">
        <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      </div>
    </div>
  )

  if (reducedMotion) {
    return status === 'sent' ? successContent : status === 'error' ? errorContent : null
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <m.div key="sent" initial={{ opacity: 0, y: 10, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={PRISM_SPRING}>
            {successContent}
          </m.div>
        ) : null}

        {status === 'error' ? (
          <m.div key="error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={PRISM_SPRING}>
            {errorContent}
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  )
}
