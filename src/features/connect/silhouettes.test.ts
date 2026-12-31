import { describe, expect, it } from 'vitest';
import { below, frame, laptop, wayTo } from '@/features/connect/silhouettes';

const above = { x: 700, y: 0, width: 100, height: 100 };
const box = { x: 600, y: 300, width: 300, height: 600 };
const words = { x: 40, y: 500, width: 400, height: 150 };

describe('siluetas', () => {
  it.each([
    ['teléfono', frame(40)],
    ['portátil', laptop],
  ] as const)('la línea rodea las palabras y de ahí dibuja: %s', (_, outline) => {
    const { path, entry } = wayTo(below(above), words, box, outline);
    const { x } = outline.door(box);
    expect(path.startsWith('M750.0 100.0')).toBe(true);
    expect(path.endsWith(`H${x.toFixed(1)}`)).toBe(true);
    expect(entry).toBeGreaterThan(words.y + words.height);
    outline.sides(box, entry).forEach((side) => {
      expect(side.startsWith(`M${x.toFixed(1)} ${entry.toFixed(1)}`)).toBe(true);
      expect(side).toMatch(/(H750\.0|750\.0 \d+\.\d)$/);
    });
  });

  it('con las palabras encima, baja por el margen', () => {
    const over = { x: 16, y: 150, width: 330, height: 100 };
    const phone = { x: 90, y: 270, width: 180, height: 360 };
    const { path, entry } = wayTo(below({ ...above, x: 130 }), over, phone, frame(40));
    expect(path).toContain('7.0 ');
    expect(entry).toBeGreaterThan(phone.y + 40);
    expect(entry).toBeLessThan(phone.y + phone.height - 40);
  });

  it('un sitio sin tamaño no rompe el trazo', () => {
    const empty = { x: 0, y: 0, width: 0, height: 0 };
    expect(frame(20).sides(empty, 0).join('')).not.toContain('NaN');
  });
});
