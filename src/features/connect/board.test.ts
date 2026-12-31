import { describe, expect, it } from 'vitest';
import type { Random, TileName } from '@/features/connect/board';
import {
  distances,
  NARROW,
  rewire,
  scatter,
  WIDE,
  wirePath,
} from '@/features/connect/board';
import { pages } from '@/config/pages';

/** Azar repetible, para que la prueba dé siempre lo mismo. */
function seeded(seed: number): Random {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}
const names: readonly TileName[] = [
  'scripta',
  ...(Object.keys(pages) as (keyof typeof pages)[]).slice(0, 14),
];
const boards = [
  { where: 'ordenador', grid: WIDE },
  { where: 'móvil', grid: NARROW },
];

describe.each(boards)('cuadrícula en $where', ({ grid }) => {
  it('reparte por igual, y cada vez de otra manera', () => {
    const seen = new Set<string>();
    for (let seed = 1; seed <= 30; seed += 1) {
      const layout = scatter(names, grid, seeded(seed * 7919));
      const places = [...layout.values()];
      expect(new Set(places.map(String)).size).toBe(names.length);
      seen.add(places.join(' '));
      for (let row = 0; row < grid.rows; row += 1)
        expect(places.filter(([, y]) => y === row).length).toBeGreaterThan(0);
      for (let column = 0; column < grid.columns; column += 1)
        expect(places.filter(([x]) => x === column).length).toBeGreaterThan(0);
      // Scripta, en el centro y con su columna libre para la línea.
      const hub = layout.get('scripta');
      expect(places.filter(([x]) => x === hub?.[0])).toHaveLength(1);
      expect([Math.ceil(grid.columns / 2) - 1, Math.floor(grid.columns / 2)]).toContain(
        layout.get('scripta')?.[0],
      );
    }
    expect(seen.size).toBe(30);
  });

  it('no repite ficha hasta que han salido las demás', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const random = seeded(seed * 7919);
      const layout = scatter(names, grid, random);
      const seen = new Map<TileName, number>();
      let root: TileName = 'scripta';
      const shown = [4, 4, 3].flatMap((count, turn) => {
        const wires = rewire(layout, grid, count, root, seen, random);
        seen.set(root, turn);
        wires.forEach(({ to }) => seen.set(to, turn));
        root = wires.at(-1)?.to ?? root;
        return wires.map(({ to }) => to);
      });
      expect(shown).toHaveLength(11);
      expect(new Set(shown).size).toBe(11);
    }
  });

  it('nazca de donde nazca, las líneas van por las calles y no se tocan', () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      const random = seeded(seed * 104729);
      const layout = scatter(names, grid, random);
      const root = names[seed % names.length] ?? 'scripta';
      const wires = rewire(layout, grid, 5, root, new Map(), random);
      expect(wires).toHaveLength(5);
      expect(wires[0]?.from).toBe(root);
      const used = wires.flatMap(({ route }) => route.slice(1, -1));
      expect(new Set(used.map(String)).size).toBe(used.length);
      expect(used.every(([x, y]) => x % 2 === 0 || y % 2 === 0)).toBe(true);
      const steps = distances(wires, root);
      wires.forEach((wire) => {
        expect(wirePath(wire)).toMatch(/^M[\d. ]+L/);
        expect(steps.get(wire.to)).toBe((steps.get(wire.from) ?? 0) + 1);
      });
    }
  });
});
