/** Registros inventados de una paciente inventada. */
export const medical = {
  contacts: [
    ['Physician', 'Dr. Sample'],
    ['Nurse case manager', 'Lane, Ivy'],
    ['Last hospital stay', 'Nov 21 to Nov 27, 2026'],
  ],
  diagnoses: [
    ['R26.2', 'Difficulty in walking'],
    ['M17.12', 'Osteoarthritis, left knee'],
    ['M62.81', 'Muscle weakness'],
  ],
  medications: [
    ['Acetaminophen 500 mg', 'By mouth, as needed, for knee pain'],
    ['Lisinopril 10 mg', 'By mouth, every morning, for blood pressure'],
  ],
} as const;

export const additional = [
  [
    'Prior level of function',
    'Walked at home without a device and climbed the two front steps alone.',
  ],
  ['Homebound status', 'Needs a walker and one person to leave home.'],
  ['Reason for referral', 'Weakness and unsteady walking after a hospital stay.'],
] as const;

export const exercises = [
  ['Sit to stand', '10 repetitions', 'Twice a day'],
  ['Heel raises at the counter', '12 repetitions', 'Twice a day'],
  ['March in place', '1 minute', 'Three times a day'],
  ['Knee straightening, seated', '10 each side', 'Twice a day'],
] as const;

export const documents = [
  ['Facesheet.pdf', 'Referral', 'Dec 4'],
  ['Medical history.pdf', 'Referral', 'Dec 4'],
  ['PT initial evaluation', 'Signed note', 'Dec 10'],
  ['Follow up', 'Signed note', 'Dec 17'],
] as const;

export const orders = [
  ['Therapy order', 'PT 1w1 2w4', 'Lavoe, Pablo', 'Dec 10'],
  ['Communication report', 'Physician told about knee pain', 'Lavoe, Pablo', 'Dec 10'],
  ['Case conference', 'PT and OT agreed on the stair goal', 'Fontaine, Greta', 'Dec 18'],
] as const;
