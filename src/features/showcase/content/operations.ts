import { pages } from '@/config/pages';
import type { ShowcaseItem } from '@/features/showcase/showcase';

export const tools: readonly ShowcaseItem[] = [
  {
    name: 'Coverage map',
    to: pages.opsMap.path,
    detail: 'See who can go to a patient, how far they are and who is available today.',
    peek: {
      kind: 'rows',
      title: 'PT in Pasadena',
      rows: [
        ['Marco P.', 'Under 1 mile', 'Can go', 'ok'],
        ['Nora G.', '1 mile', 'Can go', 'ok'],
        ['Vera T.', '3 miles', 'Away', 'wait'],
      ],
    },
  },
  {
    name: 'Staffing',
    to: pages.opsStaffing.path,
    detail: 'Every open case on one board, and an assistant that texts your therapists.',
    peek: {
      kind: 'chat',
      title: 'Vera T., PT',
      rows: [
        ['out', 'New PT patient in Pasadena, twice a week. Can you take it?'],
        ['in', 'Yes, I can take it.'],
      ],
    },
  },
  {
    name: 'Restaffing and time off',
    to: pages.opsRestaff.path,
    detail: 'Cover a patient fast when a therapist is sick, on vacation or full.',
    peek: {
      kind: 'rows',
      title: 'Joel is away',
      rows: [
        ['P. Achterberg', 'Kira B.', 'Covered', 'ok'],
        ['S. Beaumont', 'Asking 3', 'Asking', 'wait'],
      ],
    },
  },
  {
    name: 'Messages',
    to: pages.opsMessages.path,
    detail: 'Texts, group chats, calls and email, with rules that send the routine ones.',
    peek: {
      kind: 'switches',
      title: 'Rules',
      rows: [
        ['Remind the visit the day before', true],
        ['Welcome new therapists', true],
        ['Ask for expiring documents', false],
      ],
    },
  },
  {
    name: 'Agencies and reports',
    to: pages.opsReports.path,
    detail: 'How fast you cover cases, and where to hire next.',
    peek: {
      kind: 'meter',
      title: 'Cases waiting',
      rows: [
        ['Santa Monica', 1, '9', 'stop'],
        ['Pomona', 0.9, '9', 'stop'],
        ['Torrance', 0.44, '4', 'wait'],
      ],
    },
  },
];

export const onTheMap: readonly ShowcaseItem[] = [
  {
    name: 'Patients without a therapist',
    detail: 'They appear on the map with the discipline they need.',
    peek: {
      kind: 'rows',
      title: 'Waiting',
      rows: [
        ['Glendale', 'Since this morning', 'PT', 'stop'],
        ['Long Beach', 'Since yesterday', 'OT', 'stop'],
        ['Ontario', 'Since yesterday', 'PTA', 'stop'],
      ],
    },
  },
  {
    name: 'Who is available',
    detail: 'People on vacation, on pause or at their limit are set apart.',
    peek: {
      kind: 'rows',
      title: 'PT near Glendale',
      rows: [
        ['Uma Fontane', '3 miles', 'Available', 'ok'],
        ['Zeno Yarrow', 'Back January 11', 'Away', 'wait'],
        ['Nora Linden', '18 of 18 patients', 'Full', 'stop'],
      ],
    },
  },
  {
    name: 'Where you need more people',
    detail: 'ZIP codes covered by one person look different from those covered by four.',
    peek: {
      kind: 'meter',
      title: 'Therapists per ZIP code',
      rows: [
        ['91101', 1, '12', 'ok'],
        ['91350', 0.34, '4', 'wait'],
        ['93536', 0.1, '1', 'stop'],
      ],
    },
  },
  {
    name: 'One discipline at a time',
    detail: 'PT, PTA, OT, COTA or ST.',
    peek: {
      kind: 'switches',
      title: 'Show on the map',
      rows: [
        ['PT', true],
        ['PTA', true],
        ['OT', false],
        ['ST', false],
      ],
    },
  },
  {
    name: 'Quality and notes',
    detail: 'What you know about each therapist, next to their name.',
    peek: {
      kind: 'paper',
      title: 'Uma Fontane, PT',
      text: '“Prefers mornings. Great with patients after a hip replacement.”',
      stamp: 'Speaks Spanish',
    },
  },
];

export const mapUses: readonly ShowcaseItem[] = [
  {
    name: 'New patients',
    detail: 'Open the map from the board while you staff a referral.',
    peek: {
      kind: 'rows',
      title: 'E. Marchetti, Pasadena',
      rows: [
        ['Marco P.', 'Under 1 mile', 'Ask', 'info'],
        ['Nora G.', '1 mile', 'Ask', 'info'],
        ['Vera T.', '1 mile', 'Ask', 'info'],
        ['Theo H.', '2 miles', 'Ask', 'info'],
      ],
    },
  },
  {
    name: 'Restaffing',
    detail: 'Find someone close when a therapist gives a patient back.',
    peek: {
      kind: 'rows',
      title: 'Closest to P. Achterberg',
      rows: [
        ['Kira B.', '2 miles', 'Available', 'ok'],
        ['Hilda W.', '4 miles', 'Available', 'ok'],
      ],
    },
  },
  {
    name: 'The directory',
    detail: 'Search therapists by ZIP code, city, name or language.',
    peek: {
      kind: 'fields',
      title: 'Search',
      rows: [
        ['City', 'Pasadena'],
        ['Language', 'Armenian'],
      ],
    },
  },
];

export const inCharge: readonly ShowcaseItem[] = [
  {
    name: 'Something new',
    detail: 'A new agency or an unusual request goes to your team first.',
    peek: {
      kind: 'notice',
      tone: 'wait',
      title: 'An agency you don’t work with yet',
      text: 'Example Home Care sent its first referral: PT and OT in Torrance.',
      actions: ['Reply yourself', 'Accept the case'],
    },
  },
  {
    name: 'Everyone has answered',
    detail: 'It tells you who said no, who hasn’t answered and what could come next.',
    peek: {
      kind: 'rows',
      title: 'E. Marchetti, PT',
      rows: [
        ['Marco P.', '“I’m full this week.”', 'No', 'stop'],
        ['Nora G.', 'Asked 2 hours ago', 'Waiting', 'wait'],
        ['Next', '4 more within 8 miles', 'Ask them', 'info'],
      ],
    },
  },
  {
    name: 'A cancellation',
    detail: 'That decision is always yours.',
    peek: {
      kind: 'notice',
      tone: 'stop',
      title: 'The agency wants to cancel',
      text: 'V. Lindqvist is going to the hospital. Two therapists are already assigned.',
      actions: ['Cancel the case', 'Put it on hold'],
    },
  },
  {
    name: 'A person already has it',
    detail:
      'If someone on your team is already on an email, the assistant leaves it to them.',
    peek: {
      kind: 'rows',
      title: 'Inbox',
      rows: [
        ['Question about Alvarado', 'Paula is answering', 'Paula', 'ok'],
        ['New referral, Burbank', 'Read by the assistant', 'Scripta', 'info'],
      ],
    },
  },
];

export const record: readonly ShowcaseItem[] = [
  {
    name: 'The daily log',
    detail: 'What it did, in order, and what it needs from you.',
    peek: {
      kind: 'rows',
      title: 'Today',
      rows: [
        ['8:04 am', 'Read a referral from Sample Home Health', 'Done', 'ok'],
        ['8:05 am', 'Texted 5 PTs near Pasadena', 'Done', 'ok'],
        ['8:21 am', 'Vera T. said yes', 'Done', 'ok'],
        ['8:22 am', 'Confirm the start date', 'Needs you', 'wait'],
      ],
    },
  },
  {
    name: 'What it was taught',
    detail: 'Correct it once and the correction stays with your team.',
    peek: {
      kind: 'chat',
      title: 'Teach it',
      rows: [
        ['out', 'Never text Theo before 9 am.'],
        ['in', 'Got it. I’ll write to Theo after 9 am.'],
      ],
    },
  },
  {
    name: 'Chat by chat',
    detail: 'Choose which conversations it can read and which it can write in.',
    peek: {
      kind: 'switches',
      title: 'It can write in',
      rows: [
        ['Pasadena team', true],
        ['Office managers', false],
      ],
    },
  },
];

export const restaffBoard: readonly ShowcaseItem[] = [
  {
    name: 'Why it came back',
    detail: 'The reason in plain words, next to the patient.',
    peek: {
      kind: 'rows',
      title: 'Patients to restaff',
      rows: [
        ['P. Achterberg', 'Joel is on vacation'],
        ['C. Montclair', 'Too far from the last visit'],
        ['S. Beaumont', 'The family asked for mornings'],
      ],
    },
  },
  {
    name: 'How urgent it is',
    detail: 'The most urgent ones first, with the case manager who asked.',
    peek: {
      kind: 'rows',
      title: 'Urgent first',
      rows: [
        ['P. Achterberg', 'Asked by Paula', 'Today', 'stop'],
        ['C. Montclair', 'Asked by Dean', 'Tomorrow', 'wait'],
        ['S. Beaumont', 'Asked by Paula', 'This week', 'info'],
      ],
    },
  },
  {
    name: 'Who has been asked',
    detail: 'Each name, with the distance to the patient’s home.',
    peek: {
      kind: 'rows',
      title: 'P. Achterberg, Burbank',
      rows: [
        ['Kira B.', '2 miles', 'Yes', 'ok'],
        ['Hilda W.', '4 miles', 'Asked', 'wait'],
        ['Felix S.', '6 miles', 'Can’t', 'stop'],
      ],
    },
  },
  {
    name: 'Who could go',
    detail: 'Open the list of people who cover that address, or the map.',
    peek: {
      kind: 'meter',
      title: 'PTAs who cover Burbank',
      rows: [
        ['Within 5 miles', 0.4, '4', 'ok'],
        ['Within 10 miles', 0.8, '9', 'info'],
        ['Within 15 miles', 1, '12', 'info'],
      ],
    },
  },
];

export const theDay: readonly ShowcaseItem[] = [
  {
    name: 'A line for each person',
    detail: 'Visits in order, with the ones running late or missed.',
    peek: {
      kind: 'rows',
      title: 'Pablo L., Thursday',
      rows: [
        ['8:00 am', 'Petrov', 'Done', 'ok'],
        ['9:15 am', 'Alvarado', 'With patient', 'info'],
        ['11:30 am', 'Castell', '20 min late', 'wait'],
        ['2:00 pm', 'Okonjo', 'Next', 'info'],
      ],
    },
  },
  {
    name: 'Still to schedule',
    detail:
      'Patients whose evaluation or follow up is overdue, with a therapist and an hour that would fit.',
    peek: {
      kind: 'rows',
      title: 'Overdue',
      rows: [['C. Montclair', 'Pablo could go at 1:00 pm', '2 days', 'stop']],
    },
  },
  {
    name: 'Frequencies by case manager',
    detail: 'Who is on track, who has a problem and who is waiting for an answer.',
    peek: {
      kind: 'meter',
      title: 'On track',
      rows: [
        ['Paula', 0.92, '23 of 25', 'ok'],
        ['Dean', 0.7, '14 of 20', 'wait'],
      ],
    },
  },
];

export const quiet: readonly ShowcaseItem[] = [
  {
    name: 'Not twice',
    detail: 'Set how many days must pass before the same person gets the same message.',
    peek: {
      kind: 'fields',
      title: 'Document reminder',
      rows: [
        ['Wait before repeating', '7 days'],
        ['Last sent to Leon', 'December 21'],
      ],
    },
  },
  {
    name: 'Not too many',
    detail: 'Set a maximum per day.',
    peek: {
      kind: 'meter',
      title: 'Sent today',
      rows: [
        ['All rules', 0.36, '18 of 50'],
        ['To Pablo', 0.5, '1 of 2'],
      ],
    },
  },
  {
    name: 'Not to those who said stop',
    detail: 'Anyone who opts out is left out.',
    peek: {
      kind: 'chat',
      title: 'Theo H.',
      rows: [
        ['in', 'STOP'],
        ['out', 'You won’t get more messages from us.'],
      ],
    },
  },
  {
    name: 'Off until you say so',
    detail: 'A new rule starts turned off.',
    peek: {
      kind: 'switches',
      title: 'Rules',
      rows: [
        ['Welcome new therapists', true],
        ['New rule: thank you after the first month', false],
      ],
    },
  },
];

export const inbox: readonly ShowcaseItem[] = [
  {
    name: 'Email from agencies',
    detail:
      'Referrals and questions in one inbox, with what has been read and what still needs an answer.',
    peek: {
      kind: 'rows',
      title: 'Inbox',
      rows: [
        ['Sample Home Health', 'New referral, Pasadena', 'New', 'info'],
        ['Example Home Care', 'When does Ada start?', 'To answer', 'wait'],
        ['Demo Health at Home', 'Thank you!', 'Answered', 'ok'],
      ],
    },
  },
  {
    name: 'Campaigns',
    detail: 'One message to many therapists.',
    peek: {
      kind: 'chat',
      title: 'To 48 PTs in the Valley',
      rows: [
        ['out', 'We have new patients in Burbank this week. Who has room?'],
        ['in', 'I do, two days a week.'],
        ['in', 'Me too.'],
      ],
    },
  },
  {
    name: 'Calls',
    detail: 'A list of who to call, and what for.',
    peek: {
      kind: 'rows',
      title: 'To call',
      rows: [
        ['Nora G.', 'Hasn’t answered about Pasadena', '10:30', 'wait'],
        ['Leon P.', 'CPR card', '11:00', 'info'],
      ],
    },
  },
  {
    name: 'Morning summary',
    detail: 'Messages and emails still unanswered, by case manager.',
    peek: {
      kind: 'meter',
      title: 'Still unanswered',
      rows: [
        ['Paula', 0.3, '3', 'ok'],
        ['Dean', 0.8, '8', 'stop'],
        ['Renata', 0.1, '1', 'ok'],
      ],
    },
  },
];

export const speed: readonly ShowcaseItem[] = [
  {
    name: 'To the first yes',
    detail: 'How long it takes from the referral to the first therapist who accepts.',
    peek: {
      kind: 'meter',
      title: 'Average time to the first yes',
      rows: [
        ['PT', 0.3, '1 h 10 min', 'ok'],
        ['OT', 0.55, '2 h 05 min', 'info'],
        ['ST', 0.95, '3 h 40 min', 'wait'],
      ],
    },
  },
  {
    name: 'To the agency',
    detail: 'How long until the agency knows the patient is covered.',
    peek: {
      kind: 'rows',
      title: 'E. Marchetti',
      rows: [
        ['8:04 am', 'Referral received'],
        ['8:21 am', 'First yes'],
        ['8:23 am', 'Agency told', '19 min', 'ok'],
      ],
    },
  },
  {
    name: 'Staffed and lost',
    detail: 'Compared with the period before.',
    peek: {
      kind: 'meter',
      title: 'December against November',
      rows: [
        ['Staffed', 0.94, '94, up 11', 'ok'],
        ['Lost', 0.12, '6, down 4', 'stop'],
      ],
    },
  },
  {
    name: 'By case manager',
    detail: 'Patients, problems and pending answers for each person.',
    peek: {
      kind: 'rows',
      title: 'Case managers',
      rows: [
        ['Paula', '25 patients', '2 problems', 'wait'],
        ['Dean', '20 patients', '6 problems', 'stop'],
        ['Renata', '17 patients', 'On track', 'ok'],
      ],
    },
  },
];

export const agencies: readonly ShowcaseItem[] = [
  {
    name: 'Their month',
    detail: 'New patients, evaluations, follow ups and discharges.',
    peek: {
      kind: 'meter',
      title: 'Sample Home Health, December',
      rows: [
        ['New patients', 0.24, '12'],
        ['Evaluations', 0.28, '14'],
        ['Follow ups', 1, '86'],
        ['Discharges', 0.18, '9'],
      ],
    },
  },
  {
    name: 'A limit of patients',
    detail: 'See who is over it. The assistant takes it into account.',
    peek: {
      kind: 'meter',
      title: 'Active patients',
      rows: [
        ['Sample Home Health', 0.8, '32 of 40'],
        ['Example Home Care', 1, '26 of 25', 'stop'],
      ],
    },
  },
  {
    name: 'On hold',
    detail: 'Stop taking patients from an agency until it’s settled.',
    peek: {
      kind: 'switches',
      title: 'Taking patients',
      rows: [
        ['Sample Home Health', true],
        ['Demo Health at Home', false],
      ],
    },
  },
  {
    name: 'Out to Excel',
    detail: 'Export what you see.',
    peek: {
      kind: 'paper',
      title: 'agencies-december.xlsx',
      text: '3 agencies, 121 visits.',
      stamp: 'Downloaded',
    },
  },
];
