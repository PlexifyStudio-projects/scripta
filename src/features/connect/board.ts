import type { PageKey } from '@/config/pages';

/** Columna y fila en la cuadrícula */
export type Place = readonly [column: number, row: number];
export type TileName = PageKey | 'ai' | 'scripta';
export type Random = () => number;
/** El último turno en que salió cada ficha */
export type Seen = ReadonlyMap<TileName, number>;
export type Layout = ReadonlyMap<TileName, Place>;

export interface Grid {
  columns: number;
  rows: number;
}
export const WIDE: Grid = { columns: 6, rows: 6 };
/** En un teléfono, menos casillas y más grandes, con una columna justo en el centro */
export const NARROW: Grid = { columns: 5, rows: 4 };

/**
 * Un punto del plano, en medias casillas: los centros de las casillas son impares y las
 * calles que las separan, pares.
 */
export type Spot = readonly [x: number, y: number];
export interface Wire {
  from: TileName;
  to: TileName;
  /** Por dónde va, del centro de una ficha al de la otra */
  route: readonly Spot[];
}

/** El lado de una casilla, y media ficha */
export const UNIT = 100;
export const HALF = 37;
/** Lo que se redondea una línea al girar */
const CORNER = 14;
/** Lo que cuesta girar, y lo más larga que puede ser una línea, en medias casillas */
const TURN = 2;
const LONGEST = 18;
/** Los repartos de líneas que se comparan antes de elegir */
const TRIES = 10;
/** Lo que se prefiere salir de la ficha activa antes que de otra */
const AWAY = 1;

/** Un número para cada punto o casilla */
const code = ([x, y]: readonly [number, number]) => y * 100 + x;
const spotOf = ([column, row]: Place): Spot => [column * 2 + 1, row * 2 + 1];

export function shuffle<T>(items: readonly T[], random: Random): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other] as T, result[index] as T];
  }
  return result;
}

/**
 * Reparte las fichas por las casillas, cada vez de una manera: ninguna fila ni columna se
 * queda vacía ni se llena de más. Scripta va en el centro y su columna se deja libre: por ella
 * llega la línea de la portada y por ella sigue bajando.
 */
export function scatter(names: readonly TileName[], grid: Grid, random: Random): Layout {
  const { columns, rows } = grid;
  const cells = Array.from({ length: columns * rows }, (_, index): Place => [
    index % columns,
    Math.floor(index / columns),
  ]);
  // Con un número impar de casillas hay una en medio; con uno par, dos.
  const middle = (size: number) =>
    size % 2 ? (size - 1) / 2 : size / 2 - (random() < 0.5 ? 1 : 0);
  const hub: Place = [middle(columns), middle(rows)];
  const layout = new Map<TileName, Place>([['scripta', hub]]);
  shuffle(names, random)
    .filter((name) => name !== 'scripta')
    .forEach((name) => {
      const taken = [...layout.values()];
      const cost = ([x, y]: Place) =>
        taken.reduce((sum, [column, row]) => {
          const near = Math.abs(column - x) + Math.abs(row - y);
          return (
            sum +
            (row === y ? columns / rows : 0) +
            (column === x ? rows / columns : 0) +
            (near === 1 ? 0.6 : 0)
          );
        }, random() * 1.4);
      const [best] = cells
        .filter((cell) => cell[0] !== hub[0])
        .filter((cell) => !taken.some((other) => code(other) === code(cell)))
        .map((cell) => ({ cell, price: cost(cell) }))
        .sort((one, other) => one.price - other.price);
      if (best) layout.set(name, best.cell);
    });
  return layout;
}

const WAYS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

/**
 * El camino más corto y con menos giros de una de las fichas de `starts` hasta `end`, solo
 * por las calles libres.
 */
function findRoute(
  starts: readonly { spot: Spot; cost: number }[],
  end: Spot,
  { columns, rows }: Grid,
  busy: ReadonlySet<number>,
): readonly Spot[] | undefined {
  interface Step {
    spot: Spot;
    way: number;
    length: number;
    before?: Step;
  }
  // Un cajón por precio: siempre se sigue por el más barato, sin ordenar nada.
  const drawers: Step[][] = [];
  const put = (cost: number, step: Step) => (drawers[cost] ??= []).push(step);
  starts.forEach(({ spot, cost }) => put(cost, { spot, way: -1, length: 0 }));
  const seen = new Set<number>();
  const goal = code(end);
  for (let cost = 0; cost < drawers.length; cost += 1) {
    const drawer = drawers[cost] ?? [];
    for (let step = drawer.pop(); step; step = drawer.pop()) {
      const [x, y] = step.spot;
      if (code(step.spot) === goal) {
        const route: Spot[] = [];
        for (let at: Step | undefined = step; at; at = at.before) route.unshift(at.spot);
        return route;
      }
      const mark = code(step.spot) * 5 + step.way + 1;
      if (seen.has(mark) || step.length >= LONGEST) continue;
      seen.add(mark);
      for (const [way, [dx, dy]] of WAYS.entries()) {
        const spot: Spot = [x + dx, y + dy];
        const inside =
          spot[0] > 0 && spot[1] > 0 && spot[0] < columns * 2 && spot[1] < rows * 2;
        const street = spot[0] % 2 === 0 || spot[1] % 2 === 0;
        if (!inside || (code(spot) !== goal && (!street || busy.has(code(spot)))))
          continue;
        const turned = step.way >= 0 && step.way !== way;
        put(cost + 1 + (turned ? TURN : 0), {
          spot,
          way,
          length: step.length + 1,
          before: step,
        });
      }
    }
  }
  return undefined;
}

/**
 * Une a `root` las `count` primeras fichas de `order` que se pueda: cada una sale de otra que ya está
 * conectada, y ninguna línea toca a otra ni pasa por encima de una ficha.
 */
export function connect(
  layout: Layout,
  grid: Grid,
  count: number,
  order: readonly TileName[],
  root: TileName,
): Wire[] {
  const busy = new Set<number>();
  // Por encima de Scripta baja la línea de la portada.
  const hub = layout.get('scripta');
  if (hub) for (let y = 0; y <= hub[1] * 2; y += 1) busy.add(code([hub[0] * 2 + 1, y]));

  const joined: TileName[] = [root];
  const wires: Wire[] = [];
  order.forEach((to) => {
    const end = layout.get(to);
    if (to === root || !end || wires.length >= count) return;
    const starts = joined.flatMap((name) => {
      const place = layout.get(name);
      return place ? [{ spot: spotOf(place), cost: name === root ? 0 : AWAY }] : [];
    });
    const route = findRoute(starts, spotOf(end), grid, busy);
    const [first] = route ?? [];
    const from = joined.find((name) => {
      const place = layout.get(name);
      return place && first && code(spotOf(place)) === code(first);
    });
    if (!route || !from) return;
    route.slice(1, -1).forEach((spot) => busy.add(code(spot)));
    joined.push(to);
    wires.push({ from, to, route });
  });
  return wires;
}

/**
 * Unas conexiones nuevas desde `root`, con las fichas que llevan más tiempo sin salir:
 * `seen` dice en qué turno salió cada una. Prueba varias y se queda con la mejor.
 */
export function rewire(
  layout: Layout,
  grid: Grid,
  count: number,
  root: TileName,
  seen: Seen = new Map(),
  random: Random = Math.random,
): Wire[] {
  const when = (name: TileName) => seen.get(name) ?? -1;
  const waiting = [...layout.keys()].filter(
    (name) => name !== root && name !== 'scripta',
  );
  const byAge = () =>
    shuffle(waiting, random).sort((one, other) => when(one) - when(other));
  // Entre las que sacan las mismas fichas, la de líneas más cortas.
  const lengthOf = (wires: readonly Wire[]) =>
    wires.reduce((sum, { route }) => sum + route.length, 0);
  let best: Wire[] = [];
  let bestPrice = Infinity;
  for (let attempt = 0; attempt < TRIES * 4; attempt += 1) {
    if (attempt >= TRIES && best.length === count) break;
    // Si con las que tocan no hay manera, vale cualquiera.
    const order = attempt < TRIES * 2 ? byAge() : shuffle(waiting, random);
    const wires = connect(layout, grid, count, order, root);
    const age = wires.reduce((sum, { to }) => sum + when(to), 0);
    const price = (count - wires.length) * 1e6 + age * 1e3 + lengthOf(wires);
    if (price < bestPrice) [best, bestPrice] = [wires, price];
  }
  return best;
}

/**
 * A cuántos pasos está cada ficha de `root` siguiendo las líneas. Sirve para que se
 * recojan en cadena, de la más lejana a la más cercana.
 */
export function distances(
  wires: readonly Wire[],
  root: TileName,
): ReadonlyMap<TileName, number> {
  const steps = new Map<TileName, number>([[root, 0]]);
  const pending = [root];
  for (let name = pending.shift(); name; name = pending.shift()) {
    const next = (steps.get(name) ?? 0) + 1;
    wires.forEach(({ from, to }) => {
      const other = from === name ? to : to === name ? from : undefined;
      if (!other || steps.has(other)) return;
      steps.set(other, next);
      pending.push(other);
    });
  }
  return steps;
}

/** El dibujo de una línea, de borde a borde, con los giros redondeados. */
export function wirePath({ route }: Pick<Wire, 'route'>): string {
  const corners = route.filter((spot, index) => {
    const [before, after] = [route[index - 1], route[index + 1]];
    if (!before || !after) return true;
    return (before[0] === spot[0]) !== (spot[0] === after[0]);
  });
  const points = corners.map(([x, y]) => [(x * UNIT) / 2, (y * UNIT) / 2] as const);
  /** De `from` hacia `to`, a cierta distancia */
  const towards = (from: Spot, to: Spot, far: number) =>
    [
      from[0] + Math.sign(to[0] - from[0]) * far,
      from[1] + Math.sign(to[1] - from[1]) * far,
    ].join(' ');
  return points
    .map((point, index) => {
      const [before, after] = [points[index - 1], points[index + 1]];
      if (!before) return after ? `M${towards(point, after, HALF)}` : '';
      if (!after) return `L${towards(point, before, HALF)}`;
      return `L${towards(point, before, CORNER)}Q${point.join(' ')} ${towards(point, after, CORNER)}`;
    })
    .join('');
}
