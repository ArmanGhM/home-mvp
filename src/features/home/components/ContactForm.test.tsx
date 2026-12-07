import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderApp } from '@/test/render';
import ContactForm from './ContactForm';

describe('ContactForm', () => {
  it('shows translated, accessible errors and focuses the first invalid field (Persian)', () => {
    const onSubmit = vi.fn();
    renderApp(<ContactForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }));

    const name = screen.getByLabelText('نام');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('نام خود را وارد کنید.');
    expect(name).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows English errors when the language is English', () => {
    renderApp(<ContactForm />, { locale: 'en' });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Enter your name.');
  });

  it('submits valid values and confirms', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderApp(<ContactForm onSubmit={onSubmit} />, { locale: 'en' });
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Nika' } });
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'nika@prism4.dev' },
    });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'We would love to collaborate.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/thanks/i));
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Nika',
      email: 'nika@prism4.dev',
      message: 'We would love to collaborate.',
    });
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });
});
