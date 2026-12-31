import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EmrWindow } from '@/features/emr/EmrWindow';

const press = (name: string | RegExp) => {
  fireEvent.click(screen.getByRole('button', { name }));
};

afterEach(() => {
  vi.useRealTimers();
});

describe('EmrWindow', () => {
  it('crea un paciente con lo que la IA lee del facesheet', () => {
    vi.useFakeTimers();
    render(<EmrWindow initial="referral" />);
    expect(
      screen.getByRole('button', { name: 'Create Patient Referral' }),
    ).toBeDisabled();
    press('Fill from Facesheet');
    act(() => {
      vi.runAllTimers();
    });
    expect(screen.getByText('Nava')).toBeInTheDocument();
    expect(screen.getByText('Verify')).toBeInTheDocument();
    press('Create Patient Referral');
    act(() => {
      vi.runAllTimers();
    });
    expect(screen.getByText(/Patient created:/)).toBeInTheDocument();
    press('My Patients');
    expect(screen.getByRole('row', { name: /Nava, Luis/ })).toHaveTextContent('New');
  });

  it('la firma del paciente completa la visita en la agenda', () => {
    const { rerender } = render(<EmrWindow />);
    expect(screen.getByText('Now')).toBeInTheDocument();
    rerender(<EmrWindow signed />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('cambia de día y busca entre sus pacientes', () => {
    render(<EmrWindow />);
    press(/Mon/);
    expect(screen.getByText('Petrov, Anton')).toBeInTheDocument();
    press('My Patients');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'burbank' } });
    expect(screen.getByText('Castell, Iris')).toBeInTheDocument();
    expect(screen.queryByText('Petrov, Anton')).not.toBeInTheDocument();
  });
});
