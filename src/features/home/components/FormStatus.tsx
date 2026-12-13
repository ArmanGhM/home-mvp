import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import motionFeatures from '../../../shared/prism-design/animations/motionFeatures'
import { toastStatus } from '../../../shared/prism-design/animations/presets'
import { CheckIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import pageStyles from '../pages/Home.module.css'

interface FormStatusProps {
  status: 'idle' | 'sending' | 'sent' | 'error'
  successTitle: string
  successBody: string
  errorTitle: string
  errorBody: string
  retryLabel?: string
  resetLabel?: string
  onRetry?: () => void
  onReset?: () => void
}

export default function FormStatus({ status, successTitle, successBody, errorTitle, errorBody, retryLabel, resetLabel, onRetry, onReset }: FormStatusProps) {
  return (
    <LazyMotion features={motionFeatures}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          {status === 'sent' ? (
            <m.div
              key="sent"
              variants={toastStatus}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="border-accent/45 mt-1 flex flex-col gap-3 rounded-xl border bg-[linear-gradient(135deg,rgb(255_106_0/0.14),rgb(255_176_0/0.09),transparent)] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  className="text-accent-fg mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#ff5a00,#ffb000)] shadow-[0_6px_18px_-6px_rgb(255_90_0/0.6)]"
                >
                  <CheckIcon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-fg text-sm font-semibold">{successTitle}</p>
                  <p className="text-fg-muted mt-0.5 text-xs leading-relaxed sm:text-sm">{successBody}</p>
                </div>
              </div>
              {onReset && resetLabel ? (
                <Button type="button" variant="secondary" size="sm" onClick={onReset} className={`${pageStyles.gradientOutlineBtn} shrink-0 self-start sm:self-center`}>
                  {resetLabel}
                </Button>
              ) : null}
            </m.div>
          ) : status === 'error' ? (
            <m.div
              key="error"
              role="alert"
              variants={toastStatus}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mt-1 flex flex-col gap-3 rounded-xl border border-red-500/40 bg-[linear-gradient(135deg,rgb(220_38_38/0.12),rgb(255_90_0/0.07),transparent)] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-red-700 dark:text-red-300">{errorTitle}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-red-700/90 sm:text-sm dark:text-red-300/90">{errorBody}</p>
              </div>
              {onRetry && retryLabel ? (
                <Button type="button" variant="secondary" size="sm" onClick={onRetry} className={`${pageStyles.gradientOutlineBtn} shrink-0 self-start sm:self-center`}>
                  {retryLabel}
                </Button>
              ) : null}
            </m.div>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
