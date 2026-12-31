import type { CSSProperties } from 'react';

/** Lugar de una pieza en su escena: las siguientes aparecen después. */
export const ordered = (order: number): CSSProperties =>
  ({ '--order': order }) as CSSProperties;
