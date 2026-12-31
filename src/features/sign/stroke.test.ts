import { describe, expect, it } from 'vitest';
import { strokeLength, strokePath } from '@/features/sign/stroke';

describe('trazo de la firma', () => {
  it('sin puntos no dibuja nada y con uno deja un punto', () => {
    expect(strokePath([])).toBe('');
    expect(strokePath([{ x: 1, y: 2 }])).toBe('M1 2h0.1');
  });

  it('empieza en el primer punto y termina en el último', () => {
    const path = strokePath([
      { x: 0, y: 0 },
      { x: 10, y: 4 },
      { x: 20, y: 0 },
    ]);
    expect(path.startsWith('M0 0')).toBe(true);
    expect(path.endsWith('20 0')).toBe(true);
  });

  it('mide el recorrido', () => {
    expect(
      strokeLength([
        { x: 0, y: 0 },
        { x: 3, y: 4 },
        { x: 3, y: 14 },
      ]),
    ).toBe(15);
  });
});
