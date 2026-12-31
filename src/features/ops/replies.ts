export type Reply = readonly [side: 'in' | 'out', text: string, time: string];
export interface ReplyThread {
  name: string;
  initials: string;
  about: string;
  /** Lo que se dijo ayer: ya está escrito al abrir */
  earlier: readonly Reply[];
  messages: readonly Reply[];
}

/** Las respuestas de una mañana cualquiera. Todo inventado. */
export const morningReplies: readonly ReplyThread[] = [
  {
    name: 'Vera T',
    initials: 'VT',
    about: 'Marchetti, Elio (Pasadena)',
    earlier: [
      ['out', 'How did the evaluation go, Vera?', '3:12 PM'],
      ['in', 'Good. The note is signed.', '3:20 PM'],
      ['out', 'Thank you. It is on the invoice.', '3:20 PM'],
    ],
    messages: [
      [
        'out',
        'Hi Vera, new PT patient in Pasadena, twice a week. Can you take it?',
        '9:58 AM',
      ],
      ['in', 'How far from my 10 am?', '10:01 AM'],
      ['out', 'One mile. Any time after 11 works for the family.', '10:02 AM'],
      ['in', 'Yes, I can take it.', '10:04 AM'],
    ],
  },
  {
    name: 'Rosa K',
    initials: 'RK',
    about: 'Lindqvist, Vera (Long Beach)',
    earlier: [
      ['in', 'Can I move Friday to 4?', '1:40 PM'],
      ['out', 'Yes, the family agreed. Friday at 4.', '1:46 PM'],
    ],
    messages: [
      ['out', 'Hi Rosa, an OT evaluation in Long Beach this week?', '10:03 AM'],
      ['in', 'Thursday at 3 works 👍', '10:05 AM'],
      ['out', 'Confirmed. The address is on your calendar.', '10:05 AM'],
    ],
  },
  {
    name: 'Felix S',
    initials: 'FS',
    about: 'Beaumont, Saul (Glendale)',
    earlier: [
      ['out', 'You have three visits tomorrow in Glendale.', '5:02 PM'],
      ['in', 'Got it, thanks', '5:09 PM'],
    ],
    messages: [
      [
        'out',
        'Hi Felix, Saul’s family would like mornings. Do you have one?',
        '10:06 AM',
      ],
      ['in', 'Tuesdays and Fridays at 9', '10:08 AM'],
      ['out', 'Perfect. I’ll tell the family.', '10:08 AM'],
    ],
  },
];

/** Las de Cora, cuando ya hay permiso para preguntar */
export const caseReplies: readonly ReplyThread[] = [
  {
    name: 'Kira B',
    initials: 'KB',
    about: 'Montclair, Cora (Pomona)',
    earlier: [
      ['in', 'I am free after 1 tomorrow.', '4:30 PM'],
      ['out', 'Good to know. I will keep it in mind.', '4:30 PM'],
    ],
    messages: [
      ['out', 'Hi Kira, can you see Cora in Pomona today at 2?', '10:10 AM'],
      ['in', 'Yes, I can take it.', '10:12 AM'],
      ['out', 'Thank you! It’s on your calendar.', '10:12 AM'],
    ],
  },
  {
    name: 'Hilda W',
    initials: 'HW',
    about: 'Montclair, Cora (Pomona)',
    earlier: [
      ['out', 'Your calendar for tomorrow is ready.', '5:00 PM'],
      ['in', 'Thank you!', '5:15 PM'],
    ],
    messages: [
      ['out', 'Hi Hilda, can you see Cora in Pomona today at 2?', '10:10 AM'],
      ['in', 'I could be there at 3.', '10:13 AM'],
      ['out', 'Kira has it covered. Thank you, Hilda!', '10:13 AM'],
    ],
  },
  ...morningReplies.slice(0, 2),
];

export interface Frame {
  /** `null`: la lista de conversaciones */
  thread: number | null;
  shown: number;
  typing?: boolean;
  /** Otra persona acaba de contestar */
  banner?: number;
  ms: number;
}

/** Los momentos de la animación: alguien escribe, contesta, y llega el aviso del siguiente. */
export function script(threads: readonly ReplyThread[]): readonly Frame[] {
  const frames = threads.flatMap(({ messages }, thread): Frame[] => {
    const talk = messages.flatMap(([side], index): Frame[] => {
      const said = { thread, shown: index + 1, ms: 1250 };
      return side === 'in'
        ? [{ thread, shown: index, typing: true, ms: 1000 }, said]
        : [said];
    });
    const next = thread + 1;
    return next < threads.length
      ? [...talk, { thread, shown: messages.length, banner: next, ms: 1500 }]
      : talk;
  });
  return [...frames, { thread: null, shown: 0, ms: 4200 }];
}
