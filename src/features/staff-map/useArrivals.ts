import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

const EVERY = 5200;

/** Va dejando entrar a personas nuevas mientras el mapa está a la vista. */
export function useArrivals(ref: RefObject<Element | null>, total: number): number {
  const [arrived, setArrived] = useState(0);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
    });
    observer.observe(root);
    const timer = window.setInterval(() => {
      // Quien está mirando a alguien no quiere que el mapa cambie debajo.
      if (visible && !document.hidden && !root.matches(':hover, :focus-within'))
        setArrived((value) => Math.min(total, value + 1));
    }, EVERY);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [ref, total]);
  return arrived;
}
