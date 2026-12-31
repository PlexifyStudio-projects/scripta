import type { ShowcaseItem } from '@/features/showcase/showcase';

export const filing: readonly ShowcaseItem[] = [
  {
    name: 'Therapy orders',
    detail:
      'Frequency changes, equipment and other instructions for the physician to sign.',
    peek: {
      kind: 'paper',
      title: 'Therapy order',
      text: 'Change PT frequency to 3w2. Front-wheel walker for home use.',
      signer: 'Pablo Lavoe, PT',
    },
  },
  {
    name: 'Communication reports',
    detail: 'What was said about the patient, to whom and when.',
    peek: {
      kind: 'fields',
      title: 'Communication report',
      rows: [
        ['Spoke with', 'Dr. Sample, by phone'],
        ['About', 'Knee pain after activity'],
        ['When', 'December 10, 11:20 am'],
      ],
    },
  },
  {
    name: 'Case conferences',
    detail: 'What the team discussed and decided.',
    peek: {
      kind: 'rows',
      title: 'Case conference, December 18',
      rows: [
        ['Pablo Lavoe, PT', 'Start stairs next week'],
        ['Greta Fontaine, OT', 'Shower chair in place'],
        ['Decision', 'One shared goal: the front steps', 'Agreed', 'ok'],
      ],
    },
  },
  {
    name: 'Missed visits',
    detail: 'Give the reason and Scripta files the record.',
    peek: {
      kind: 'fields',
      title: 'Missed visit, December 17',
      rows: [
        ['Reason', 'Patient not home'],
        ['Physician notified', 'Yes'],
      ],
    },
  },
  {
    name: 'NOMNC',
    detail: 'The notice of Medicare non-coverage, when covered care is ending.',
    peek: {
      kind: 'paper',
      title: 'Notice of Medicare Non-Coverage',
      text: 'Your covered therapy ends on January 7, 2027.',
      signer: 'Patient’s signature',
    },
  },
  {
    name: 'HHCCN',
    detail: 'The change of care notice, when care is reduced or stopped.',
    peek: {
      kind: 'paper',
      title: 'Change of Care Notice',
      text: 'From January 4, therapy goes from two visits a week to one.',
      signer: 'Patient’s signature',
    },
  },
];

export const homeProgram: readonly ShowcaseItem[] = [
  {
    name: 'Pick, dose and send',
    detail:
      'Search the library by name, body part or category. Set repetitions, sets, hold time and days, then send it by email or as a PDF.',
    peek: {
      kind: 'fields',
      title: 'Sit to stand',
      rows: [
        ['Sets and repetitions', '2 sets of 10'],
        ['Hold', '3 seconds'],
        ['How often', 'Twice a day, 5 days a week'],
      ],
    },
  },
  {
    name: 'Locked once filed',
    detail: 'Only an administrator can change a filed record.',
    peek: {
      kind: 'paper',
      title: 'Therapy order',
      text: 'Filed December 10, 11:32 am.',
      stamp: 'Locked',
    },
  },
  {
    name: 'Open to fix one mistake',
    detail:
      'An administrator can return a single record to its author. It locks again when the correction is saved.',
    peek: {
      kind: 'rows',
      title: 'Therapy order',
      rows: [
        ['Returned to Pablo Lavoe', 'Correct the date', 'Open', 'wait'],
        ['Correction saved', '10 minutes later', 'Locked', 'ok'],
      ],
    },
  },
];
