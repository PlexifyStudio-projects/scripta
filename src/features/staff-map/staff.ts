import peopleData from '@/features/staff-map/people.json';
import regionData from '@/features/staff-map/region.json';

export const disciplines = ['PT', 'PTA', 'OT', 'COTA', 'ST'] as const;
export type Discipline = (typeof disciplines)[number];

export interface Point {
  x: number;
  y: number;
}
export interface Person extends Point {
  id: number;
  name: string;
  discipline: Discipline;
  /** Millas que acepta conducir */
  miles: number;
  away: boolean;
  city: string;
}
export interface Zip extends Point {
  zip: string;
  d: string;
}
export interface Cluster extends Point {
  members: readonly Person[];
}

type Place = readonly [name: string, x: number, y: number, weight: number];

/** Formas de la Oficina del Censo de EE. UU.; se generan con tools/build_map.py. */
export const region = regionData as unknown as {
  width: number;
  height: number;
  mile: number;
  land: string;
  parks: string;
  airports: string;
  roads: string;
  zips: readonly Zip[];
  cities: readonly Place[];
  routes: readonly Place[];
};

/** Personas inventadas. No usar nunca nombres de terapeutas reales. */
export const staff: readonly Person[] = (
  peopleData as [string, Discipline, number, number, number, 0 | 1, string][]
).map(([name, discipline, x, y, miles, away, city], id) => ({
  id,
  name,
  discipline,
  x,
  y,
  miles,
  away: away === 1,
  city,
}));

export const initials = (name: string): string => name.replace(/[^A-Z]/g, '').slice(0, 2);

export const milesBetween = (a: Point, b: Point): number =>
  Math.hypot(a.x - b.x, a.y - b.y) / region.mile;

/** Quién llega a un punto, del más cercano al más lejano. */
export function whoReaches(point: Point, people: readonly Person[]) {
  return people
    .map((person) => ({ person, miles: milesBetween(person, point) }))
    .filter(({ person, miles }) => !person.away && miles <= person.miles)
    .sort((a, b) => a.miles - b.miles);
}

export function nearestZip(point: Point): Zip | undefined {
  let nearest: Zip | undefined;
  let shortest = Infinity;
  for (const zip of region.zips) {
    const distance = Math.hypot(zip.x - point.x, zip.y - point.y);
    if (distance < shortest) {
      shortest = distance;
      nearest = zip;
    }
  }
  return nearest;
}

export interface Zone {
  key: string;
  codes: readonly Discipline[];
  opacity: number;
  d: string;
}

/** Más color, más gente: con una disciplina el tinte es liso; con varias, a franjas. */
const opacityOf = (codes: number, people: number): number => {
  if (codes === 1) return people < 2 ? 0.17 : people < 4 ? 0.3 : 0.45;
  return people < 4 ? 0.2 : people < 9 ? 0.3 : 0.42;
};

/** Códigos postales cubiertos, reunidos por aspecto para dibujar pocos trazos. */
export function coveredZones(people: readonly Person[]): Zone[] {
  const zones = new Map<string, { codes: Discipline[]; opacity: number; d: string[] }>();
  for (const zip of region.zips) {
    const reach = people.filter((p) => !p.away && milesBetween(p, zip) <= p.miles);
    if (reach.length === 0) continue;
    const codes = disciplines.filter((code) =>
      reach.some(({ discipline }) => discipline === code),
    );
    const opacity = opacityOf(codes.length, reach.length);
    const key = `${codes.join('-')}_${String(opacity)}`;
    const zone = zones.get(key) ?? { codes, opacity, d: [] };
    zone.d.push(zip.d);
    zones.set(key, zone);
  }
  return [...zones].map(([key, { codes, opacity, d }]) => ({
    key,
    codes,
    opacity,
    d: d.join(''),
  }));
}

/** Junta a quienes quedarían encima unos de otros a esta distancia. */
export function clusterPeople(people: readonly Person[], distance: number): Cluster[] {
  let clusters: Cluster[] = people.map((person) => ({
    x: person.x,
    y: person.y,
    members: [person],
  }));
  // Al juntarse, el centro se corre y puede pisar a otro: se repite hasta que no.
  for (let merged = true; merged;) {
    merged = false;
    const next: Cluster[] = [];
    for (const cluster of clusters) {
      const index = next.findIndex(
        (other) => Math.hypot(other.x - cluster.x, other.y - cluster.y) < distance,
      );
      const near = next[index];
      if (!near) {
        next.push(cluster);
        continue;
      }
      const members = [...near.members, ...cluster.members];
      const share = cluster.members.length / members.length;
      next[index] = {
        x: near.x + (cluster.x - near.x) * share,
        y: near.y + (cluster.y - near.y) * share,
        members,
      };
      merged = true;
    }
    clusters = next;
  }
  return clusters;
}

/** Coloca los rótulos que caben sin tapar nada, por orden de importancia. */
export function placeLabels(
  places: readonly Place[],
  taken: readonly Point[],
  pixel: number,
  sizeOf: (name: string) => readonly [width: number, height: number],
): Place[] {
  const boxes = taken.map(({ x, y }) => ({ x, y, w: 40 * pixel, h: 40 * pixel }));
  return places.filter(([name, x, y]) => {
    const [width, height] = sizeOf(name);
    const box = { x, y, w: width * pixel, h: height * pixel };
    const free = boxes.every(
      (other) =>
        Math.abs(other.x - x) * 2 > other.w + box.w ||
        Math.abs(other.y - y) * 2 > other.h + box.h,
    );
    if (free) boxes.push(box);
    return free;
  });
}

/** Aparta los grupos que taparían un punto fijo, sin alejarlos más de lo justo. */
export function makeRoom(
  clusters: readonly Cluster[],
  fixed: readonly Point[],
  distance: number,
): Cluster[] {
  return clusters.map((cluster) => {
    const near = fixed.find(
      (point) => Math.hypot(point.x - cluster.x, point.y - cluster.y) < distance,
    );
    if (!near) return cluster;
    const [dx, dy] = [cluster.x - near.x, cluster.y - near.y];
    const length = Math.hypot(dx, dy) || 1;
    // Hacia arriba, porque el nombre del punto va debajo.
    const up = -Math.abs(dy || 1);
    return {
      ...cluster,
      x: near.x + (dx / length) * distance,
      y: near.y + (up / length) * distance,
    };
  });
}
