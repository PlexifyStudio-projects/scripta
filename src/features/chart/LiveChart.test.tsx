import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LiveChart } from '@/features/chart/LiveChart';

const press = (name: string) => {
  fireEvent.click(screen.getByRole('button', { name }));
};

describe('LiveChart', () => {
  it('cambia de pestaña y marca la actual', () => {
    render(<LiveChart />);
    press('Medical info');
    expect(screen.getByText('Medications')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Medical info' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('pasa la agenda de lista a calendario', () => {
    render(<LiveChart />);
    press('Schedule');
    press('View calendar');
    expect(screen.getByText('Wed')).toBeInTheDocument();
    expect(screen.getByText('PT 9:15')).toBeInTheDocument();
  });

  it('abre la nota de una visita y vuelve a la agenda', () => {
    render(<LiveChart />);
    press('Schedule');
    press('Open the note');
    press('Back to schedule');
    expect(screen.getByText('Scheduled therapy visits')).toBeInTheDocument();
  });
});
