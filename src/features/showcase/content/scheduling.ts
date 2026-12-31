import type { ShowcaseItem } from '@/features/showcase/showcase';

export const warnings: readonly ShowcaseItem[] = [
  {
    name: 'The week is full',
    detail:
      'Scripta tells you when a visit goes over the weekly frequency. You can allow exceptions for each therapist.',
    peek: {
      kind: 'notice',
      tone: 'wait',
      title: 'This week already has 2 visits',
      text: 'The plan is 2w4. A third visit on Friday, December 18 goes over the frequency.',
      actions: ['Choose another day', 'Allow this one'],
    },
  },
  {
    name: 'Approved visits are running out',
    detail: 'Approved, used and remaining visits are counted for each discipline.',
    peek: {
      kind: 'meter',
      title: 'Approved visits',
      rows: [
        ['PT', 8 / 9, '1 left', 'stop'],
        ['OT', 2 / 4, '2 left'],
        ['ST', 0.25, '3 left'],
      ],
    },
  },
  {
    name: 'Outside the period',
    detail: 'Visits are dated inside the current certification period.',
    peek: {
      kind: 'notice',
      tone: 'stop',
      title: 'February 4 is outside the period',
      text: 'The current certification runs from December 4 to February 1.',
      actions: ['Pick a date', 'Add a period'],
    },
  },
  {
    name: 'The right visit for each license',
    detail:
      'Assistants can schedule follow ups. Evaluations and discharges stay with the therapist.',
    peek: {
      kind: 'rows',
      title: 'Joel Tran, PTA',
      rows: [
        ['Follow up', 'Can schedule it', 'Allowed', 'ok'],
        ['Evaluation', 'Goes to Pablo Lavoe, PT', 'Therapist', 'info'],
        ['Discharge', 'Goes to Pablo Lavoe, PT', 'Therapist', 'info'],
      ],
    },
  },
];

export const changes: readonly ShowcaseItem[] = [
  {
    name: 'Orders and calendar stay in step',
    detail:
      'A frequency written on a therapy order updates the visits, and the other way around. You can turn this off.',
    peek: {
      kind: 'rows',
      title: 'Therapy order, December 18',
      rows: [
        ['Frequency changed', 'From 2w4 to 3w2', 'Filed', 'ok'],
        ['Calendar', '2 visits added', 'Updated', 'ok'],
      ],
    },
  },
  {
    name: 'Limit a caseload',
    detail:
      'Set the most active patients a therapist can have, and see who is close to it.',
    peek: {
      kind: 'meter',
      title: 'Active patients',
      rows: [
        ['Joel Tran', 14 / 15, '14 of 15', 'stop'],
        ['Pablo Lavoe', 11 / 18, '11 of 18'],
        ['Greta Fontaine', 6 / 12, '6 of 12'],
      ],
    },
  },
  {
    name: 'Move visits between periods',
    detail:
      'Shift finished visits to the period before or after, each with its new date.',
    peek: {
      kind: 'rows',
      title: 'Move 2 visits',
      rows: [
        ['January 30', 'Follow up', 'To Feb 2', 'info'],
        ['January 31', 'Follow up', 'To Feb 4', 'info'],
      ],
    },
  },
  {
    name: 'Bring back a deleted visit',
    detail: 'Administrators can restore visits removed by mistake.',
    peek: {
      kind: 'notice',
      tone: 'info',
      title: 'Follow up, December 22',
      text: 'Deleted by Renata Vale today at 9:42 am.',
      actions: ['Restore the visit'],
    },
  },
];
