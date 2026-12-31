import type { CSSProperties } from 'react';
import { useCallback, useEffect, useId, useState } from 'react';
import { Link } from 'react-router';
import { Glyph } from '@/components/ui/Glyph/Glyph';
import { Logo } from '@/components/ui/Logo/Logo';
import { pages } from '@/config/pages';
import { site } from '@/config/site';
import type { Grid, Layout, Seen, TileName, Wire } from '@/features/connect/board';
import { Stories } from '@/features/connect/Stories';
import { allWords, tileWords } from '@/features/connect/tileWords';
import {
  distances,
  NARROW,
  rewire,
  scatter,
  UNIT,
  WIDE,
  wirePath,
} from '@/features/connect/board';

/** Cuántas fichas nuevas se conectan en cada turno. Al acabar, vuelta a empezar. */
const RHYTHM = [4, 4, 3, 5, 3] as const;
/** Todo Scripta: las dos caras juntas */
const names: readonly TileName[] = [
  'scripta',
  'ai',
  'patients',
  'scheduling',
  'notes',
  'dictation',
  'orders',
  'billing',
  'security',
  'teams',
  'opsStaffing',
  'opsMap',
  'opsRestaff',
  'opsMessages',
  'opsReports',
];
const short: Partial<Record<TileName, string>> = {
  patients: 'Patients',
  orders: 'Orders',
  dictation: 'Dictation',
  billing: 'Billing',
  teams: 'Team',
  opsMap: 'Map',
  opsRestaff: 'Restaffs',
  opsMessages: 'Chats',
  opsReports: 'Reports',
  scripta: site.name,
  ai: 'ScriptaAI',
};

/** Donde empieza todo y de donde sale la línea que sigue bajando */
const HUB: TileName = 'scripta';
/** Las que aún se están recogiendo siguen dibujadas, para que nada se corte de golpe */
const KEPT = 3;

/** Lo que hay que quedarse en una ficha para que el titular hable de ella (ms) */
const LINGER = 90;

/** Unas líneas y la ficha activa, de la que nacen */
interface Turn {
  id: number;
  wires: readonly Wire[];
  root: TileName;
  seen: Seen;
}

const NOTHING: Turn = { id: -1, wires: [], root: HUB, seen: new Map() };

/** El turno que sigue a `last`, con las fichas que más tiempo llevan sin salir. */
function nextTurn(last: Turn, root: TileName, layout: Layout, grid: Grid): Turn {
  const id = last.id + 1;
  const count = RHYTHM[id % RHYTHM.length] ?? RHYTHM[0];
  const wires = rewire(layout, grid, count, root, last.seen);
  const seen = new Map(last.seen).set(root, id);
  wires.forEach(({ to }) => seen.set(to, id));
  return { id, wires, root, seen };
}

function pageOf(name: TileName) {
  if (name === 'scripta') return pages.included;
  if (name === 'ai') return pages.operations;
  return pages[name];
}

const pathOf = (name: TileName) => pageOf(name).path;

interface ConnectSceneProps {
  wide: boolean;
  /**
   * `wait`: la línea aún no ha tocado a Scripta. `on`: se conectan solas. `leave`: todas las líneas vuelven
   * a la ficha de Scripta, de donde sale la que sigue bajando.
   */
  state: 'wait' | 'on' | 'leave';
}

/** Todas las piezas de Scripta, repartidas al azar, conectándose entre ellas sin parar. */
export function ConnectScene({ wide, state }: ConnectSceneProps) {
  const id = useId();
  const grid = wide ? WIDE : NARROW;
  // Cada visita, en otro sitio.
  const [layout] = useState(() => scatter(names, grid, Math.random));
  const [turns, setTurns] = useState<readonly Turn[]>(() => [
    nextTurn(NOTHING, HUB, layout, grid),
  ]);
  const now = turns.at(-1) ?? NOTHING;
  const [held, setHeld] = useState<TileName | null>(null);
  // La ficha señalada de la que habla el titular, mientras siga siendo la activa.
  const [subject, setSubject] = useState<TileName | null>(null);
  useEffect(() => {
    if (!held) return;
    const timer = setTimeout(() => {
      setSubject(held);
    }, LINGER);
    return () => {
      clearTimeout(timer);
    };
  }, [held]);
  const about = subject === now.root ? subject : null;
  const words = (about && tileWords[about]) ?? allWords;
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));

  /**
   * Las líneas se recogen en una ficha y de ella nacen otras. Si no se dice cuál, en la
   * última que se conectó: así siempre queda una activa que pasa el turno.
   */
  const passTo = useCallback(
    (name?: TileName) => {
      setTurns((all) => {
        const last = all.at(-1) ?? NOTHING;
        const root = name ?? last.wires.at(-1)?.to ?? HUB;
        return [...all.slice(1 - KEPT), nextTurn(last, root, layout, grid)];
      });
    },
    [layout, grid],
  );
  const pass = useCallback(() => {
    passTo();
  }, [passTo]);

  const hold = (name: TileName) => {
    setHeld(name);
    if (state === 'on' && name !== now.root) passTo(name);
  };
  const release = () => {
    setHeld(null);
  };

  // Cada ficha se enciende cuando le llega su línea.
  const orderOf = (name: TileName) => now.wires.findIndex(({ to }) => to === name) + 1;
  const linked = (name: TileName) =>
    now.wires.some(({ from, to }) => from === name || to === name);

  /** En reposo nada tiene color; al irse, solo lo conserva Scripta. */
  const isLit = (name: TileName) => {
    if (state === 'wait') return false;
    return name === HUB || (state === 'on' && (linked(name) || now.root === name));
  };
  // La primera vez salen en cuanto Scripta se enciende; después, cuando se recogen las otras.
  const base = now.id === 0 ? 260 : 460;

  const lines = turns.flatMap(({ id: turn, wires, root }, position) => {
    // Las de un turno anterior se recogen hacia donde nació el siguiente.
    const next = turns[position + 1];
    const home = distances(wires, HUB).size > 1 ? HUB : root;
    const target = next ? next.root : state === 'leave' ? home : undefined;
    const steps = target ? distances(wires, target) : undefined;
    const farthest = steps ? Math.max(...steps.values()) : 0;
    return wires.map((wire, order) => {
      const from = steps?.get(wire.from) ?? 0;
      const to = steps?.get(wire.to) ?? 0;
      return {
        id: `${id}-${String(turn)}-${String(order)}`,
        wire,
        kind:
          state === 'wait' ? 'wait' : !steps ? 'on' : from < to ? 'to-start' : 'to-end',
        order: steps ? farthest - Math.max(from, to) : order,
      };
    });
  });

  return (
    <>
      <div className="connect__words">
        <div
          key={words.title}
          className="connect__say"
          data-words=""
          data-glyph={about ?? undefined}
        >
          <h3>{words.title}</h3>
          <p>{words.text}</p>
        </div>
        <Stories
          turn={now.id}
          active={now.root}
          held={held === now.root}
          plays={moves && state === 'on'}
          pathOf={pathOf}
          onNext={pass}
        />
      </div>
      <div className="connect__board" data-state={state} onPointerLeave={release}>
        <svg
          className="connect__lines"
          viewBox={`0 0 ${String(grid.columns * UNIT)} ${String(grid.rows * UNIT)}`}
          aria-hidden="true"
        >
          {/* Todas las casillas, también las libres. */}
          <pattern
            id={`${id}-slots`}
            width={UNIT}
            height={UNIT}
            patternUnits="userSpaceOnUse"
          >
            <rect x="13.5" y="13.5" width="73" height="73" rx="16" />
          </pattern>
          <rect
            className="connect__slots"
            width={grid.columns * UNIT}
            height={grid.rows * UNIT}
            fill={`url(#${id}-slots)`}
          />
          {lines.map(({ id: name, wire, kind, order }) => {
            const from = layout.get(wire.from) ?? [0, 0];
            const to = layout.get(wire.to) ?? [0, 0];
            return (
              <g
                key={name}
                data-kind={kind}
                style={
                  {
                    '--order': order,
                    '--pair': Math.floor(order / 2),
                    '--base': `${String(base)}ms`,
                  } as CSSProperties
                }
              >
                <linearGradient
                  id={name}
                  gradientUnits="userSpaceOnUse"
                  x1={from[0] * UNIT + UNIT / 2}
                  y1={from[1] * UNIT + UNIT / 2}
                  x2={to[0] * UNIT + UNIT / 2}
                  y2={to[1] * UNIT + UNIT / 2 + 0.01}
                >
                  <stop data-glyph={wire.from} offset="0.15" />
                  <stop data-glyph={wire.to} offset="0.85" />
                </linearGradient>
                <path pathLength={1} stroke={`url(#${name})`} d={wirePath(wire)} />
              </g>
            );
          })}
        </svg>
        {names.map((name) => {
          const [column, row] = layout.get(name) ?? [0, 0];
          const order = orderOf(name);
          const style = {
            '--x': column,
            '--y': row,
            '--order': order,
            '--pair': Math.floor(Math.max(0, order - 1) / 2),
            '--base': `${String(base)}ms`,
          } as CSSProperties;
          return (
            <Link
              key={name}
              className="connect__tile"
              to={pageOf(name).path}
              viewTransition
              data-glyph={name}
              data-fresh={state === 'on' && order > 0}
              data-lit={isLit(name)}
              data-told={state === 'on' && now.root === name}
              data-origin={name === 'scripta' ? '' : undefined}
              style={style}
              translate={name === 'ai' || name === 'scripta' ? 'no' : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') hold(name);
              }}
              onFocus={() => {
                hold(name);
              }}
              onBlur={release}
            >
              {name === 'scripta' ? <Logo /> : <Glyph name={name} />}
              <span>{short[name] ?? pageOf(name).label}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
