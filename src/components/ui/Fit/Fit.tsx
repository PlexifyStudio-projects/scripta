import type { CSSProperties, ReactNode } from 'react';

interface FitProps {
  /** El tamaño, en píxeles, con el que está dibujada la pantalla */
  width: number;
  height: number;
  children: ReactNode;
}

/**
 * Una pantalla de la aplicación, entera, en el hueco que haya: se reduce como una imagen,
 * sin apretar ni cortar lo de dentro. En los móviles ocupa el ancho y se recoloca sola.
 */
export function Fit({ width, height, children }: FitProps) {
  return (
    <div className="fit" style={{ '--w': width, '--h': height } as CSSProperties}>
      <div className="fit__screen">{children}</div>
    </div>
  );
}
