import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { MapGround } from '@/features/staff-map/MapGround';
import { MapMarker } from '@/features/staff-map/MapMarker';
import type { Discipline, Zip } from '@/features/staff-map/staff';
import {
  clusterPeople,
  disciplines,
  milesBetween,
  nearestZip,
  placeLabels,
  region,
  staff,
} from '@/features/staff-map/staff';

const FIRST = '90012';
const examples = [FIRST, '91101', '90301', '90802'];
const radii = [3, 5, 8, 10];
/** Hasta dónde se abre el radio al buscar: con esta gente ya hay de dónde elegir */
const ENOUGH = 6;
/** Los que se enseñan de cada disciplina antes de pedir el resto */
const SHOWN = 2;
/** El lienzo del mapa, y lo que ocupa en él el radio */
const WIDTH = 700;
const HEIGHT = 520;
const FILL = 0.44;
/** La vista de toda la región, desde la que se acerca */
const FAR = { x: 1560, y: 960, scale: 2.1 };
const FLIGHT = 1100;
/** Cada cuánto escribe una cifra al abrirse */
const TYPING = 150;

const zipOf = (code: string) => region.zips.find(({ zip }) => zip === code);
const cityOf = (zip: Zip) =>
  region.cities.reduce((best, city) =>
    Math.hypot(city[1] - zip.x, city[2] - zip.y) <
    Math.hypot(best[1] - zip.x, best[2] - zip.y)
      ? city
      : best,
  )[0];
/** Quién vive cerca, del más próximo al más lejano */
const around = (zip: Zip, radius: number) =>
  staff
    .map((person) => ({ person, miles: milesBetween(person, zip) }))
    .filter(({ person, miles }) => !person.away && miles <= radius)
    .sort((a, b) => a.miles - b.miles);

/** El radio más corto con gente de sobra */
const reach = (zip: Zip, code?: Discipline) =>
  radii.find((miles) => {
    const near = around(zip, miles);
    return code
      ? near.filter(({ person }) => person.discipline === code).length > SHOWN
      : near.length >= ENOUGH;
  }) ?? 10;

interface AreaMapProps {
  /** Si se abre desde un paciente, empieza en su casa */
  patient?:
    | { name: string; place: string; zip: string; discipline?: Discipline | undefined }
    | undefined;
}

/** La vista que se está enseñando: vuela de un sitio a otro. */
function useFlight(goal: typeof FAR) {
  const [view, setView] = useState(FAR);
  const { x, y, scale } = goal;
  useEffect(() => {
    let request = 0;
    let from: typeof FAR | undefined;
    const still = !document.documentElement.classList.contains('motion');
    const start = performance.now();
    const step = (time: number) => {
      const part = still ? 1 : Math.min(1, Math.max(0, (time - start) / FLIGHT));
      const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2;
      setView((now) => {
        from ??= now;
        const mix = (a: number, b: number) => a + (b - a) * eased;
        return {
          x: mix(from.x, x),
          y: mix(from.y, y),
          scale: mix(from.scale, scale),
        };
      });
      if (part < 1) request = requestAnimationFrame(step);
    };
    request = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(request);
    };
  }, [x, y, scale]);
  return view;
}

/**
 * El mapa de Operations: se escribe un código postal y se ve quién vive cerca, por
 * disciplina. Al abrirse, escribe uno solo.
 */
export function AreaMap({ patient }: AreaMapProps) {
  const [typed, setTyped] = useState(patient?.zip ?? '');
  const [byHand, setByHand] = useState(Boolean(patient));
  const [radius, setRadius] = useState(() => {
    const start = patient && zipOf(patient.zip);
    return start ? reach(start, patient.discipline) : 3;
  });
  const [only, setOnly] = useState<Discipline | null>(patient?.discipline ?? null);
  const [whole, setWhole] = useState<Discipline | null>(null);
  const [chosen, setChosen] = useState<readonly number[]>([]);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (byHand || typed === FIRST) return;
    const timer = setTimeout(
      () => {
        setTyped(FIRST.slice(0, typed.length + 1));
      },
      typed ? TYPING : 700,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [byHand, typed]);

  const zip = typed.length === 5 ? zipOf(typed) : undefined;
  const search = (code: string) => {
    setByHand(true);
    setTyped(code.replace(/\D/g, '').slice(0, 5));
    setChosen([]);
    setAsked(false);
    setWhole(null);
    const next = zipOf(code);
    if (next) setRadius(reach(next));
  };
  const all = useMemo(() => (zip ? around(zip, radius) : []), [zip, radius]);
  const near = only ? all.filter(({ person }) => person.discipline === only) : all;
  const view = useFlight(
    zip ? { x: zip.x, y: zip.y, scale: (radius * region.mile) / (HEIGHT * FILL) } : FAR,
  );
  const [width, height] = [WIDTH * view.scale, HEIGHT * view.scale];

  const picked = near.filter(({ person }) => chosen.includes(person.id));
  const clusters = [
    ...clusterPeople(
      near.map(({ person }) => person).filter(({ id }) => !chosen.includes(id)),
      36 * view.scale,
    ),
    ...picked.map(({ person }) => ({ x: person.x, y: person.y, members: [person] })),
  ];
  const labels = placeLabels(
    region.cities,
    [...clusters, ...(zip ? [zip] : [])],
    view.scale,
    (name) => [name.length * 8.5 + 10, 22],
  ).filter(
    ([, x, y]) => Math.abs(x - view.x) < width / 2 && Math.abs(y - view.y) < height / 2,
  );
  const toggle = (id: number) => {
    setAsked(false);
    setChosen(
      chosen.includes(id) ? chosen.filter((other) => other !== id) : [...chosen, id],
    );
  };

  return (
    <div className="area-map">
      <div className="area-map__top">
        <label>
          <Icon name="search" />
          <input
            type="search"
            inputMode="numeric"
            aria-label="ZIP code"
            placeholder="Type a ZIP code"
            value={typed}
            onChange={(event) => {
              search(event.target.value);
            }}
          />
        </label>
        <div className="area-map__chips" role="group" aria-label="Discipline">
          <button
            type="button"
            aria-pressed={!only}
            onClick={() => {
              setOnly(null);
            }}
          >
            All
          </button>
          {disciplines.map((code) => (
            <button
              key={code}
              type="button"
              className={`discipline--${code.toLowerCase()}`}
              aria-pressed={only === code}
              onClick={() => {
                setOnly(only === code ? null : code);
              }}
            >
              <i />
              {code}
            </button>
          ))}
        </div>
      </div>
      <div className="area-map__body">
        <div className="area-map__stage">
          <svg
            viewBox={[view.x - width / 2, view.y - height / 2, width, height].join(' ')}
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={
              zip
                ? `Map around ${zip.zip} with ${String(near.length)} therapists`
                : 'Map of the region'
            }
          >
            <MapGround zones={[]} pixel={2} prefix="area" />
            {zip && (
              <g key={zip.zip} className="area-map__zone">
                <circle cx={zip.x} cy={zip.y} r={radius * region.mile} />
                <path d={zip.d} />
              </g>
            )}
            {labels.map(([name, x, y]) => (
              <text
                key={name}
                className="map-label"
                transform={`translate(${String(x)} ${String(y)}) scale(${String(view.scale)})`}
              >
                {name}
              </text>
            ))}
            {zip &&
              picked.map(({ person }) => (
                <line
                  key={person.id}
                  className="area-map__thread"
                  x1={zip.x}
                  y1={zip.y}
                  x2={person.x}
                  y2={person.y}
                />
              ))}
            {clusters.map((cluster, index) => (
              <g
                key={cluster.members.map(({ id }) => id).join()}
                className="area-map__who"
                style={{ '--i': index } as CSSProperties}
              >
                <MapMarker
                  cluster={cluster}
                  pixel={view.scale}
                  dimmed={false}
                  onSelect={() => {
                    const [first] = cluster.members;
                    if (first) toggle(first.id);
                  }}
                />
              </g>
            ))}
            {zip && (
              <g
                className="area-map__pin"
                transform={`translate(${String(zip.x)} ${String(zip.y)}) scale(${String(view.scale)})`}
              >
                <rect x="-31" y="-14" width="62" height="28" rx="14" />
                <text y="5">{zip.zip}</text>
              </g>
            )}
          </svg>
        </div>
        <aside className="area-map__list">
          {zip ? (
            <>
              <header>
                {patient?.zip === zip.zip ? (
                  <h3>
                    <span translate="no">{patient.name}</span>
                    <small>
                      {patient.place} {zip.zip}
                    </small>
                  </h3>
                ) : (
                  <h3>
                    {cityOf(zip)} {zip.zip}
                  </h3>
                )}
                <p>
                  <strong>{near.length}</strong> within {radius} miles
                </p>
                <div role="group" aria-label="Radius in miles">
                  {radii.map((miles) => (
                    <button
                      key={miles}
                      type="button"
                      aria-label={`${String(miles)} miles`}
                      aria-pressed={radius === miles}
                      onClick={() => {
                        setRadius(miles);
                      }}
                    >
                      {miles}
                    </button>
                  ))}
                  <small>mi</small>
                </div>
              </header>
              <div className="area-map__people">
                {disciplines.map((code) => {
                  const list = near.filter(({ person }) => person.discipline === code);
                  if (list.length === 0) return null;
                  const open = whole === code || only === code;
                  return (
                    <section key={code} className={`discipline--${code.toLowerCase()}`}>
                      <h4>
                        <i />
                        {code} <b>{list.length}</b>
                        {list.length > SHOWN && !only && (
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => {
                              setWhole(open ? null : code);
                            }}
                          >
                            {open ? 'Show fewer' : `Show all ${String(list.length)}`}
                          </button>
                        )}
                      </h4>
                      <ul>
                        {(open ? list : list.slice(0, SHOWN)).map(({ person, miles }) => (
                          <li key={person.id}>
                            <button
                              type="button"
                              aria-pressed={chosen.includes(person.id)}
                              onClick={() => {
                                toggle(person.id);
                              }}
                            >
                              <span>
                                <strong translate="no">{person.name}</strong>
                                <small>ZIP {nearestZip(person)?.zip}</small>
                              </span>
                              <em>
                                {miles < 1 ? 'Under 1 mi' : `${miles.toFixed(1)} mi`}
                              </em>
                              <i>{chosen.includes(person.id) && <Icon name="check" />}</i>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
              <p className="area-map__ask" data-on={picked.length > 0} role="status">
                {asked ? (
                  <span>
                    <Icon name="check" /> ScriptaAI has the messages ready to review
                  </span>
                ) : (
                  <>
                    <b>{picked.length} chosen</b>
                    <button
                      type="button"
                      disabled={picked.length === 0}
                      onClick={() => {
                        setAsked(true);
                      }}
                    >
                      Ask them
                    </button>
                  </>
                )}
              </p>
            </>
          ) : (
            <header>
              <h3>Who lives close?</h3>
              <p>
                {typed.length === 5
                  ? 'That ZIP code is outside this sample. Try one of these.'
                  : 'Type the patient’s ZIP code, or try one of these.'}
              </p>
              <div>
                {examples.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      search(code);
                    }}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </header>
          )}
        </aside>
      </div>
    </div>
  );
}
