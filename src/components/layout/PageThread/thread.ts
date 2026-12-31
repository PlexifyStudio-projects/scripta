export interface Spot {
  x: number;
  y: number;
}

const CORNER = 22;

/**
 * De una parada a la siguiente por el margen de la página, con las esquinas redondas.
 */
export function threadPath(from: Spot, to: Spot, gutter: number): string {
  const inward = gutter < from.x ? 1 : -1;
  const x = gutter;
  const top = from.y;
  const bottom = to.y;
  const turn = Math.max(
    0,
    Math.min(CORNER, (bottom - top) / 2, Math.abs(from.x - x), Math.abs(to.x - x)),
  );
  const n = (value: number) => value.toFixed(1);
  return [
    `M${n(from.x)} ${n(top)}`,
    `H${n(x + turn * inward)}`,
    `Q${n(x)} ${n(top)} ${n(x)} ${n(top + turn)}`,
    `V${n(bottom - turn)}`,
    `Q${n(x)} ${n(bottom)} ${n(x + turn * inward)} ${n(bottom)}`,
    `H${n(to.x)}`,
  ].join('');
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Qué parte de la línea se ve, de 0 a 1. La punta baja con la página; la cola la sigue y,
 * cuando la punta ya llegó, se recoge en la parada.
 */
export function visiblePart(head: number, reach: number, from: number, to: number) {
  const span = Math.max(1, to - from);
  return { start: clamp((head - reach - from) / span), end: clamp((head - from) / span) };
}
