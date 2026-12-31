/** Un valor leído del documento. `true` si no se leía bien y hay que comprobarlo */
type Value = readonly [value: string, verify?: boolean];
export type FieldName =
  | 'first'
  | 'last'
  | 'birth'
  | 'address'
  | 'phone'
  | 'contact'
  | 'payor'
  | 'start'
  | 'end'
  | 'physician'
  | 'agency'
  | 'nurse'
  | 'diagnosis'
  | 'pmh';
type Fields = Partial<Record<FieldName, Value>>;
type Options = readonly (readonly [label: string, chosen: boolean])[];

/** Lo que la IA lee del facesheet de muestra. Todo es inventado salvo el nombre y la fecha
 * de nacimiento, que puso el dueño del proyecto. */
export const facesheet: Fields = {
  first: ['Luis'],
  last: ['Nava'],
  birth: ['04/09/2004'],
  address: ['120 Sample Ave, Long Beach, CA 90802'],
  phone: ['(555) 555-0142', true],
  contact: ['Elena Sample, (555) 555-0177'],
  payor: ['PPO'],
  start: ['12/10/2026'],
  end: ['02/07/2027'],
  physician: ['Dr. Sample'],
  agency: ['Harbor Home Health'],
  nurse: ['Nadia Sample, RN'],
  diagnosis: ['Left ankle fracture, after surgery on 11/28/2026'],
};
/** Lo que añade el historial médico */
export const history: Fields = {
  pmh: ['Asthma since 2015, right knee ACL repair in 2023, left ankle fracture in 2026'],
};
/** La vida del paciente en orden, y de qué documento sale cada cosa */
export const timeline: readonly (readonly [
  source: 'facesheet' | 'history',
  when: string,
  what: string,
])[] = [
  ['facesheet', 'April 9, 2004', 'Luis is born'],
  ['history', '2015', 'Asthma. Inhaler when needed'],
  ['history', '2023', 'Right knee, ACL repair'],
  ['history', 'Nov 28, 2026', 'Left ankle fracture and surgery'],
  ['facesheet', 'Dec 10, 2026', 'Therapy at home: 8 PT visits, 4 OT'],
];
export const homebound: Options = [
  ['Needs assistance for all activities', false],
  ['Residual weakness', true],
  ['Requires assistance to ambulate', true],
  ['Unable to safely leave home unassisted', true],
  ['Requires taxing effort to leave home', false],
  ['Dependent upon adaptive device(s)', false],
];
export const reasons: Options = [
  ['Decreased strength / balance', true],
  ['Decreased gait ability', true],
  ['ADLs', false],
  ['Orthopedic operation', true],
  ['Neurological / cognitive', false],
  ['Wheelchair evaluation', false],
];
/** Cada terapia, las visitas aprobadas, y quién puede darla: siglas, título y elegido */
export const therapies: readonly (readonly [
  key: 'pt' | 'ot' | 'st',
  name: string,
  visits: number,
  roles: readonly (readonly [code: string, title: string, chosen?: string])[],
])[] = [
  [
    'pt',
    'Physical Therapy',
    8,
    [
      ['PT', 'Physical Therapist', 'Lavoe, Pablo'],
      ['PTA', 'Physical Therapist Assistant'],
    ],
  ],
  [
    'ot',
    'Occupational Therapy',
    4,
    [
      ['OT', 'Occupational Therapist', 'Demo, Joel'],
      ['COTA', 'Occupational Therapy Assistant'],
    ],
  ],
  [
    'st',
    'Speech Therapy',
    0,
    [
      ['ST', 'Speech Therapist'],
      ['STA', 'Speech Therapist Assistant'],
    ],
  ],
];
