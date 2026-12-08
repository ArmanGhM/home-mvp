import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react'
import { lazy, Suspense, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { BUTTON_TAP, PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { homeCopy } from '../data/homeCopy'
import { CONTACT_FIELDS, validateContact, type ContactErrors, type ContactField, type ContactValues } from '../utils/contactValidation'
import styles from './Contact.module.css'

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgayvndb'

const loadFeatures = () => import('../../../shared/prism-design/animations/motionFeatures').then((module) => module.default)

type Status = 'idle' | 'sending' | 'sent' | 'error'

interface FormspreeIssue {
  field?: string
  message?: string
  code?: string
}

interface FormspreeResponse {
  ok?: boolean
  error?: string
  errors?: FormspreeIssue[]
}

const EMPTY: ContactValues = { name: '', email: '', subject: '', message: '' }
const FormStatus = lazy(() => import('./FormStatus'))

function Field({ id, label, error, reducedMotion, children }: { id: string; label: string; error?: string; reducedMotion: boolean; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <m.p
            key={`${id}-err`}
            id={`${id}-error`}
            initial={reducedMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: PRISM_EASE }}
            className="mt-0.5 text-xs font-medium text-red-700 dark:text-red-400"
          >
            {error}
          </m.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

async function submitToFormspree(values: ContactValues): Promise<{
  ok: boolean
  fieldErrors: Partial<Record<ContactField, string>>
  errorMessage?: string
}> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }),
  })

  let payload: FormspreeResponse | undefined
  try {
    payload = (await response.json()) as FormspreeResponse
  } catch {
    payload = undefined
  }

  if (response.ok) {
    return { ok: true, fieldErrors: {} }
  }

  const fieldErrors: Partial<Record<ContactField, string>> = {}
  if (Array.isArray(payload?.errors)) {
    for (const issue of payload.errors) {
      if (issue.field && CONTACT_FIELDS.includes(issue.field as ContactField) && issue.message) {
        fieldErrors[issue.field as ContactField] = issue.message
      }
    }
  }

  return {
    ok: false,
    fieldErrors,
    errorMessage: payload?.error,
  }
}

export default function ContactForm({ onSubmit }: { onSubmit?: (values: ContactValues) => Promise<void> }) {
  const { locale } = useI18n()
  const f = homeCopy[locale].contact.form
  const reducedMotion = Boolean(useReducedMotion())

  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [serverFieldErrors, setServerFieldErrors] = useState<Partial<Record<ContactField, string>>>({})
  const [serverError, setServerError] = useState<string>('')
  const [status, setStatus] = useState<Status>('idle')

  const submittingRef = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const update = (field: ContactField) => (event: { target: { value: string } }) => {
    const nextValue = event.target.value
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    if (serverFieldErrors[field]) setServerFieldErrors((prev) => ({ ...prev, [field]: undefined }))
    if (status === 'sent' || status === 'error') {
      setStatus('idle')
      setServerError('')
    }
  }

  const executeSubmit = async () => {
    if (submittingRef.current || status === 'sending') return

    const found = validateContact(values)
    setErrors(found)
    setServerFieldErrors({})
    setServerError('')

    const firstInvalid = CONTACT_FIELDS.find((field) => found[field])
    if (firstInvalid) {
      const invalidRef = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      }[firstInvalid]
      invalidRef.current?.focus()
      return
    }

    submittingRef.current = true
    setStatus('sending')

    try {
      if (onSubmit) {
        await onSubmit({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        })
        setValues(EMPTY)
        setStatus('sent')
        return
      }

      const result = await submitToFormspree(values)
      if (result.ok) {
        setValues(EMPTY)
        setStatus('sent')
        return
      }

      setServerFieldErrors(result.fieldErrors)
      const firstServerInvalid = CONTACT_FIELDS.find((field) => result.fieldErrors[field])
      if (firstServerInvalid) {
        const invalidRef = {
          name: nameRef,
          email: emailRef,
          subject: subjectRef,
          message: messageRef,
        }[firstServerInvalid]
        invalidRef.current?.focus()
      }
      setServerError(result.errorMessage || f.errorGeneric)
      setStatus('error')
    } catch {
      setServerError(f.errorNetwork)
      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    void executeSubmit()
  }

  const handleReset = () => {
    setValues(EMPTY)
    setErrors({})
    setServerFieldErrors({})
    setServerError('')
    setStatus('idle')
    nameRef.current?.focus()
  }

  const fieldError = (field: ContactField): string | undefined => {
    const key = errors[field]
    if (key) return f.errors[key]
    return serverFieldErrors[field]
  }

  const describe = (field: ContactField) => (fieldError(field) ? `${field}-error` : undefined)
  const isSending = status === 'sending'

  return (
    <LazyMotion features={loadFeatures} strict>
      <div className={styles.formSurface}>
        <form action={FORMSPREE_ENDPOINT} method="POST" noValidate onSubmit={handleSubmit} aria-label={f.label} aria-busy={isSending} className={styles.form}>
          <div className={styles.rowTwo}>
            <Field id="name" label={f.name} error={fieldError('name')} reducedMotion={reducedMotion}>
              <input
                ref={nameRef}
                id="name"
                name="name"
                type="text"
                dir="auto"
                autoComplete="name"
                required
                disabled={isSending}
                placeholder={f.namePlaceholder}
                value={values.name}
                onChange={update('name')}
                aria-invalid={Boolean(fieldError('name'))}
                aria-describedby={describe('name')}
                className={styles.input}
              />
            </Field>

            <Field id="email" label={f.email} error={fieldError('email')} reducedMotion={reducedMotion}>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                required
                disabled={isSending}
                placeholder={f.emailPlaceholder}
                value={values.email}
                onChange={update('email')}
                aria-invalid={Boolean(fieldError('email'))}
                aria-describedby={describe('email')}
                className={styles.input}
              />
            </Field>
          </div>

          <Field id="subject" label={f.subject} error={fieldError('subject')} reducedMotion={reducedMotion}>
            <input
              ref={subjectRef}
              id="subject"
              name="subject"
              type="text"
              dir="auto"
              required
              disabled={isSending}
              placeholder={f.subjectPlaceholder}
              value={values.subject}
              onChange={update('subject')}
              aria-invalid={Boolean(fieldError('subject'))}
              aria-describedby={describe('subject')}
              className={styles.input}
            />
          </Field>

          <Field id="message" label={f.message} error={fieldError('message')} reducedMotion={reducedMotion}>
            <textarea
              ref={messageRef}
              id="message"
              name="message"
              rows={4}
              dir="auto"
              required
              disabled={isSending}
              placeholder={f.messagePlaceholder}
              value={values.message}
              onChange={update('message')}
              aria-invalid={Boolean(fieldError('message'))}
              aria-describedby={describe('message')}
              className={`${styles.input} ${styles.textarea}`}
            />
          </Field>

          <div className={styles.actions}>
            <m.div whileTap={reducedMotion || isSending ? undefined : BUTTON_TAP} className="w-full min-[420px]:w-auto">
              <Button
                type="submit"
                size="md"
                withArrow={!isSending}
                leadingIcon={isSending ? <span aria-hidden="true" className={styles.spinner} /> : undefined}
                disabled={isSending}
                className={styles.submit}
              >
                {isSending ? f.sending : f.submit}
              </Button>
            </m.div>
          </div>

          <output aria-live="polite" className={styles.status}>
            {status === 'sent' || status === 'error' ? (
              <Suspense fallback={<span className="text-fg">{status === 'sent' ? f.successTitle : serverError || f.errorGeneric}</span>}>
                <FormStatus
                  status={status}
                  successTitle={f.successTitle}
                  successDetail={f.successDetail}
                  sendAnotherLabel={f.sendAnother}
                  errorTitle={f.errorTitle}
                  errorMessage={serverError || f.errorGeneric}
                  retryLabel={f.retry}
                  onReset={handleReset}
                  onRetry={() => void executeSubmit()}
                />
              </Suspense>
            ) : null}
          </output>
        </form>
      </div>
    </LazyMotion>
  )
}
