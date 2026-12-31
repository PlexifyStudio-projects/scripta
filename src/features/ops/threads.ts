import type { Handoff } from '@/features/ops/handoff';
import { wasAsked } from '@/features/ops/handoff';
import type { disciplines } from '@/features/ops/sheet';

export type Discipline = (typeof disciplines)[number];

export interface Message {
  side: 'in' | 'out';
  text: string;
  time: string;
  /** La escribió ScriptaAI */
  ai?: boolean;
  /** Quién habla, en un grupo */
  from?: string;
  reaction?: string;
  /** Empieza un día */
  day?: string;
}

export interface Thread {
  name: string;
  kind: 'therapist' | 'patient' | 'agency' | 'team';
  /** De quién es el turno: de la oficina, de ScriptaAI o de nadie */
  turn: 'office' | 'ai' | 'none';
  discipline?: Discipline;
  /** El paciente del que se habla, como está en la hoja */
  patient?: string;
  label?: string;
  /** Cuánto lleva esperando */
  wait?: string;
  unread?: number;
  pinned?: string;
  /** Dijo que sí y se puede poner en la hoja */
  agreed?: boolean;
  phone: string;
  area: string;
  messages: readonly Message[];
}

const got = (time: string, text: string, more?: Partial<Message>): Message => ({
  side: 'in',
  text,
  time,
  ...more,
});
const sent = (time: string, text: string, more?: Partial<Message>): Message => ({
  side: 'out',
  text,
  time,
  ...more,
});
const ai = { ai: true };

/** Conversaciones inventadas. */
const threads: readonly Thread[] = [
  {
    name: 'Nora G',
    kind: 'therapist',
    turn: 'office',
    discipline: 'PT',
    patient: 'Sorel, Judith',
    label: 'Schedule',
    wait: '24 min',
    unread: 2,
    phone: '(555) 010-0148',
    area: 'Altadena, Pasadena',
    messages: [
      sent('4:10 PM', 'Judith is set for Thursday at 11.', { ...ai, day: 'Yesterday' }),
      got('4:18 PM', 'Perfect, thank you!'),
      got('9:44 AM', 'Judith’s daughter called me.', { day: 'Today' }),
      got('9:46 AM', 'Can we move the visit to Friday morning?'),
    ],
  },
  {
    name: 'Harbor Home Health',
    kind: 'agency',
    turn: 'office',
    patient: 'Achterberg, Paul',
    label: 'Start date',
    wait: '9 min',
    unread: 1,
    phone: '(555) 010-0112',
    area: 'Norwalk',
    messages: [
      sent('9:15 AM', 'Paul has a PT and a speech therapist.', { day: 'Today' }),
      got('10:01 AM', 'Great. Do you have a date for the evaluation?'),
    ],
  },
  {
    name: 'Vera T',
    kind: 'therapist',
    turn: 'ai',
    discipline: 'PT',
    patient: 'Marchetti, Elio',
    label: 'New patient',
    pinned: 'Gate code 4417, park on the street',
    agreed: true,
    phone: '(555) 010-0135',
    area: 'Pasadena, San Marino',
    messages: [
      sent('3:12 PM', 'How did the evaluation in Burbank go?', { day: 'Yesterday' }),
      got('3:20 PM', 'Good. The note is signed.', { reaction: '👍' }),
      sent(
        '9:58 AM',
        'Hi Vera, new PT patient in Pasadena, twice a week. Can you take it?',
        { ...ai, day: 'Today' },
      ),
      got('10:01 AM', 'How far from my 10 am?'),
      sent('10:02 AM', 'One mile. Any time after 11 works for the family.', ai),
      got('10:04 AM', 'Yes, I can take it.'),
    ],
  },
  {
    name: 'Rosa K',
    kind: 'therapist',
    turn: 'ai',
    discipline: 'OT',
    patient: 'Lindqvist, Vera',
    label: 'Confirmed',
    phone: '(555) 010-0161',
    area: 'Long Beach, Lakewood',
    messages: [
      sent('9:31 AM', 'Hi Rosa, an OT evaluation in Long Beach this week?', {
        ...ai,
        day: 'Today',
      }),
      got('9:44 AM', 'Thursday at 3 works.'),
      sent('9:48 AM', 'You’re confirmed. The address is on your calendar.', ai),
    ],
  },
  {
    name: 'Leon P',
    kind: 'therapist',
    turn: 'ai',
    discipline: 'PTA',
    patient: 'Oduya, Ruth',
    label: 'Documents',
    phone: '(555) 010-0127',
    area: 'Burbank, Glendale',
    messages: [
      sent(
        '9:12 AM',
        'Hi Leon, your CPR card expires January 8. Can you send the new one?',
        {
          ...ai,
          day: 'Today',
        },
      ),
      got('9:31 AM', 'Done, just sent the photo.'),
    ],
  },
  {
    name: 'Beaumont, Saul',
    kind: 'patient',
    turn: 'none',
    patient: 'Beaumont, Saul',
    label: 'Reminder',
    phone: '(555) 010-0183',
    area: 'Glendale',
    messages: [
      sent('9:20 AM', 'Hello Saul, your first visit is tomorrow after 11.', {
        ...ai,
        day: 'Today',
      }),
      got('9:26 AM', 'Thank you, we will be home.', { reaction: '❤️' }),
    ],
  },
  {
    name: 'Pasadena team',
    kind: 'team',
    turn: 'none',
    phone: 'Group chat',
    area: 'Pasadena, Altadena',
    messages: [
      got('8:50 AM', 'Anyone near Altadena on Friday?', {
        from: 'Greta F',
        day: 'Today',
      }),
      got('8:57 AM', 'Me, until 2.', { from: 'Nora G' }),
      sent('9:02 AM', 'Thanks Nora, I’ll put you down for 11:30.'),
    ],
  },
  {
    name: 'Pablo L',
    kind: 'therapist',
    turn: 'none',
    discipline: 'PT',
    patient: 'Nava, Luis',
    phone: '(555) 010-0170',
    area: 'Long Beach, Glendale',
    messages: [
      sent('8:20 AM', 'Welcome back, Pablo! Ready for new patients this week?', {
        day: 'Today',
      }),
      got('8:41 AM', 'Yes! Two mornings.'),
    ],
  },
];

const question = sent('10:10 AM', 'Hi Kira, can you see Cora in Pomona today at 2?', {
  ...ai,
  day: 'Today',
});

/** Las conversaciones, con la del caso que lleva ScriptaAI cuando ya ha preguntado. */
export function threadsAt(handoff: Handoff): readonly Thread[] {
  if (!wasAsked(handoff)) return threads;
  const kira: Thread = {
    name: 'Kira B',
    kind: 'therapist',
    turn: 'ai',
    discipline: 'PTA',
    patient: 'Montclair, Cora',
    label: 'Restaff',
    phone: '(555) 010-0156',
    area: 'Pomona, Claremont',
    messages:
      handoff === 'accepted'
        ? [
            question,
            got('10:12 AM', 'Yes, I can take it.'),
            sent('10:12 AM', 'Thank you! It’s on your calendar.', ai),
          ]
        : [question],
  };
  return [kira, ...threads];
}

/** `Marchetti, Elio` → `Elio Marchetti` */
export const spoken = (name: string) => name.split(', ').reverse().join(' ');
