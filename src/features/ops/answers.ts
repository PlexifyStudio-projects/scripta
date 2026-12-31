import type { OpsView } from '@/features/ops/OpsWindow';

export interface Answer {
  ask: string;
  /** Palabras con las que se reconoce la pregunta escrita a mano */
  words: readonly string[];
  say: string;
  lines: readonly (readonly [name: string, detail: string])[];
  open: readonly [label: string, view: OpsView];
  /** Termina pidiendo permiso para escribir a alguien */
  asks?: boolean;
}

export const cover: Answer = {
  ask: 'Who can cover Cora today?',
  words: ['cover', 'cora', 'urgent', 'sick', 'leon', 'near', 'closest'],
  say: 'Leon is sick, and Cora needs a PTA today. Two people are close and free at 2.',
  lines: [
    ['Kira B', '2 miles away, PTA'],
    ['Hilda W', '4 miles away, PTA'],
  ],
  open: ['Open restaffs', 'restaff'],
  asks: true,
};

export const answers: readonly Answer[] = [
  {
    ask: 'Which referrals arrived today?',
    words: ['referral', 'arrived', 'new', 'today', 'came'],
    say: 'Three so far. Two are asking for a PT.',
    lines: [
      ['Marchetti, Elio', 'PT and PTA in Pasadena'],
      ['Lindqvist, Vera', 'PT and OT in Long Beach'],
      ['Beaumont, Saul', 'PT and OT in Glendale'],
    ],
    open: ['Open the sheet', 'board'],
  },
  {
    ask: 'Which cases still have no therapist?',
    words: ['no therapist', 'open', 'missing', 'without', 'needed'],
    say: 'Three openings are left. Cora’s is for today.',
    lines: [
      ['Montclair, Cora', 'PTA in Pomona, today'],
      ['Marchetti, Elio', 'PTA in Pasadena'],
      ['Beaumont, Saul', 'OT in Glendale'],
    ],
    open: ['Open the sheet', 'board'],
  },
  cover,
  {
    ask: 'Who hasn’t answered yet?',
    words: ['answer', 'reply', 'replied', 'waiting', 'confirm', 'chat'],
    say: 'Four people. I can remind them at 1:00.',
    lines: [
      ['Nico D', 'Long Beach, asked at 9:20'],
      ['Pablo L', 'Glendale, asked at 9:35'],
      ['Dina L', 'Santa Monica, asked at 9:41'],
      ['Felix S', 'Glendale, asked at 9:52'],
    ],
    open: ['Open the chats', 'messages'],
  },
];

/** La respuesta de la muestra que mejor encaja con lo escrito. */
export function findAnswer(text: string): Answer | undefined {
  const asked = text.toLowerCase();
  const score = ({ ask, words }: Answer) =>
    ask.toLowerCase() === asked.trim()
      ? 100
      : words.filter((word) => asked.includes(word)).length;
  const best = answers.reduce((one, other) => (score(other) > score(one) ? other : one));
  return score(best) > 0 ? best : undefined;
}
