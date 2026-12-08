import { describe, expect, it } from 'vitest'
import { validateContact } from './contactValidation'

describe('validateContact', () => {
  it('accepts a complete, valid message', () => {
    expect(
      validateContact({
        name: 'Nima',
        email: 'nima@example.com',
        subject: 'Frontend collaboration',
        message: 'Hello, we would like to discuss a new project.',
      }),
    ).toEqual({})
  })

  it('accepts Persian text', () => {
    expect(
      validateContact({
        name: 'نیما',
        email: 'nima@example.com',
        subject: 'همکاری طراحی محصول',
        message: 'سلام، این یک پیام آزمایشی معتبر است.',
      }),
    ).toEqual({})
  })

  it('reports an error key per invalid field', () => {
    expect(validateContact({ name: ' ', email: 'nope', subject: ' ', message: 'short' })).toEqual({
      name: 'nameRequired',
      email: 'emailInvalid',
      subject: 'subjectRequired',
      message: 'messageShort',
    })
    expect(
      validateContact({
        name: 'A',
        email: '',
        subject: 'Project',
        message: 'long enough message',
      }),
    ).toEqual({
      email: 'emailRequired',
    })
  })
})
