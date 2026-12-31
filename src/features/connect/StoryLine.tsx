import type { Ref, RefObject } from 'react';
import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  AWAKE_AT,
  CLOSED_AT,
  DRAWN_AT,
  LEAVES_AT,
  ramp,
  share,
} from '@/features/connect/scenes';
import type { Box, Outline } from '@/features/connect/silhouettes';
import { below, wayTo } from '@/features/connect/silhouettes';

/** Cada cuánto pasa la línea al color de la disciplina siguiente */
const TURN = 3600;
/** Lo cerca que hay que estar del tablero para que se recoja la línea de la portada */
const RESTS = 0.08;
const COLORS = ['pt', 'pta', 'ot', 'cota', 'st'];

export interface Pen {
  /** Lleva la punta a un sitio de la historia: 1,5 es entre el teléfono y la ventana */
  draw: (place: number) => void;
}

interface StoryLineProps {
  ref: Ref<Pen>;
  /** La escena a la que se va: con cada una giran los colores */
  step: number;
  stage: RefObject<HTMLElement | null>;
  /** El contorno de cada objeto, en orden. Su sitio lo marca `data-drawing` */
  outlines: readonly Outline[];
}
interface Drawn {
  width: number;
  height: number;
  /** De la portada a Scripta */
  entry: string;
  /** Por objeto: el camino hasta él y su contorno, en dos trazos */
  strokes: readonly (readonly [way: string, under: string, over: string])[];
}

/**
 * La línea única. Llega de la portada a Scripta, de donde parte todo, y sigue bajando: en
 * cada escena rodea las palabras, que salen a su paso, y de ahí dibuja el teléfono, la
 * ventana o la casa. Lo que ya ha dibujado se queda.
 */
export function StoryLine({ ref, step, stage, outlines }: StoryLineProps) {
  const id = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState<Drawn>();
  const [turn, setTurn] = useState(0);
  const place = useRef<number>(undefined);

  const draw = useCallback(
    (to: number) => {
      place.current = to;
      const show = (path: SVGPathElement | null | undefined, left: number) => {
        if (!path) return;
        path.style.strokeDashoffset = left.toFixed(4);
        // Sin trazo no hay punta: un remate redondo dejaría un punto suelto.
        path.style.visibility = left > 0.999 ? 'hidden' : 'visible';
      };
      const svg = svgRef.current;
      const entry = svg?.querySelector<SVGPathElement>('.story-line__entry');
      show(entry, 1 - ramp(to, -0.9, AWAKE_AT));
      if (entry) entry.dataset.rest = String(Math.abs(to) < RESTS);
      svg?.querySelectorAll('g').forEach((group, index) => {
        const since = to - index;
        const [way, under, over] = group.querySelectorAll('path');
        show(way, 1 - ramp(since, LEAVES_AT, DRAWN_AT));
        show(under, 1 - share(since, DRAWN_AT, CLOSED_AT));
        show(over, 1 - share(since, DRAWN_AT, CLOSED_AT));
        if (outlines[index]?.fades)
          for (const side of [under, over])
            if (side) side.style.opacity = (1 - share(since, CLOSED_AT, 0.97)).toFixed(3);
      });
    },
    [outlines],
  );
  useImperativeHandle(ref, () => ({ draw }), [draw]);
  useEffect(() => {
    if (place.current !== undefined) draw(place.current);
  }, [drawn, draw]);

  useEffect(() => {
    if (step < 1) return;
    const timer = setInterval(() => {
      setTurn((now) => now + 1);
    }, TURN);
    return () => {
      clearInterval(timer);
    };
  }, [step]);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    // El sitio donde cada cosa descansa, sin contar lo que se esté moviendo.
    const boxOf = (element: HTMLElement): Box => {
      let [x, y] = [0, 0];
      for (
        let node: Element | null = element;
        node instanceof HTMLElement && node !== root;
        node = node.offsetParent
      ) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      return { x, y, width: element.offsetWidth, height: element.offsetHeight };
    };
    const measure = () => {
      const start = root.querySelector<HTMLElement>('[data-origin]');
      if (!start) return;
      const words = [...root.querySelectorAll<HTMLElement>('[data-words]')].map(boxOf);
      const hub = boxOf(start);
      const axis = hub.x + hub.width / 2;
      // Si las palabras están encima, la línea sale de debajo de ellas.
      const [first] = words;
      const over = first && first.x < axis && first.x + first.width > axis;
      // Y si no, de detrás del menú, para que no asome por encima.
      const menu = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
      const top = over ? first.y + first.height + 8 : menu * 0.6;
      let from = below(hub);
      const drawings = [...root.querySelectorAll<HTMLElement>('[data-drawing]')];
      setDrawn({
        width: root.offsetWidth,
        height: root.offsetHeight,
        entry: `M${axis.toFixed(1)} ${top.toFixed(1)}V${hub.y.toFixed(1)}`,
        strokes: drawings.flatMap((drawing, index) => {
          const box = boxOf(drawing);
          const outline = outlines[index];
          if (!outline) return [];
          const text = words[index + 1];
          if (!text) return [];
          const { path, entry } = wayTo(from, text, box, outline);
          from = below(box);
          return [[path, ...outline.sides(box, entry)] as const];
        }),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll('[data-drawing]').forEach((drawing) => {
      observer.observe(drawing);
    });
    return () => {
      observer.disconnect();
    };
  }, [stage, outlines]);

  if (!drawn) return null;
  const { width, height, entry, strokes } = drawn;
  return (
    <svg
      ref={svgRef}
      className="story-line"
      viewBox={`0 0 ${String(width)} ${String(height)}`}
      aria-hidden="true"
    >
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x2={width} y2={height}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
          <stop
            key={index}
            offset={index / 7}
            data-discipline={COLORS[(index + turn) % COLORS.length]}
          />
        ))}
      </linearGradient>
      <path className="story-line__entry" pathLength={1} d={entry} />
      {strokes.map((paths, index) => (
        <g key={index}>
          {paths.map((path, part) => (
            <path key={part} pathLength={1} d={path} stroke={`url(#${id})`} />
          ))}
        </g>
      ))}
    </svg>
  );
}
