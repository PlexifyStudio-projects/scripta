import type { CSSProperties, ReactNode } from 'react';
import { useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useZoom } from '@/hooks/useZoom';

interface FitProps {
  /** El tamaño, en píxeles, con el que está dibujada la pantalla */
  width: number;
  height: number;
  /** En los móviles, otra medida. Sin ella ocupa el ancho y se recoloca sola */
  small?: readonly [width: number, height: number] | undefined;
  children: ReactNode;
}

/**
 * Una pantalla de la aplicación, entera, en el hueco que haya: se reduce como una imagen,
 * sin apretar ni cortar lo de dentro.
 */
export function Fit({ width, height, small, children }: FitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(width >= 64rem)');
  const [w, h] = wide || !small ? [width, height] : small;
  useZoom(ref, w);
  return (
    <div
      ref={ref}
      className="fit"
      data-scaled={wide || small !== undefined}
      style={{ '--w': w, '--h': h } as CSSProperties}
    >
      <div className="fit__screen">{children}</div>
    </div>
  );
}
