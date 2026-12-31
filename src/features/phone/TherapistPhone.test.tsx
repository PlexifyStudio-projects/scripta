import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TherapistPhone } from '@/features/phone/TherapistPhone';

const press = (name: RegExp) => {
  fireEvent.click(screen.getByRole('button', { name }));
};

afterEach(() => {
  vi.useRealTimers();
});

describe('TherapistPhone', () => {
  it('va del inicio a la nota dictada y firmada, y vuelve con la visita completada', () => {
    vi.useFakeTimers();
    render(<TherapistPhone />);
    press(/Fill Your Notes/);
    expect(screen.queryByText('128/76')).not.toBeInTheDocument();
    press(/Record/);
    act(() => {
      vi.runAllTimers();
    });
    expect(screen.getByText('128/76')).toBeInTheDocument();
    press(/^Next$/);
    press(/^Patient signs$/);
    expect(screen.getByText('Visit completed')).toBeInTheDocument();
    press(/Close/);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });
});
