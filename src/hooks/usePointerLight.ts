import type { RefObject } from 'react';
import { useEffect } from 'react';

/**
 * Deja en `--pointer-x` y `--pointer-y` (de 0 a 1) el lugar del puntero dentro del
 * elemento, para que el SCSS mueva una luz o incline una pieza. Solo con ratón.
 */
export function usePointerLight(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia('(hover: hover) and (pointer: fine)').matches)
      return;

    let frame = 0;
    const handleMove = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        if (!box.width || !box.height) return;
        element.style.setProperty(
          '--pointer-x',
          ((clientX - box.left) / box.width).toFixed(3),
        );
        element.style.setProperty(
          '--pointer-y',
          ((clientY - box.top) / box.height).toFixed(3),
        );
      });
    };
    element.addEventListener('pointermove', handleMove);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', handleMove);
    };
  }, [ref]);
}
