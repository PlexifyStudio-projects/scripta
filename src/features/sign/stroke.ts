export interface Dot {
  x: number;
  y: number;
}

const round = (value: number) => Number(value.toFixed(1));

/** Une los puntos de un trazo con curvas suaves. */
export function strokePath(dots: readonly Dot[]): string {
  const [first, ...rest] = dots;
  if (!first) return '';
  const start = `M${String(round(first.x))} ${String(round(first.y))}`;
  if (rest.length === 0) return `${start}h0.1`;
  const curves = rest.map((dot, index) => {
    const next = rest[index + 1];
    // Cada punto tira de la curva; la curva pasa por el medio de dos puntos.
    const end = next ? { x: (dot.x + next.x) / 2, y: (dot.y + next.y) / 2 } : dot;
    return `Q${String(round(dot.x))} ${String(round(dot.y))} ${String(round(end.x))} ${String(round(end.y))}`;
  });
  return start + curves.join('');
}

export function strokeLength(dots: readonly Dot[]): number {
  return dots.reduce((sum, dot, index) => {
    const before = dots[index - 1];
    return before ? sum + Math.hypot(dot.x - before.x, dot.y - before.y) : 0;
  }, 0);
}
