/** Una agencia inventada, el jueves 10 de diciembre de 2026 a las 10:10. */
export type Discipline = 'pt' | 'pta' | 'ot' | 'cota' | 'st';
export type VisitState = 'scheduled' | 'progress' | 'completed' | 'missed';

export interface Visit {
  id: string;
  patient: string;
  /** Hora decimal: 9.25 son las 9:15 */
  start: number;
  length: number;
  type: string;
  state: VisitState;
}

interface Clinician {
  name: string;
  code: Discipline;
  visits: readonly Visit[];
}

export const NOW = 10.17;
export const DAY = { from: 8, to: 15.25 } as const;
/** La visita que se firma en el teléfono de la portada */
export const SIGNED_VISIT = 'alvarado';

export const stateNames: Record<VisitState, string> = {
  scheduled: 'Scheduled',
  progress: 'In progress',
  completed: 'Completed',
  missed: 'Missed',
};

const visit = (
  id: string,
  patient: string,
  start: number,
  type: string,
  state: VisitState,
  length = 1,
): Visit => ({ id, patient, start, length, type, state });

export const clinicians: readonly Clinician[] = [
  {
    name: 'Lavoe, Pablo',
    code: 'pt',
    visits: [
      visit('petrov', 'Petrov, Anton', 8, 'Follow up', 'completed'),
      visit(SIGNED_VISIT, 'Alvarado, Rosalind', 9.25, 'Initial evaluation', 'progress'),
      visit('castellan', 'Castell, Iris', 11.5, 'Reassessment', 'scheduled'),
      visit('okonjo', 'Okonjo, Tobias', 14, 'Discharge', 'scheduled'),
    ],
  },
  {
    name: 'Tran, Joel',
    code: 'pta',
    visits: [
      visit('whitfield', 'Whitlow, June', 8.5, 'Follow up', 'completed'),
      visit('moreau', 'Moreau, Lucien', 10, 'Follow up', 'progress'),
      visit('achterberg', 'Ashdown, Pia', 13, 'Follow up', 'scheduled'),
    ],
  },
  {
    name: 'Fontaine, Greta',
    code: 'ot',
    visits: [
      visit('lindqvist', 'Linden, Vera', 9, 'Initial evaluation', 'completed'),
      visit('alvarado-ot', 'Alvarado, Rosalind', 12, 'Follow up', 'scheduled'),
      visit('montclair', 'Montrel, Celia', 14.25, 'Follow up', 'scheduled'),
    ],
  },
  {
    name: 'Bellweather, Noa',
    code: 'cota',
    visits: [
      visit('bexley', 'Bexley, Silas', 8.25, 'Follow up', 'missed'),
      visit('marchetti', 'Marlow, Elio', 11, 'Follow up', 'scheduled'),
      visit('sorel', 'Sorel, Matilde', 13.25, 'Follow up', 'scheduled'),
    ],
  },
  {
    name: 'Haddock, Sami',
    code: 'st',
    visits: [
      visit('vandermeer', 'Vandell, Otto', 9.5, 'Follow up', 'progress'),
      visit('quill', 'Quill, Hester', 12.5, 'Initial evaluation', 'scheduled'),
    ],
  },
];

interface Patient {
  name: string;
  agency: string;
  disciplines: readonly Discipline[];
  /** Fin del periodo de certificación y días que quedan */
  ends: string;
  left: number;
  used: number;
  approved: number;
}

export const CERTIFICATION_DAYS = 60;
const AGENCIES = [
  'Sample Home Health',
  'Example Home Care',
  'Demo Health at Home',
] as const;

export const patients: readonly Patient[] = [
  {
    name: 'Alvarado, Rosalind',
    agency: AGENCIES[0],
    disciplines: ['pt', 'pta', 'ot'],
    ends: 'Feb 1',
    left: 53,
    used: 1,
    approved: 9,
  },
  {
    name: 'Moreau, Lucien',
    agency: AGENCIES[1],
    disciplines: ['pt', 'pta'],
    ends: 'Dec 14',
    left: 4,
    used: 11,
    approved: 12,
  },
  {
    name: 'Whitlow, June',
    agency: AGENCIES[0],
    disciplines: ['pta'],
    ends: 'Dec 19',
    left: 9,
    used: 8,
    approved: 9,
  },
  {
    name: 'Linden, Vera',
    agency: AGENCIES[2],
    disciplines: ['ot', 'cota'],
    ends: 'Jan 3',
    left: 24,
    used: 6,
    approved: 10,
  },
  {
    name: 'Ashdown, Pia',
    agency: AGENCIES[0],
    disciplines: ['pt', 'pta'],
    ends: 'Jan 17',
    left: 38,
    used: 4,
    approved: 9,
  },
  {
    name: 'Vandell, Otto',
    agency: AGENCIES[1],
    disciplines: ['st'],
    ends: 'Jan 24',
    left: 45,
    used: 3,
    approved: 8,
  },
];

export const notesToSign = [
  {
    id: 'whitfield',
    patient: 'Whitlow, June',
    by: 'Tran, Joel',
    code: 'pta',
    date: 'Dec 10',
    text: 'Walked 120 feet with a front-wheel walker and standby assistance. Climbed four steps holding the rail. Knee pain went from 4 to 2 after exercise.',
  },
  {
    id: 'moreau',
    patient: 'Moreau, Lucien',
    by: 'Tran, Joel',
    code: 'pta',
    date: 'Dec 8',
    text: 'Stood from the chair five times without using his arms. Practised turning in the kitchen with a cane. No loss of balance.',
  },
  {
    id: 'lindqvist',
    patient: 'Linden, Vera',
    by: 'Bellweather, Noa',
    code: 'cota',
    date: 'Dec 8',
    text: 'Dressed her upper body on her own and needed help with socks. Used the reacher correctly in three of four tries.',
  },
] as const;

export const staff = [
  { name: 'Tran, Joel', code: 'pta', visits: 46, patients: 14 },
  { name: 'Lavoe, Pablo', code: 'pt', visits: 38, patients: 17 },
  { name: 'Fontaine, Greta', code: 'ot', visits: 31, patients: 12 },
  { name: 'Bellweather, Noa', code: 'cota', visits: 27, patients: 9 },
  { name: 'Haddock, Sami', code: 'st', visits: 19, patients: 8 },
] as const;

/** Lo que debe cada agencia, por antigüedad en días: 0–30, 31–60 y 61–90 */
export const balances = [
  { agency: AGENCIES[0], owed: [9640, 0, 0], status: 'On time' },
  { agency: AGENCIES[1], owed: [6180, 2160, 0], status: 'Follow up needed' },
  { agency: AGENCIES[2], owed: [2600, 2000, 1240], status: 'Action required' },
] as const;
export const ages = ['0–30 days', '31–60 days', '61–90 days'] as const;

/** Campos que Scripta lee del documento de admisión */
export const facesheet = [
  { field: 'Patient', value: 'Castell, Iris' },
  { field: 'Date of birth', value: 'August 19, 1944' },
  { field: 'Payor', value: 'Medicare' },
  { field: 'Physician', value: 'Dr. Sample' },
  { field: 'Diagnosis', value: 'R26.2 Difficulty in walking' },
  { field: 'Disciplines', value: 'PT, OT' },
] as const;

export const clock = (time: number): string => {
  const hour = Math.floor(time);
  const minutes = Math.round((time - hour) * 60);
  return `${String(((hour + 11) % 12) + 1)}:${String(minutes).padStart(2, '0')}`;
};
export const surname = (name: string): string => name.split(',')[0] ?? name;
/** Tarifa inventada por visita */
export const PAY_PER_VISIT = 65;
export const money = (amount: number): string => `$${amount.toLocaleString('en-US')}`;
