import { describe, expect, it } from 'vitest';
import { validateContact } from './contactValidation';

describe('validateContact', () => {
  it('accepts a complete, valid message', () => {
    expect(
      validateContact({
        name: 'Sara',
        email: 'sara@prism4.dev',
        message: 'Hello, we would like to talk.',
      }),
    ).toEqual({});
  });
  it('accepts Persian text', () => {
    expect(
      validateContact({
        name: 'سارا',
        email: 'sara@prism4.dev',
        message: 'سلام، می‌خواهیم با شما صحبت کنیم.',
      }),
    ).toEqual({});
  });
  it('reports an error key per invalid field', () => {
    expect(validateContact({ name: ' ', email: 'nope', message: 'short' })).toEqual({
      name: 'nameRequired',
      email: 'emailInvalid',
      message: 'messageShort',
    });
    expect(
      validateContact({ name: 'A', email: '', message: 'long enough message' }),
    ).toEqual({ email: 'emailRequired' });
  });
});
