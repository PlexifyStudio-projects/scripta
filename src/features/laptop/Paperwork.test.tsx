import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { matrixOf, onLid, project, restPose, stretchTo } from '@/features/laptop/camera';
import { ENTER, SCREEN, STRIDE, buildLaptop, keys } from '@/features/laptop/geometry';
import { Paperwork } from '@/features/laptop/Paperwork';

describe('Paperwork', () => {
  it('cada Enter lleva la visita a la nómina, a la factura y a la agencia', () => {
    render(<Paperwork />);
    // Con movimiento reducido ya está todo.
    expect(screen.getByText('Sent')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /See it again/ }));
    expect(screen.getByRole('row', { name: /Lavoe, Pablo/ })).toHaveTextContent('$770');
    fireEvent.click(screen.getByRole('button', { name: /Rosalind signs/ }));
    expect(screen.getByRole('row', { name: /Lavoe, Pablo/ })).toHaveTextContent('$825');
    fireEvent.click(screen.getByRole('button', { name: /Open the invoice/ }));
    const invoice = () => screen.getByRole('row', { name: /Harbor Home Health/ });
    expect(invoice()).toHaveTextContent('$1,920.00');
    expect(invoice()).toHaveTextContent('Not Sent');
    fireEvent.click(screen.getByRole('button', { name: /Send it to the agency/ }));
    expect(invoice()).toHaveTextContent('12/10/2026');
  });
});

describe('el portátil', () => {
  it('sale sin huecos ni números rotos', () => {
    const shape = buildLaptop();
    expect(shape.length % (STRIDE * 3)).toBe(0);
    expect(shape.every(Number.isFinite)).toBe(true);
    expect(keys[ENTER]?.label).toBe('return');
  });

  it('la pantalla cae dentro del dibujo y el HTML llega a sus esquinas', () => {
    const view = matrixOf(restPose);
    const corners = SCREEN.map((corner) => project(view, onLid(corner, 1)));
    corners.flat().forEach((value) => {
      expect(value).toBeGreaterThan(0);
      expect(value).toBeLessThan(1);
    });
    const text = stretchTo(corners, 720, 450);
    const matrix = text.slice(9, -1).split(',').map(Number);
    const at = (x: number, y: number) => {
      const row = (index: number) =>
        (matrix[index] ?? 0) * x +
        (matrix[index + 4] ?? 0) * y +
        (matrix[index + 12] ?? 0);
      return [row(0) / row(3), row(1) / row(3)];
    };
    expect(at(720, 450)[0]).toBeCloseTo(corners[2]?.[0] ?? 0, 4);
    expect(at(0, 450)[1]).toBeCloseTo(corners[3]?.[1] ?? 0, 4);
  });
});
