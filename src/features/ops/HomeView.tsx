import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import type { OpsView } from '@/features/ops/OpsWindow';
import { HANDOFF_PATIENT, disciplines, sheetAt, week } from '@/features/ops/sheet';

/** El día va de las 6 de la mañana a las 8 de la noche */
const FROM = 6 * 60;
const TO = 20 * 60;
/** El arco del día, en su lienzo */
const WIDTH = 720;
const RISE = 118;
const BASE = 150;

/** A qué hora entró cada paciente */
const arrivals: readonly (readonly [minutes: number, patient: string])[] = [
  [480, 'Marchetti, Elio'],
  [497, 'Lindqvist, Vera'],
  [514, 'Oduya, Ruth'],
  [551, 'Achterberg, Paul'],
  [568, 'Bellamy, Theo'],
  [591, 'Montclair, Cora'],
  [606, 'Beaumont, Saul'],
];
const counts = week.map(({ rows }) => rows.length);
/** Lo último que han contestado los terapeutas */
const replies = [
  ['Rosa K', 'OT', 'Yes, I can see Vera', '10:02 am', true],
  ['Mila S', 'PT', 'I am full this week', '9:47 am', false],
  ['Joel T', 'OT', 'Yes, tomorrow at 9', '9:40 am', true],
] as const;

const clock = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return `${String(((hour + 11) % 12) + 1)}:${rest} ${hour < 12 ? 'am' : 'pm'}`;
};
/** Un punto del arco y hacia dónde mira su raya */
const onArc = (minutes: number) => {
  const share = (minutes - FROM) / (TO - FROM);
  const x = 20 + share * (WIDTH - 40);
  const y = BASE - RISE * 4 * share * (1 - share);
  const slope = (-RISE * 4 * (1 - 2 * share)) / (WIDTH - 40);
  const length = Math.hypot(1, slope);
  return { x, y, nx: slope / length, ny: -1 / length };
};
const ray = (minutes: number, start: number, end: number) => {
  const { x, y, nx, ny } = onArc(minutes);
  const at = (distance: number) =>
    `${(x + nx * distance).toFixed(1)} ${(y + ny * distance).toFixed(1)}`;
  return `M${at(start)}L${at(end)}`;
};
const arcTo = (end: number) =>
  Array.from({ length: 41 }, (_, index) => {
    const { x, y } = onArc(FROM + ((end - FROM) * index) / 40);
    return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join('');
const ticks = Array.from({ length: 57 }, (_, index) =>
  ray(FROM + index * 15, 0, index % 4 ? -7 : -13),
).join('');

interface HomeViewProps {
  handoff: Handoff;
  /** La hora del día, en minutos. Mueve el sol y cambia la foto del cielo */
  time: number;
  onTime: (time: number) => void;
  onOpen: (view: OpsView) => void;
}

/** El Home de Operations: el día en un arco, las cifras y a quién falta cubrir. */
export function HomeView({ handoff, time, onTime, onOpen }: HomeViewProps) {
  const [staffing, setStaffing] = useState(true);
  const rows = sheetAt(handoff);
  const open = rows.flatMap(({ cells }) =>
    cells.flatMap((cell, index) => (cell?.[0] === 'needed' ? [disciplines[index]] : [])),
  );
  const waiting = rows.filter(({ cells }) =>
    cells.some((cell) => cell && cell[0] !== 'yes'),
  );
  const latest = arrivals.filter(([minutes]) => minutes <= time).at(-1);
  const sun = onArc(time);

  return (
    <div className="ops-home">
      <div className="ops-home__sky">
        <div className="ops-home__title">
          <p>
            {time < 12 * 60
              ? 'Good morning'
              : time < 18 * 60
                ? 'Good afternoon'
                : 'Good evening'}
            , <span translate="no">Renata</span>
          </p>
          <h3>
            {open.length} openings
            <br />
            without a therapist
          </h3>
          <p>
            {latest
              ? `${clock(latest[0])}, ${latest[1]} came in`
              : 'Nobody has come in yet'}
          </p>
        </div>
        <div className="ops-home__arc">
          <svg viewBox={`0 0 ${String(WIDTH)} 190`} aria-hidden="true">
            <path className="ops-home__ticks" d={ticks} />
            <path className="ops-home__path" d={arcTo(TO)} />
            <path className="ops-home__path" data-past="true" d={arcTo(time)} />
            {arrivals
              .filter(([minutes]) => minutes <= time)
              .map(([minutes, patient]) => (
                <path key={patient} className="ops-home__ray" d={ray(minutes, 8, 40)} />
              ))}
            <circle cx={sun.x} cy={sun.y} r={30} />
            <circle cx={sun.x} cy={sun.y} r={17} />
          </svg>
          <output
            style={{ '--x': sun.x / WIDTH, '--y': (sun.y - 44) / 190 } as CSSProperties}
          >
            {clock(time)}
          </output>
          <input
            type="range"
            aria-label="Time of day"
            aria-valuetext={clock(time)}
            min={FROM}
            max={TO}
            step={5}
            value={time}
            onChange={(event) => {
              onTime(Number(event.target.value));
            }}
          />
        </div>
      </div>
      <div className="ops-home__sheet">
        <ul className="ops-home__pulse">
          <li>
            <strong>{counts.at(-1)}</strong>
            <span className="ops-home__bars" aria-hidden="true">
              {counts.map((value, index) => (
                <i
                  key={index}
                  style={{ '--v': value / Math.max(...counts) } as CSSProperties}
                />
              ))}
            </span>
            <b>Patients today</b>
            <small>{counts.reduce((sum, count) => sum + count)} in 7 days</small>
          </li>
          <li>
            <strong>{open.length}</strong>
            <span className="ops-home__kinds" aria-hidden="true">
              {open.map((name, index) => (
                <i key={index} data-discipline={name?.toLowerCase()}>
                  {name}
                </i>
              ))}
            </span>
            <b>Openings without a therapist</b>
            <small>last 7 days</small>
          </li>
          <li data-tone="alert">
            <strong>5</strong>
            <b>Restaffs</b>
            <small>1 for today</small>
          </li>
          <li>
            <strong>4</strong>
            <b>Emails ScriptaAI read today</b>
            <small>All on the sheet</small>
          </li>
          <li>
            <button
              type="button"
              role="switch"
              aria-checked={staffing}
              aria-label="ScriptaAI"
              onClick={() => {
                setStaffing(!staffing);
              }}
            >
              <strong translate="no">ScriptaAI</strong>
              <i aria-hidden="true" />
              <b>{staffing ? 'Is staffing' : 'Is off'}</b>
            </button>
          </li>
        </ul>
        <div className="ops-home__cover">
          <p>
            <strong>To cover</strong>
            <span>{waiting.length} patients</span>
            <button
              type="button"
              onClick={() => {
                onOpen('board');
              }}
            >
              Open the sheet
            </button>
          </p>
          <ul>
            {waiting.map(({ patient, place, agency, cells }) => (
              <li key={patient}>
                <button
                  type="button"
                  data-open={patient === HANDOFF_PATIENT}
                  onClick={() => {
                    onOpen(patient === HANDOFF_PATIENT ? 'ai' : 'board');
                  }}
                >
                  <span>
                    <Icon name="map" />
                    {place}
                  </span>
                  <strong translate="no">{patient}</strong>
                  <small>{agency}</small>
                  <span className="ops-home__slots">
                    {cells.map(
                      (cell, index) =>
                        cell && (
                          <i
                            key={disciplines[index]}
                            data-discipline={disciplines[index]?.toLowerCase()}
                            data-tone={cell[0]}
                          >
                            {cell[0] === 'yes' && <Icon name="check" />}
                            {disciplines[index]}
                          </i>
                        ),
                    )}
                  </span>
                  <em>
                    {cells.some((cell) => cell?.[0] === 'asking')
                      ? 'ScriptaAI is waiting for a reply'
                      : 'One opening left'}
                  </em>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="ops-home__replies">
          <strong>Therapist replies</strong>
          <ul>
            {replies.map(([name, discipline, text, at, yes]) => (
              <li key={name} data-discipline={discipline.toLowerCase()}>
                <i aria-hidden="true">{discipline}</i>
                <b translate="no">{name}</b>
                <small>{at}</small>
                <span data-yes={yes}>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
