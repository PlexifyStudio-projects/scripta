import type { CSSProperties, ReactNode } from 'react';
import { Stop } from '@/components/ui/Stop/Stop';
import type { PageKey } from '@/config/pages';

/** Lo que dice la línea al llegar */
const words: Partial<Record<PageKey, string>> = {
  patients: 'Papers in. Patient ready.',
  notes: 'Hands free, eyes on them.',
  dictation: 'You talk, it writes.',
  operations: 'The right person, right away.',
  teams: 'Everyone sees the same visit.',
  contact: 'Ask us anything.',
};

interface Drawing {
  /** De un solo trazo: entra por la izquierda, dibuja y sigue */
  line: string;
  /** Lo que ocurre cuando ya está dibujado */
  extra: ReactNode;
}

const at = (order: number) => ({ '--n': order }) as CSSProperties;

const drawings: Partial<Record<PageKey, Drawing>> = {
  // El facesheet: se leen sus renglones y queda revisado.
  patients: {
    line: 'M0 78H58V20a8 8 0 0 1 8-8h30l20 20v46H232',
    extra: (
      <>
        {[70, 70, 70].map((x, index) => (
          <path
            key={index}
            className="arrival__row"
            pathLength={1}
            style={at(index)}
            d={`M${String(x)} ${String(38 + index * 12)}h${String([34, 24, 30][index])}`}
          />
        ))}
        <g className="arrival__pop" style={at(4)}>
          <circle cx="116" cy="22" r="13" />
          <path className="arrival__mark" d="M110 22l4.500 4.500 8-8.500" />
        </g>
      </>
    ),
  },
  // Menos teclear y más cuidar.
  notes: {
    line: 'M0 78H88C68 63 52 50 52 33a18 18 0 0 1 36-5 18 18 0 0 1 36 5c0 17-16 30-36 45H232',
    extra: (
      <path
        className="arrival__beat"
        d="M88 70C71 57 59 47 59 34a12 12 0 0 1 24-4q5 8 10 0a12 12 0 0 1 24 4c0 13-12 23-29 36z"
      />
    ),
  },
  // La voz se vuelve renglones escritos.
  dictation: {
    line: 'M0 50H38l6-14 9 30 10-52 11 70 10-60 9 46 8-30 6 10H232',
    extra: [66, 50, 58].map((width, index) => (
      <path
        key={width}
        className="arrival__row"
        pathLength={1}
        style={at(index + 1)}
        d={`M140 ${String([26, 38, 64][index])}h${String(width)}`}
      />
    )),
  },
  // La esfera de ScriptaAI y las personas a las que escribe.
  operations: {
    line: 'M0 78H84a31 31 0 1 1 .1 0H232',
    extra: (
      <>
        <circle className="arrival__core" cx="84" cy="47" r="12" />
        {[
          [148, 26],
          [176, 50],
          [204, 22],
        ].map(([x = 0, y = 0], index) => (
          <g key={x}>
            <path
              className="arrival__row arrival__row--thin"
              pathLength={1}
              style={at(index)}
              d={`M115 47L${String(x)} ${String(y)}`}
            />
            <g className="arrival__pop" style={at(index + 2)}>
              <circle cx={x} cy={y} r="9" />
            </g>
          </g>
        ))}
      </>
    ),
  },
  // La casa y el equipo que llega a ella.
  teams: {
    line: 'M0 78H48V46L84 14l36 32v32H232',
    extra: (
      <>
        <path className="arrival__door" d="M75 78V58h18v20z" />
        {[150, 178, 206].map((x, index) => (
          <g key={x} className="arrival__pop" style={at(index)}>
            <circle cx={x} cy="46" r="7.500" />
            <path d={`M${String(x - 11)} 76c0-13 4-19 11-19s11 6 11 19z`} />
          </g>
        ))}
      </>
    ),
  },
  // Una conversación con respuesta.
  contact: {
    line: 'M0 78H58l6-14h-4a9 9 0 0 1-9-9V23a9 9 0 0 1 9-9h62a9 9 0 0 1 9 9v32a9 9 0 0 1-9 9H80L68 78H232',
    extra: (
      <>
        {[72, 91, 110].map((x, index) => (
          <g key={x} className="arrival__pop" style={at(index)}>
            <circle cx={x} cy="39" r="4.500" />
          </g>
        ))}
        <g className="arrival__pop" style={at(4)}>
          <circle cx="164" cy="50" r="15" />
          <path className="arrival__mark" d="M157 50l5 5 9-10" />
        </g>
      </>
    ),
  },
};

/**
 * La llegada de la línea a una sección. Con el mismo trazo dibuja algo propio de lo que se
 * va a contar, distinto en cada una, y después ocurre algo pequeño.
 */
export function Arrival({ page }: { page?: PageKey | undefined }) {
  const drawing = page && drawings[page];
  if (!drawing) return <Stop page={page} />;
  return (
    <div className="arrival" data-glyph={page} aria-hidden="true">
      <Stop page={page} />
      <svg viewBox="0 0 232 92">
        <path className="arrival__line" pathLength={1} d={drawing.line} />
        {drawing.extra}
      </svg>
      <p className="arrival__words">
        {words[page]?.split(' ').map((word, index) => (
          <span key={`${word}-${String(index)}`} style={at(index)}>
            {word}{' '}
          </span>
        ))}
      </p>
    </div>
  );
}
