import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

/**
 * Avisa de si el elemento está en pantalla. Con un margen negativo (por ejemplo
 * `-30% 0px`) solo cuenta cuando ya ha entrado bien.
 */
export function useInView(ref: RefObject<Element | null>, rootMargin = '0px'): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry?.isIntersecting ?? false);
      },
      { rootMargin },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
    };
  }, [ref, rootMargin]);
  return inView;
}
