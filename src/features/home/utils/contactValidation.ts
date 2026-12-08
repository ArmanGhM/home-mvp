export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactField = keyof ContactValues
export type ContactErrorKey =
  'nameRequired' | 'emailRequired' | 'emailInvalid' | 'subjectRequired' | 'messageShort'
export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>

export const CONTACT_FIELDS: ContactField[] = ['name', 'email', 'subject', 'message']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!values.name.trim()) errors.name = 'nameRequired'
  if (!values.email.trim()) errors.email = 'emailRequired'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'emailInvalid'
  if (values.subject.trim().length < 2) errors.subject = 'subjectRequired'
  if (values.message.trim().length < 10) errors.message = 'messageShort'
  return errors
}
