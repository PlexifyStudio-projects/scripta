import type { Handoff } from '@/features/ops/handoff';

export type CaseStatus = 'new' | 'agency' | 'accepted' | 'assistant' | 'done';
export type CellTone = 'yes' | 'asking' | 'needed';
/** Los estados que piden algo, con su nombre */
export const statuses = [
  ['new', 'New'],
  ['agency', 'Agency'],
  ['accepted', 'Accepted'],
  ['assistant', 'Assistant'],
] as const;
/** Quién, en qué punto está y a cuántas personas más se preguntó */
export type Cell = readonly [tone: CellTone, name?: string, more?: number];

export interface CaseRow {
  patient: string;
  place: string;
  status: CaseStatus;
  /** PT, PTA, OT, COTA y ST */
  cells: readonly (Cell | null)[];
  note: string;
  agency: string;
  /** A qué hora entró */
  at: string;
  urgent?: boolean;
  /** Quiénes dijeron que no */
  no?: readonly string[];
  hold?: string;
}

export interface SheetDay {
  /** Por ejemplo, `Mon 14` */
  day: string;
  rows: readonly CaseRow[];
}

const zips: Record<string, string> = {
  Pasadena: '91101',
  'Long Beach': '90802',
  Burbank: '91502',
  Norwalk: '90650',
  Torrance: '90501',
  Pomona: '91766',
  Glendale: '91204',
  Whittier: '90601',
  'Santa Monica': '90401',
  Altadena: '91001',
};
/** El código postal con el que se busca en el mapa */
export const zipOf = (place: string) => zips[place] ?? '90012';

export const disciplines = ['PT', 'PTA', 'OT', 'COTA', 'ST'] as const;

const needed: Cell = ['needed'];
const yes = (name: string): Cell => ['yes', name];
const asking = (name: string, more = 0): Cell => ['asking', name, more];

/** Casos inventados. */
export const today: readonly CaseRow[] = [
  {
    patient: 'Marchetti, Elio',
    place: 'Pasadena',
    status: 'new',
    cells: [asking('Vera T', 2), needed, null, null, null],
    note: 'Prefers mornings',
    agency: 'Harbor Home Health',
    at: '8:00 am',
    urgent: true,
    no: ['Otto R', 'Mila S'],
  },
  {
    patient: 'Lindqvist, Vera',
    place: 'Long Beach',
    status: 'new',
    cells: [asking('Nico D'), null, yes('Rosa K'), null, null],
    note: 'Speaks Spanish',
    agency: 'Alder Home Care',
    at: '8:17 am',
  },
  {
    patient: 'Oduya, Ruth',
    place: 'Burbank',
    status: 'assistant',
    cells: [yes('Greta F'), asking('Leon P', 1), null, null, null],
    note: '2w4',
    agency: 'Brightwell at Home',
    at: '8:34 am',
    no: ['Hugo V'],
  },
  {
    patient: 'Achterberg, Paul',
    place: 'Norwalk',
    status: 'agency',
    cells: [yes('Ada M'), yes('Felix S'), null, null, yes('Ines V')],
    note: 'Evaluation sent',
    agency: 'Harbor Home Health',
    at: '9:11 am',
  },
  {
    patient: 'Bellamy, Theo',
    place: 'Torrance',
    status: 'accepted',
    cells: [yes('Nora G'), null, yes('Joel T'), null, null],
    note: 'Gate code on file',
    agency: 'Alder Home Care',
    at: '9:28 am',
  },
  {
    patient: 'Montclair, Cora',
    place: 'Pomona',
    status: 'assistant',
    cells: [yes('Iris G'), needed, null, null, null],
    note: 'Leon is sick today',
    agency: 'Brightwell at Home',
    at: '9:51 am',
    urgent: true,
    no: ['Leon P'],
  },
  {
    patient: 'Beaumont, Saul',
    place: 'Glendale',
    status: 'new',
    cells: [asking('Pablo L', 1), null, needed, null, null],
    note: 'After 11',
    agency: 'Harbor Home Health',
    at: '10:06 am',
    no: ['Tess W'],
  },
  {
    patient: 'Farrow, Lena',
    place: 'Whittier',
    status: 'done',
    cells: [yes('Ada M'), yes('Kira B'), yes('Zoe A'), null, null],
    note: '',
    agency: 'Alder Home Care',
    at: '7:42 am',
  },
  {
    patient: 'Quill, Amos',
    place: 'Santa Monica',
    status: 'agency',
    cells: [null, null, yes('Rosa K'), yes('Dina L'), null],
    note: 'Second floor',
    agency: 'Brightwell at Home',
    at: '7:30 am',
    hold: 'Until Dec 18',
  },
  {
    patient: 'Sorel, Judith',
    place: 'Altadena',
    status: 'done',
    cells: [yes('Nora G'), null, null, null, yes('Ines V')],
    note: '1w6',
    agency: 'Harbor Home Health',
    at: '7:15 am',
  },
];

const last = ['Aldana', 'Brandt', 'Corvin', 'Duarte', 'Ekholm', 'Fabre', 'Galván', 'Hartig', 'Ibsen', 'Jansen', 'Kovač']; // prettier-ignore
const first = ['Mira', 'Otis', 'Paula', 'Reuben', 'Selma', 'Tobias', 'Una'];
const cities = ['Pasadena', 'Burbank', 'Torrance', 'Whittier', 'Norwalk', 'Glendale'];
const notes = [
  '',
  '2w4',
  'Has a small dog',
  'Call before',
  '1w6',
  'Ground floor',
  'After 1',
];
const agencies = ['Harbor Home Health', 'Alder Home Care', 'Brightwell at Home'];
const pastStatuses: readonly CaseStatus[] = [
  'done',
  'accepted',
  'done',
  'agency',
  'done',
];
const pick = <Item>(list: readonly Item[], index: number) =>
  list[index % list.length] as Item;

/** Un paciente de un día anterior: ya con terapeuta. Sale siempre igual. */
const past = (index: number): CaseRow => ({
  patient: `${pick(last, index)}, ${pick(first, index)}`,
  place: pick(cities, index * 5 + 1),
  status: pick(pastStatuses, index),
  cells: [
    yes(pick(['Ada M', 'Greta F', 'Nora G', 'Iris G'], index)),
    index % 3 ? null : yes(pick(['Kira B', 'Felix S'], index)),
    index % 4 === 1 ? yes(pick(['Rosa K', 'Joel T', 'Zoe A'], index)) : null,
    index % 7 === 2 ? yes('Dina L') : null,
    index % 6 === 4 ? yes('Ines V') : null,
  ],
  note: pick(notes, index),
  agency: pick(agencies, index),
  at: `${String(8 + (index % 4))}:${String(10 + ((index * 7) % 50))} am`,
});
const before = [
  ['Tue 8', 11],
  ['Wed 9', 12],
  ['Thu 10', 9],
  ['Fri 11', 13],
  ['Sat 12', 3],
  ['Sun 13', 2],
] as const;

/** Los últimos siete días. El último es hoy. */
export const week: readonly SheetDay[] = [
  ...before.map(([day, count], index) => {
    const start = before.slice(0, index).reduce((sum, [, many]) => sum + many, 0);
    return { day, rows: Array.from({ length: count }, (_, row) => past(start + row)) };
  }),
  { day: 'Mon 14', rows: today },
];

/** El que se añade a mano con «New patient»: el mismo del alta de la aplicación. */
export const newcomer: CaseRow = {
  patient: 'Nava, Luis',
  place: 'Long Beach',
  status: 'new',
  cells: [asking('Pablo L', 2), null, null, null, null],
  note: 'From the facesheet',
  agency: 'Harbor Home Health',
  at: '10:10 am',
};

export const HANDOFF_PATIENT = 'Montclair, Cora';

const handoffCell: Partial<Record<Handoff, Cell>> = {
  asked: asking('Kira B', 1),
  accepted: yes('Kira B'),
};

/** La hoja del día, con lo que ScriptaAI lleva hecho. */
export function sheetAt(handoff: Handoff): readonly CaseRow[] {
  const cell = handoffCell[handoff];
  if (!cell) return today;
  return today.map((row) =>
    row.patient === HANDOFF_PATIENT
      ? {
          ...row,
          status: handoff === 'accepted' ? 'accepted' : row.status,
          cells: row.cells.map((old, index) => (index === 1 ? cell : old)),
        }
      : row,
  );
}
