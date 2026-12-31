import { useEffect, useRef } from 'react';
import { threadPath, visiblePart } from '@/components/layout/PageThread/thread';

interface Segment {
  from: number;
  to: number;
  target: HTMLElement;
  element: SVGPathElement;
  length: number;
  /** Lo último que se pintó */
  drawn?: string;
}

/** Altura de la ventana en la que va la punta, y cuánto mide lo que se ve de la línea */
const HEAD = 0.7;
const REACH = 0.8;
/** Cuánto se acerca la línea a su sitio en cada fotograma */
const EASE = 0.14;
const SVG = 'http://www.w3.org/2000/svg';

/**
 * La línea que une las secciones. Baja con la página por los márgenes, enciende cada
 * parada (`data-thread="stop"`) y se recoge en ella. `end` la corta y `start` la reanuda,
 * para las partes que llevan su propio movimiento.
 */
export function PageThread() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const main = svg?.parentElement;
    if (!svg || !main || typeof svg.getScreenCTM !== 'function') return;

    const spots = () => [...main.querySelectorAll<HTMLElement>('[data-thread]')];
    if (!document.documentElement.classList.contains('motion')) {
      spots().forEach((spot) => {
        spot.setAttribute('data-lit', '');
      });
      return;
    }

    let segments: Segment[] = [];
    let head = 0;
    let frame = 0;
    // Se leen fuera del fotograma: leerlos dentro obliga a recalcular la página entera.
    let scrolled = window.scrollY;
    let offset = main.offsetTop || 0;

    const paint = () => {
      const reach = window.innerHeight * REACH;
      segments.forEach((segment) => {
        const { from, to, target, element, length } = segment;
        const { start, end } = visiblePart(head, reach, from, to);
        // Un tramo que no cambia no se toca: así no se repinta la página.
        const drawn = `${start.toFixed(4)} ${end.toFixed(4)}`;
        if (drawn === segment.drawn) return;
        segment.drawn = drawn;
        element.style.strokeDasharray = `${String((end - start) * length)} ${String(length * 2)}`;
        element.style.strokeDashoffset = String(-start * length);
        element.style.opacity = end > start ? '1' : '0';
        target.toggleAttribute('data-lit', end > 0.985);
      });
    };
    const goal = () => scrolled + window.innerHeight * HEAD - offset;
    const step = () => {
      const left = goal() - head;
      head += Math.abs(left) < 0.5 ? left : left * EASE;
      paint();
      frame = left === 0 ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      scrolled = window.scrollY;
      if (!frame) frame = requestAnimationFrame(step);
    };

    const measure = () => {
      const origin = main.getBoundingClientRect();
      offset = main.offsetTop || 0;
      const all = spots().map((element) => {
        const box = element.getBoundingClientRect();
        return {
          element,
          kind: element.dataset.thread,
          left: box.left - origin.left,
          x: box.left - origin.left + box.width / 2,
          y: box.top - origin.top + box.height / 2,
        };
      });
      svg.setAttribute('viewBox', `0 0 ${String(origin.width)} ${String(origin.height)}`);
      svg.replaceChildren();
      segments = [];
      const edge = Math.min(...all.map(({ left }) => left));
      const gutter = Math.max(7, edge - Math.min(34, edge * 0.55));

      all.forEach((from, index) => {
        const to = all[index + 1];
        if (!to || from.kind === 'end' || to.kind === 'start') return;
        const side = segments.length % 2 ? origin.width - gutter : gutter;
        const element = document.createElementNS(SVG, 'path');
        element.setAttribute('d', threadPath(from, to, side));
        // La línea toma el color de la parada a la que va.
        if (to.element.dataset.glyph) element.dataset.glyph = to.element.dataset.glyph;
        svg.append(element);
        const length = element.getTotalLength();
        segments.push({ from: from.y, to: to.y, target: to.element, element, length });
      });
      paint();
      wake();
    };

    // La primera parada tras un corte no tiene línea que la encienda.
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting && !segments.some((segment) => segment.target === target))
            target.setAttribute('data-lit', '');
        });
      },
      { rootMargin: '0px 0px -30% 0px' },
    );
    spots().forEach((spot) => {
      seen.observe(spot);
    });
    head = goal();
    const resized = new ResizeObserver(measure);
    resized.observe(main);
    window.addEventListener('scroll', wake, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      window.removeEventListener('scroll', wake);
    };
  }, []);

  return <svg ref={ref} className="page-thread" aria-hidden="true" />;
}
