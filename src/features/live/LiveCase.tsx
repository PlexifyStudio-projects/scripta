import { useEffect, useMemo, useRef, useState } from 'react';
import { cases } from '@/features/live/cases';
import { liveStateAt } from '@/features/live/simulation';
import { MapGround } from '@/features/staff-map/MapGround';
import { MapMarker } from '@/features/staff-map/MapMarker';
import {
  clusterPeople,
  coveredZones,
  placeLabels,
  region,
  staff,
} from '@/features/staff-map/staff';
import { useInView } from '@/hooks/useInView';

const labels = { waiting: 'Asked', no: 'Can’t', yes: 'Yes' } as const;
/** Arranca con las primeras preguntas hechas: el panel nunca se ve vacío. */
const FIRST_SECOND = 3;
const WIDTH = 640;
const HEIGHT = 620;
const PIXEL = 1.15;

/** Una mañana simulada: entra un caso, se pregunta a quien está cerca y se cubre. */
export function LiveCase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useInView(rootRef);
  const [seconds, setSeconds] = useState(FIRST_SECOND);
  // Con menos movimiento se queda quieto, sobre un caso ya cubierto.
  const [playing] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const { current, asked, covered, messages } = useMemo(
    () => liveStateAt(playing ? seconds : 9, cases, staff),
    [playing, seconds],
  );
  const { discipline, x, y } = current;

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSeconds((value) => value + 1);
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [playing, visible]);

  const { zones, near } = useMemo(() => {
    const people = staff.filter((person) => person.discipline === discipline);
    return {
      zones: coveredZones(people),
      near: people.filter(
        (person) => Math.abs(person.x - x) < WIDTH && Math.abs(person.y - y) < HEIGHT,
      ),
    };
  }, [discipline, x, y]);
  const askedPeople = asked.map(({ person }) => person);
  const others = clusterPeople(
    near.filter((person) => !askedPeople.includes(person)),
    44 * PIXEL,
  );
  const cities = placeLabels(
    region.cities,
    [current, ...askedPeople, ...others],
    PIXEL,
    (name) => [name.length * 8.5 + 10, 20],
  );

  return (
    <div ref={rootRef} className="live-case">
      <svg
        viewBox={[x - WIDTH / 2, y - HEIGHT / 2, WIDTH, HEIGHT].join(' ')}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Map around ${current.place} with the ${discipline}s who live nearby`}
      >
        <MapGround zones={zones} pixel={PIXEL} prefix="live" />
        {cities.map(([name, cx, cy]) => (
          <text
            key={name}
            className="map-label"
            transform={`translate(${String(cx)} ${String(cy)}) scale(${String(PIXEL)})`}
          >
            {name}
          </text>
        ))}
        {others.map((cluster) => (
          <MapMarker
            key={cluster.members[0]?.id}
            cluster={cluster}
            pixel={PIXEL}
            dimmed
          />
        ))}
        {asked.map(({ person, answer }) => (
          <line
            key={person.id}
            className={`live-case__thread live-case__thread--${answer}`}
            x1={x}
            y1={y}
            x2={person.x}
            y2={person.y}
          />
        ))}
        {asked.map(({ person, answer }) => (
          <MapMarker
            key={person.id}
            cluster={{ x: person.x, y: person.y, members: [person] }}
            pixel={PIXEL}
            dimmed={answer === 'no'}
          />
        ))}
        <g
          key={current.id}
          className={covered ? 'map-house map-house--covered' : 'map-house'}
          transform={`translate(${String(x)} ${String(y)}) scale(${String(PIXEL)})`}
        >
          <circle className="map-house__pulse" r={17} />
          <circle r={17} />
          <path
            d={
              covered
                ? 'M-7 0.5-2 5.5 7-5'
                : 'M-8.5-1 0-8l8.5 7M-6-2.500V8H6V-2.500M-2 8V2.500h4V8'
            }
          />
        </g>
      </svg>
      <div className="live-case__panel">
        <p>
          <strong>
            {current.patient}, {current.place}
          </strong>
          <em className="ops-pill" data-tone={covered ? 'ok' : 'stop'}>
            {covered ? 'Covered' : `${discipline} needed`}
          </em>
        </p>
        <ul>
          {asked.map(({ person, miles, answer }) => (
            <li key={person.id}>
              <strong>{person.name}</strong>
              <span>{miles < 1 ? 'Under 1 mile' : `${miles.toFixed(0)} mi`}</span>
              <em
                className="ops-pill"
                data-tone={answer === 'yes' ? 'ok' : answer === 'no' ? 'info' : 'wait'}
              >
                {labels[answer]}
              </em>
            </li>
          ))}
        </ul>
        <ol>
          {messages.slice(-3).map(({ id, from, text, tone }) => (
            <li key={`${current.id}-${id}`} data-tone={tone}>
              <strong>{from}</strong>
              {text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
