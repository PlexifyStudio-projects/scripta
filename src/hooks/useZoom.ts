import type { RefObject } from 'react';
import { useLayoutEffect } from 'react';

/**
 * Lo que hay que reducir una pantalla dibujada a `width` píxeles para que llene su hueco.
 * Lo deja en `--zoom` y, en `--tall`, el alto que le queda a esa medida. Son números sueltos:
 * Safari no calcula bien la división en CSS.
 */
export function useZoom(ref: RefObject<HTMLElement | null>, width: number): void {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const zoom = element.clientWidth / width;
      if (!zoom) return;
      element.style.setProperty('--zoom', zoom.toFixed(5));
      element.style.setProperty('--tall', (element.clientHeight / zoom).toFixed(1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref, width]);
}
