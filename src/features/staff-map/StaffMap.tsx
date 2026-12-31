import type { PointerEvent } from 'react';
import { useId, useMemo, useRef, useState } from 'react';
import { MapGround } from '@/features/staff-map/MapGround';
import { MapMarker } from '@/features/staff-map/MapMarker';
import type { Discipline, Person, Point } from '@/features/staff-map/staff';
import {
  clusterPeople,
  coveredZones,
  makeRoom,
  milesBetween,
  nearestZip,
  placeLabels,
  region,
  staff,
  whoReaches,
} from '@/features/staff-map/staff';
import type { StaffRow } from '@/features/staff-map/StaffPanel';
import { StaffPanel } from '@/features/staff-map/StaffPanel';
import { useArrivals } from '@/features/staff-map/useArrivals';
import { useElementSize } from '@/hooks/useElementSize';

type Selection =
  | { kind: 'discipline'; code: Discipline }
  | { kind: 'visit'; at: Point; name: string; code?: Discipline }
  | { kind: 'person'; person: Person }
  | { kind: 'group'; ids: readonly number[] };

const HOME: Point = { x: 1500, y: 1010 };
const START = 1.72;
const CLOSEST = 0.45;
const ZOOM = 1.45;
const TOGETHER = 43;
const FEW = 5;
/** Tinte de la zona de la persona elegida */
const CHOSEN = 0.36;
/** Menos de esto es un toque, no un arrastre */
const STILL = 5;

const cityAt = (name: string): Point => {
  const city = region.cities.find(([label]) => label === name);
  return city ? { x: city[1], y: city[2] } : HOME;
};
/** Pacientes inventados que esperan terapeuta */
const waiting = (
  [
    ['Glendale', 'PT'],
    ['Long Beach', 'OT'],
    ['Ontario', 'PTA'],
  ] as const
).map(([city, code]) => ({ city, code, at: cityAt(city) }));

// Entran cerca del centro, uno de cada disciplina, para que se vean.
const newcomers = staff
  .filter(
    (person) =>
      !person.away && Math.abs(person.x - 1520) < 260 && Math.abs(person.y - 1010) < 190,
  )
  .filter((_, index) => index % 6 === 0)
  .slice(0, 8);
const settled = staff.filter((person) => !newcomers.includes(person));

/** El mapa del equipo, como en la aplicación, con personas inventadas. */
export function StaffMap() {
  const prefix = useId().replace(/[^a-zA-Z0-9]/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; center: Point; moved: boolean } | null>(
    null,
  );
  const { width, height } = useElementSize(stageRef);
  const arrived = useArrivals(rootRef, newcomers.length);
  const [center, setCenter] = useState(HOME);
  const [zoom, setZoom] = useState(START);
  const [selection, setSelection] = useState<Selection | null>(null);

  const newest = newcomers[arrived - 1];
  const people = useMemo(() => [...newcomers.slice(0, arrived), ...settled], [arrived]);
  const code = selection && 'code' in selection ? selection.code : undefined;
  const filtered = useMemo(
    () => (code ? people.filter(({ discipline }) => discipline === code) : people),
    [people, code],
  );

  const widest = width ? Math.min(region.width / width, region.height / height) : START;
  const pixel = Math.min(zoom, widest);
  const [w, h] = [width * pixel, height * pixel];
  const x = Math.min(Math.max(center.x, w / 2), region.width - w / 2);
  const y = Math.min(Math.max(center.y, h / 2), region.height - h / 2);

  const focus = selection?.kind === 'person' ? selection.person : undefined;
  const visit = selection?.kind === 'visit' ? selection : undefined;
  const zones = useMemo(
    () =>
      focus
        ? coveredZones([{ ...focus, away: false }]).map((zone) => ({
            ...zone,
            opacity: CHOSEN,
          }))
        : coveredZones(filtered),
    [focus, filtered],
  );
  const clusters = useMemo(() => {
    // La persona elegida se ve sola, nunca dentro de un grupo.
    const others = clusterPeople(
      filtered.filter((person) => person !== focus),
      TOGETHER * pixel,
    );
    const fixed = [...waiting.map(({ at }) => at), ...(focus ? [focus] : [])];
    const placed = makeRoom(others, fixed, TOGETHER * pixel);
    return focus ? [...placed, { x: focus.x, y: focus.y, members: [focus] }] : placed;
  }, [filtered, focus, pixel]);
  const reach = visit ? whoReaches(visit.at, filtered) : [];
  const near = reach.slice(0, 6);
  const anchors = [...clusters, ...waiting.map(({ at }) => at)];
  const labels = placeLabels(region.cities, anchors, pixel, (name) => [
    name.length * 8.5 + 10,
    20,
  ]);
  const shields = placeLabels(
    region.routes,
    [...anchors, ...labels.map(([, lx, ly]) => ({ x: lx, y: ly }))],
    pixel,
    () => [130, 90],
  );

  const pointAt = (event: PointerEvent<SVGSVGElement>): Point => {
    const box = event.currentTarget.getBoundingClientRect();
    return {
      x: x - w / 2 + (event.clientX - box.left) * pixel,
      y: y - h / 2 + (event.clientY - box.top) * pixel,
    };
  };
  const choosePerson = (person: Person) => {
    setSelection({ kind: 'person', person });
    // Si queda fuera de la vista, el mapa va a buscarla.
    if (Math.abs(person.x - x) > w * 0.42 || Math.abs(person.y - y) > h * 0.42)
      setCenter(person);
  };

  // Primero quien puede ir hoy.
  const all: readonly StaffRow[] = [...filtered]
    .sort((a, b) => Number(a.away) - Number(b.away))
    .map((person) => ({ person }));
  const panel = (() => {
    const available = filtered.filter(({ away }) => !away).length;
    const count = {
      title: `${String(filtered.length)} therapists, ${String(available)} available`,
      hint: 'Tap the map where the visit is and you’ll see who can go.',
      rows: all,
    };
    switch (selection?.kind) {
      case 'visit':
        return {
          title: reach.length
            ? `${String(reach.length)} can go to ${selection.name}`
            : `Nobody covers ${selection.name} yet`,
          hint: reach.length
            ? 'Closest first. Distances are in a straight line.'
            : 'This is a good place to hire next.',
          rows: reach,
        };
      case 'person':
        return {
          title: selection.person.name,
          hint: `${selection.person.discipline} in ${selection.person.city}. Drives up to ${String(selection.person.miles)} miles. The area in color is theirs.`,
          rows: people
            .filter(
              ({ id, discipline }) =>
                id !== selection.person.id && discipline === selection.person.discipline,
            )
            .map((person) => ({ person, miles: milesBetween(person, selection.person) }))
            .sort((a, b) => a.miles - b.miles)
            .slice(0, 8),
        };
      case 'group':
        return {
          title: `${String(selection.ids.length)} therapists here`,
          hint: 'They live close to each other.',
          rows: all.filter(({ person }) => selection.ids.includes(person.id)),
        };
      default:
        return count;
    }
  })();

  return (
    <div ref={rootRef} className="staff-map">
      <div ref={stageRef} className="staff-map__stage">
        {width > 0 && (
          <svg
            viewBox={[x - w / 2, y - h / 2, w, h].join(' ')}
            role="img"
            aria-label="Map of a sample staff around Los Angeles. Stripes show which disciplines cover each ZIP code. The list next to it has the same people."
            onPointerDown={(event) => {
              dragRef.current = {
                x: event.clientX,
                y: event.clientY,
                center: { x, y },
                moved: false,
              };
            }}
            onPointerMove={(event) => {
              const drag = dragRef.current;
              if (!drag) return;
              const [dx, dy] = [event.clientX - drag.x, event.clientY - drag.y];
              if (!drag.moved && Math.hypot(dx, dy) < STILL) return;
              if (!drag.moved) event.currentTarget.setPointerCapture(event.pointerId);
              drag.moved = true;
              setCenter({ x: drag.center.x - dx * pixel, y: drag.center.y - dy * pixel });
            }}
            onPointerUp={(event) => {
              const drag = dragRef.current;
              dragRef.current = null;
              const marker =
                event.target instanceof Element && event.target.closest('.map-marker');
              if (!drag || drag.moved || marker) return;
              const zip = nearestZip(pointAt(event));
              if (zip) setSelection({ kind: 'visit', at: zip, name: zip.zip });
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
          >
            <MapGround zones={zones} pixel={pixel} prefix={prefix} />
            {shields.map(([name, sx, sy, kind]) => (
              <g
                key={`${name}-${String(sx)}-${String(sy)}`}
                className="map-shield"
                data-kind={kind}
                transform={`translate(${String(sx)} ${String(sy)}) scale(${String(pixel)})`}
              >
                <rect
                  x={-7 - name.length * 3.5}
                  y={-9}
                  width={14 + name.length * 7}
                  height={18}
                  rx={4}
                />
                <text y={4.5}>{name}</text>
              </g>
            ))}
            {labels.map(([name, lx, ly]) => (
              <text
                key={name}
                className="map-label"
                transform={`translate(${String(lx)} ${String(ly)}) scale(${String(pixel)})`}
                y={5}
              >
                {name}
              </text>
            ))}
            {visit &&
              near.map(({ person }) => (
                <line
                  key={person.id}
                  className="staff-map__thread"
                  x1={visit.at.x}
                  y1={visit.at.y}
                  x2={person.x}
                  y2={person.y}
                />
              ))}
            {clusters.map((cluster) => {
              const [first] = cluster.members;
              return (
                <MapMarker
                  key={first?.id}
                  cluster={cluster}
                  pixel={pixel}
                  fresh={newest !== undefined && cluster.members.includes(newest)}
                  dimmed={
                    (focus && !cluster.members.includes(focus)) ??
                    (visit !== undefined &&
                      !cluster.members.some((member) =>
                        reach.some(({ person }) => person === member),
                      ))
                  }
                  onSelect={() => {
                    if (cluster.members.length === 1 && first) choosePerson(first);
                    else
                      setSelection({
                        kind: 'group',
                        ids: cluster.members.map(({ id }) => id),
                      });
                  }}
                />
              );
            })}
            {waiting.map(({ city, code: needs, at }) => (
              <g
                key={city}
                className="map-marker map-house"
                transform={`translate(${String(at.x)} ${String(at.y)}) scale(${String(pixel)})`}
                onClick={() => {
                  setSelection({ kind: 'visit', at, name: city, code: needs });
                }}
              >
                <circle className="map-house__pulse" r={17} />
                <circle r={17} />
                <path d="M-8.5-1 0-8l8.5 7M-6-2.5V8H6V-2.5M-2 8V2.5h4V8" />
                <text y={33}>
                  {needs} in {city}
                </text>
              </g>
            ))}
            {visit && !waiting.some(({ at }) => at === visit.at) && (
              <g
                className="map-marker map-house map-house--visit"
                transform={`translate(${String(visit.at.x)} ${String(visit.at.y)}) scale(${String(pixel)})`}
              >
                <circle r={17} />
                <path d="M-8.5-1 0-8l8.5 7M-6-2.5V8H6V-2.5M-2 8V2.5h4V8" />
              </g>
            )}
          </svg>
        )}
        <div className="staff-map__zoom">
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => {
              setZoom(Math.max(CLOSEST, pixel / ZOOM));
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 6v12M6 12h12" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => {
              setZoom(Math.min(widest, pixel * ZOOM));
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 12h12" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Back to the start"
            onClick={() => {
              setZoom(START);
              setCenter(HOME);
              setSelection(null);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20c4-4.2 6-7.3 6-10a6 6 0 0 0-12 0c0 2.7 2 5.8 6 10M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
            </svg>
          </button>
        </div>
        {newest && (
          <p key={newest.id} className="staff-map__joined" role="status">
            <span
              className={`staff-panel__face discipline--${newest.discipline.toLowerCase()}`}
            >
              {newest.discipline}
            </span>
            <span>
              <strong>{newest.name} joined</strong>
              Covers {newest.city} and {newest.miles} miles around
            </span>
          </p>
        )}
      </div>
      <StaffPanel
        {...panel}
        shown={selection && selection.kind !== 'visit' ? Infinity : FEW}
        chosen={focus?.id}
        onAll={(next) => {
          setSelection(
            visit ? { ...visit, code: next } : { kind: 'discipline', code: next },
          );
        }}
        onPerson={choosePerson}
        onReset={
          selection
            ? () => {
                setSelection(null);
              }
            : undefined
        }
      />
    </div>
  );
}
