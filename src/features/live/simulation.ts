import type { Discipline, Person, Point } from '@/features/staff-map/staff';
import { whoReaches } from '@/features/staff-map/staff';

export interface OpenCase extends Point {
  id: string;
  patient: string;
  place: string;
  discipline: Discipline;
  /** Posición de quien acepta entre las personas consultadas */
  accepts: number;
}
export type Answer = 'waiting' | 'no' | 'yes';
export interface Asked {
  person: Person;
  miles: number;
  answer: Answer;
}
export interface LiveMessage {
  id: string;
  from: string;
  text: string;
  tone: 'system' | 'no' | 'yes';
}
export interface LiveState {
  current: OpenCase;
  asked: readonly Asked[];
  covered: boolean;
  messages: readonly LiveMessage[];
}

const ASK_AT = 2;
const FIRST_ANSWER_AT = 4;
const ANSWER_EVERY = 2;
const AGENCY_AFTER = 2;
const REST = 4;
const MAX_ASKED = 5;

const excuses = [
  'I’m full this week, sorry.',
  'That’s too far for me.',
  'I can’t on those days.',
  'Not this time.',
];

/** Segundos que dura un caso, desde que entra hasta que empieza el siguiente. */
export function caseLength({ accepts }: OpenCase): number {
  return FIRST_ANSWER_AT + accepts * ANSWER_EVERY + AGENCY_AFTER + REST;
}

/**
 * Lo que se ve en un segundo dado. Es una función pura: el mismo segundo da siempre la
 * misma escena, así que se puede pausar, repetir y probar.
 */
export function liveStateAt(
  seconds: number,
  cases: readonly OpenCase[],
  people: readonly Person[],
): LiveState {
  const total = cases.reduce((sum, item) => sum + caseLength(item), 0);
  let time = total > 0 ? seconds % total : 0;
  let current = cases[0];
  for (const item of cases) {
    current = item;
    if (time < caseLength(item)) break;
    time -= caseLength(item);
  }
  if (!current) throw new Error('La simulación necesita al menos un caso');

  const { discipline, place, accepts } = current;
  const nearby = whoReaches(
    current,
    people.filter((person) => person.discipline === discipline),
  ).slice(0, MAX_ASKED);
  const messages: LiveMessage[] = [
    {
      id: 'new',
      from: 'New case',
      text: `${discipline} needed in ${place}.`,
      tone: 'system',
    },
  ];
  if (time < ASK_AT) return { current, asked: [], covered: false, messages };

  messages.push({
    id: 'asked',
    from: 'Scripta',
    text: `Texted ${String(nearby.length)} available ${discipline}s who cover ${place}.`,
    tone: 'system',
  });
  const answered = Math.floor((time - FIRST_ANSWER_AT) / ANSWER_EVERY) + 1;
  const asked = nearby.map(({ person, miles }, index): Asked => {
    if (index >= answered || index > accepts) return { person, miles, answer: 'waiting' };
    const yes = index === accepts;
    messages.push({
      id: String(person.id),
      from: person.name,
      text: yes ? 'Yes, I can take it.' : (excuses[index % excuses.length] ?? ''),
      tone: yes ? 'yes' : 'no',
    });
    return { person, miles, answer: yes ? 'yes' : 'no' };
  });
  const covered = asked.some(({ answer }) => answer === 'yes');
  if (time >= FIRST_ANSWER_AT + accepts * ANSWER_EVERY + AGENCY_AFTER) {
    messages.push({
      id: 'agency',
      from: 'Scripta',
      text: 'The agency knows the case is covered.',
      tone: 'system',
    });
  }
  return { current, asked, covered, messages };
}
