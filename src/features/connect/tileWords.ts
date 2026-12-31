import type { TileName } from '@/features/connect/board';

export interface TileWords {
  title: string;
  text: string;
}

/** Lo que se cuenta de todo Scripta cuando no se señala ninguna ficha */
export const allWords: TileWords = {
  title: 'Everything your team does, connected',
  text: 'The EMR for the visit, Operations for the office. What happens in one shows up in the other.',
};

/** Lo que cuenta cada ficha al señalarla */
export const tileWords: Partial<Record<TileName, TileWords>> = {
  scripta: {
    title: 'One place for the home and the office',
    text: 'The visit is done once, and everyone who needs it sees it.',
  },
  ai: {
    title: 'ScriptaAI thinks ahead of your day',
    text: 'It reads the sheet, the map and the chats, and proposes the next step. You decide.',
  },
  patients: {
    title: 'A new patient, in under a minute',
    text: 'The AI reads the facesheet and fills in the referral. You check it and submit.',
  },
  scheduling: {
    title: 'Every visit, on the right day',
    text: 'Frequencies become a calendar, and each therapist opens the day already planned.',
  },
  notes: {
    title: 'The note is done when the visit is',
    text: 'Vitals, gait, balance and goals in one note, ready to check and sign.',
  },
  dictation: {
    title: 'Say it out loud, find it written',
    text: 'Talk the way you would to a colleague. Each sentence lands in its section.',
  },
  orders: {
    title: 'Orders that find their signature',
    text: 'Each order goes to its doctor, and you see the moment it is signed.',
  },
  billing: {
    title: 'The visit ends, the invoice grows',
    text: 'Invoices and payslips build themselves from the visits already done.',
  },
  security: {
    title: 'Each chart, only for its team',
    text: 'People see the patients they care for, and every access is on record.',
  },
  teams: {
    title: 'Know who has room for one more',
    text: 'PT, PTA, OT, COTA and ST together, with the week each one has ahead.',
  },
  opsStaffing: {
    title: 'An opening today, covered today',
    text: 'Each case shows who is asked, who said yes and what comes next.',
  },
  opsMap: {
    title: 'See who is close before you ask',
    text: 'Patients and therapists on one map, by discipline and by area.',
  },
  opsRestaff: {
    title: 'Someone is sick. The visit still happens.',
    text: 'ScriptaAI finds who is near and free, and waits for your yes to write to them.',
  },
  opsMessages: {
    title: 'Every answer, next to its case',
    text: 'Chats with each therapist, tied to the patient you are talking about.',
  },
  opsReports: {
    title: 'The day, in numbers you can read',
    text: 'Patients in, cases covered and hours worked, without building a report.',
  },
};
