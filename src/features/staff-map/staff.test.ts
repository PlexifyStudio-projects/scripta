import { describe, expect, it } from 'vitest';
import {
  clusterPeople,
  coveredZones,
  milesBetween,
  nearestZip,
  placeLabels,
  region,
  staff,
  whoReaches,
} from '@/features/staff-map/staff';

const available = staff.filter(({ away }) => !away);

describe('mapa del equipo', () => {
  it('quien llega está disponible, dentro de sus millas y por orden', () => {
    const [zip] = region.zips;
    const point = staff[0] ?? zip;
    if (!point) throw new Error('Sin datos');
    const reach = whoReaches(point, staff);
    expect(reach.length).toBeGreaterThan(0);
    expect(
      reach.every(({ person, miles }) => !person.away && miles <= person.miles),
    ).toBe(true);
    expect(reach.map(({ miles }) => miles)).toEqual(
      reach.map(({ miles }) => miles).sort((a, b) => a - b),
    );
  });

  it('agrupa sin perder a nadie y sin que dos grupos se pisen', () => {
    const clusters = clusterPeople(available, 70);
    expect(clusters.flatMap(({ members }) => members)).toHaveLength(available.length);
    clusters.forEach((a, i) => {
      clusters.slice(i + 1).forEach((b) => {
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(70);
      });
    });
  });

  it('cada zona dice qué disciplinas la cubren', () => {
    const zones = coveredZones(available);
    expect(zones.length).toBeGreaterThan(5);
    expect(zones.every(({ codes }) => codes.length > 0)).toBe(true);
    expect(coveredZones([])).toEqual([]);
  });

  it('encuentra el código postal que se toca', () => {
    const zip = region.zips[40];
    if (!zip) throw new Error('Sin datos');
    expect(nearestZip(zip)?.zip).toBe(zip.zip);
    expect(milesBetween(zip, zip)).toBe(0);
  });

  it('un rótulo no tapa a otro', () => {
    const labels = placeLabels(
      [
        ['Uno', 100, 100, 1],
        ['Encima', 105, 100, 1],
        ['Lejos', 900, 900, 1],
      ],
      [],
      1,
      () => [60, 20],
    );
    expect(labels.map(([name]) => name)).toEqual(['Uno', 'Lejos']);
  });
});
