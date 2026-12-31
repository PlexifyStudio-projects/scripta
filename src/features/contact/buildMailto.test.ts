import { describe, expect, it } from 'vitest';
import { buildMailto } from '@/features/contact/buildMailto';

describe('buildMailto', () => {
  it('codifica el contenido para que no altere el enlace', () => {
    const link = buildMailto('hi@example.com', {
      name: 'Ana',
      organization: 'Rehab & Co',
      message: 'Hello?\n12 PTs & 3 OTs',
    });
    const url = new URL(link);
    expect(url.pathname).toBe('hi@example.com');
    expect(url.searchParams.get('subject')).toBe('Scripta walkthrough for Rehab & Co');
    expect(url.searchParams.get('body')).toBe(
      'Hello?\n12 PTs & 3 OTs\n\nAna\nRehab & Co',
    );
  });
});
