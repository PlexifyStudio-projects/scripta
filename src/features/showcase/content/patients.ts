import type { ShowcaseItem } from '@/features/showcase/showcase';

export const referral: readonly ShowcaseItem[] = [
  {
    name: 'The person',
    detail: 'Name, date of birth, address, phone and emergency contact.',
    peek: {
      kind: 'fields',
      title: 'Patient',
      rows: [
        ['Full name', 'Castell, Iris'],
        ['Date of birth', '08/19/1944'],
        ['Address', 'Sample St, Pasadena, CA'],
        ['Emergency contact', 'Daughter, Lena'],
      ],
    },
  },
  {
    name: 'The coverage',
    detail: 'Payor, physician, nurse manager and the agency that sent the patient.',
    peek: {
      kind: 'fields',
      title: 'Coverage',
      rows: [
        ['Payor', 'Medicare'],
        ['Physician', 'Dr. Sample'],
        ['Nurse manager', 'Paula Reyes, RN'],
        ['Agency', 'Sample Home Health'],
      ],
    },
  },
  {
    name: 'The reason',
    detail:
      'Diagnoses, prior level of function, homebound status and reasons for referral.',
    peek: {
      kind: 'fields',
      title: 'Reason for referral',
      rows: [
        ['Primary diagnosis', 'R26.2 Difficulty in walking'],
        ['Prior level of function', 'Walked alone with a cane'],
        ['Homebound', 'Yes, needs help to leave home'],
      ],
    },
  },
  {
    name: 'The team',
    detail: 'Disciplines, clinicians and approved visits. You can leave this for later.',
    peek: {
      kind: 'rows',
      title: 'Disciplines',
      rows: [
        ['PT', 'Pablo Lavoe and Joel Tran, PTA', '9 visits', 'info'],
        ['OT', 'Greta Fontaine', '4 visits', 'info'],
        ['ST', 'Choose a therapist', 'Later', 'wait'],
      ],
    },
  },
  {
    name: 'The duplicate',
    detail: 'Scripta points out a possible duplicate before you create the patient.',
    peek: {
      kind: 'notice',
      tone: 'wait',
      title: 'This patient may already exist',
      text: 'Castell, Iris, born 08/19/1944, was discharged on March 2. Open that chart or continue with a new one.',
      actions: ['Open the chart', 'Create anyway'],
    },
  },
];

export const chartTabs: readonly ShowcaseItem[] = [
  {
    name: 'General information',
    detail: 'Contacts, certification period, frequency and every visit at a glance.',
    peek: {
      kind: 'fields',
      title: 'Certification period',
      rows: [
        ['Start date', '12/04/2026'],
        ['End date', '02/01/2027'],
        ['PT frequency', '1w1 2w4'],
      ],
    },
  },
  {
    name: 'Medical information',
    detail: 'Physician, nurse, hospitalizations, diagnoses and history.',
    peek: {
      kind: 'rows',
      title: 'Diagnoses',
      rows: [
        ['R26.2', 'Difficulty in walking', 'Primary', 'info'],
        ['M17.12', 'Osteoarthritis, left knee'],
        ['I10', 'Hypertension'],
      ],
    },
  },
  {
    name: 'Medications',
    detail: 'Name, dose, route, frequency and purpose.',
    peek: {
      kind: 'rows',
      title: 'Medications',
      rows: [
        ['Lisinopril', '10 mg by mouth, once a day', 'Pressure'],
        ['Acetaminophen', '500 mg by mouth, as needed', 'Pain'],
        ['Metformin', '500 mg by mouth, twice a day', 'Glucose'],
      ],
    },
  },
  {
    name: 'Disciplines',
    detail:
      'PT, OT and ST side by side: therapist, assistant and visits approved, used and remaining.',
    peek: {
      kind: 'meter',
      title: 'Visits used',
      rows: [
        ['PT', 6 / 9, '6 of 9'],
        ['OT', 1 / 4, '1 of 4'],
        ['ST', 1, '2 of 2', 'wait'],
      ],
    },
  },
  {
    name: 'Schedule',
    detail: 'A list by month or a calendar by week.',
    peek: {
      kind: 'rows',
      title: 'This week',
      rows: [
        ['Tuesday 15, 2:10 pm', 'Follow up, Joel Tran', 'Completed', 'ok'],
        ['Thursday 17, 2:10 pm', 'Follow up, Joel Tran', 'Scheduled', 'info'],
      ],
    },
  },
  {
    name: 'Exercises',
    detail: 'The home program, ready to send.',
    peek: {
      kind: 'rows',
      title: 'Home program',
      rows: [
        ['Sit to stand', '10 repetitions', 'Twice a day'],
        ['Heel raises', '12 repetitions', 'Twice a day'],
        ['March in place', '1 minute', '3 times'],
      ],
    },
  },
  {
    name: 'Documents',
    detail: 'Everything filed by certification period.',
    peek: {
      kind: 'rows',
      title: 'Dec 4 to Feb 1',
      rows: [
        ['Facesheet', 'PDF, December 4'],
        ['History and physical', 'PDF, December 4'],
        ['Signed plan of care', 'PDF, December 11', 'Signed', 'ok'],
      ],
    },
  },
  {
    name: 'Orders and communication',
    detail: 'Orders, reports, notices and conferences, by author and date.',
    peek: {
      kind: 'rows',
      title: 'Orders',
      rows: [
        ['Therapy order', 'Pablo Lavoe, December 10', 'Filed', 'ok'],
        ['Case conference', 'Greta Fontaine, December 18', 'Filed', 'ok'],
      ],
    },
  },
];

export const periods: readonly ShowcaseItem[] = [
  {
    name: '60 days by default',
    detail: 'Set the start date and the end date fills itself in. You can change it.',
    peek: {
      kind: 'fields',
      title: 'New certification period',
      rows: [
        ['Start date', '12/04/2026'],
        ['End date, filled in for you', '02/01/2027'],
      ],
    },
  },
  {
    name: 'One after another',
    detail:
      'Open earlier periods to see their visits and documents, or add the next one.',
    peek: {
      kind: 'rows',
      title: 'Periods',
      rows: [
        ['Dec 4 to Feb 1', '6 of 9 visits', 'Current', 'info'],
        ['Oct 5 to Dec 3', '8 of 8 visits', 'Closed', 'ok'],
      ],
    },
  },
  {
    name: 'Your week',
    detail: 'Weeks can run Sunday to Saturday or Monday to Sunday.',
    peek: {
      kind: 'switches',
      title: 'Week starts on',
      rows: [
        ['Sunday', true],
        ['Monday', false],
      ],
    },
  },
];
