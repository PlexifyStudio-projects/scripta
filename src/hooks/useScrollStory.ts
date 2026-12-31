import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import { forgetStory, registerStory } from '@/utils/smoothScroll';

/** La escena a la que se va: cambia con el primer movimiento, no a mitad de camino. */
export const headingTo = (place: number, way: number): number =>
  way > 0 ? Math.ceil(place - 0.03) : Math.floor(place + 0.03);

/** Dónde descansa un elemento en la página, sin contar lo que se esté moviendo al entrar. */
function topOf(element: HTMLElement): number {
  let top = 0;
  for (
    let node: Element | null = element;
    node instanceof HTMLElement;
    node = node.offsetParent
  )
    top += node.offsetTop;
  return top;
}

/**
 * Una historia de `count` escenas en un elemento más alto que la ventana. Cada golpe de
 * rueda lleva a una (utils/smoothScroll). Llama a `draw` con el sitio exacto (1,5 es a medio
 * camino entre la segunda escena y la tercera; de -1 a 0 se está llegando y, pasada la última,
 * se está saliendo) y devuelve la escena a la que se va, o -1 si
 * aún no se ha llegado. Con `led`, lo que hay antes, desde el principio de la página, es una
 * escena más.
 */
export function useScrollStory(
  ref: RefObject<HTMLElement | null>,
  count: number,
  draw?: (place: number) => void,
  led = false,
): number {
  const [step, setStep] = useState(-1);
  const latest = useRef(draw);
  useEffect(() => {
    latest.current = draw;
  }, [draw]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !document.documentElement.classList.contains('motion')) return;
    const last = count - 1;
    const place = { start: 0, scene: 1, last, lead: 0 };
    let [seenAt, way] = [window.scrollY, 1];

    const read = () => {
      const top = window.scrollY;
      if (Math.abs(top - seenAt) > 0.5) way = Math.sign(top - seenAt);
      seenAt = top;
      const raw = (top - place.start) / place.scene;
      const now = Math.min(last, Math.max(0, raw));
      latest.current?.(Math.min(last + 1, Math.max(-1, raw)));
      const arrived = top > place.start - window.innerHeight * 0.55;
      setStep(arrived ? headingTo(now, way) : -1);
    };
    const measure = () => {
      const height = element.offsetHeight;
      place.start = topOf(element);
      place.scene = last ? Math.max(1, (height - window.innerHeight) / last) : height;
      // Si lo de delante no cabe en una pantalla, se baja a su ritmo.
      place.lead = led && place.start < window.innerHeight * 1.3 ? place.start : 0;
      registerStory(element, place);
      read();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(element);
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      forgetStory(element);
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', measure);
    };
  }, [ref, count, led]);

  return step;
}
