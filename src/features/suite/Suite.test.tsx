import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Suite } from '@/features/suite/Suite';

const press = (name: string) => {
  fireEvent.click(screen.getByRole('button', { name }));
};
const alvarado = /Alvarado, Rosalind, Initial evaluation/;

describe('Suite', () => {
  it('la visita firmada en el teléfono queda completada en la oficina', () => {
    const { rerender } = render(<Suite />);
    expect(screen.getByRole('button', { name: alvarado })).toHaveAccessibleName(
      /In progress/,
    );
    rerender(<Suite signed />);
    expect(screen.getByRole('button', { name: alvarado })).toHaveAccessibleName(
      /Completed/,
    );
  });

  it('busca pacientes por nombre', () => {
    render(<Suite initial="patients" />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'moreau' } });
    expect(screen.getByText('Moreau, Lucien')).toBeInTheDocument();
    expect(screen.queryByText('Whitlow, June')).not.toBeInTheDocument();
  });

  it('cofirma una nota', () => {
    render(<Suite />);
    press('Co-sign');
    fireEvent.click(within(screen.getByRole('article')).getByRole('button'));
    expect(screen.getByText('Co-signed by Lavoe, Pablo')).toBeInTheDocument();
  });

  it('suma lo que deben las agencias', () => {
    render(<Suite initial="accounting" />);
    expect(screen.getByText('$23,820')).toBeInTheDocument();
  });
});
