import { MapGround } from '@/features/staff-map/MapGround';
import type { Discipline } from '@/features/staff-map/staff';
import { milesBetween, region, staff } from '@/features/staff-map/staff';

const WIDTH = 230;
const HEIGHT = 124;
const LABEL = 2.4;

/** El caso en pequeño: la casa del paciente y el terapeuta más cercano. */
export function CaseMap({
  zip,
  discipline,
  initials,
}: {
  zip: string;
  discipline: Discipline;
  initials: string;
}) {
  const home = region.zips.find((entry) => entry.zip === zip);
  if (!home) return null;
  const [near] = staff
    .filter(
      (person) => person.discipline === discipline && milesBetween(person, home) > 1,
    )
    .sort((a, b) => milesBetween(a, home) - milesBetween(b, home));
  if (!near) return null;
  const span = Math.max(
    Math.abs(near.x - home.x) / WIDTH,
    Math.abs(near.y - home.y) / HEIGHT,
  );
  const scale = Math.max(0.42, span * 2);
  const [width, height] = [WIDTH * scale, HEIGHT * scale];
  const [x, y] = [(home.x + near.x) / 2, (home.y + near.y) / 2];
  const at = (point: { x: number; y: number }) =>
    `translate(${String(point.x)} ${String(point.y)}) scale(${String(scale)})`;
  return (
    <svg
      className={`case-map discipline--${discipline.toLowerCase()}`}
      viewBox={[x - width / 2, y - height / 2, width, height].join(' ')}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Map with the patient and the ${discipline}`}
    >
      <MapGround zones={[]} pixel={scale / LABEL} prefix="case" />
      <path className="case-map__zone" d={home.d} />
      <line className="case-map__way" x1={near.x} y1={near.y} x2={home.x} y2={home.y} />
      <g className="case-map__home" transform={at(home)}>
        <circle r="11" />
        <path d="M-5 0 0-4.500 5 0M-3.500-1v5h7v-5" />
      </g>
      <g className="case-map__who" transform={at(near)}>
        <circle r="12" />
        <text y="3.500">{initials}</text>
      </g>
    </svg>
  );
}
