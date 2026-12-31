import type { OpenCase } from '@/features/live/simulation';

/** Casos inventados. Los puntos son el centro de una zona, no un domicilio. */
export const cases: readonly OpenCase[] = [
  {
    id: 'a',
    patient: 'E. Marchetti',
    place: 'Pasadena',
    discipline: 'PT',
    x: 1625,
    y: 789,
    accepts: 2,
  },
  {
    id: 'b',
    patient: 'V. Lindqvist',
    place: 'Long Beach',
    discipline: 'PTA',
    x: 1599,
    y: 1231,
    accepts: 1,
  },
  {
    id: 'c',
    patient: 'P. Achterberg',
    place: 'Glendale',
    discipline: 'OT',
    x: 1505,
    y: 767,
    accepts: 1,
  },
  {
    id: 'd',
    patient: 'C. Montclair',
    place: 'Carson',
    discipline: 'PTA',
    x: 1499,
    y: 1151,
    accepts: 2,
  },
  {
    id: 'e',
    patient: 'S. Beaumont',
    place: 'Fullerton',
    discipline: 'COTA',
    x: 1824,
    y: 1113,
    accepts: 0,
  },
];
