import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import { wasAsked } from '@/features/ops/handoff';
import { Orb } from '@/features/ops/Orb';

type Message = readonly [side: 'in' | 'out', text: string, time: string];
interface Thread {
  name: string;
  initials: string;
  about: string;
  /** La lleva ScriptaAI */
  ai: boolean;
  messages: readonly Message[];
}

const threads: readonly Thread[] = [
  {
    name: 'Vera T',
    initials: 'VT',
    about: 'Marchetti, Elio (Pasadena)',
    ai: true,
    messages: [
      [
        'out',
        'Hi Vera, new PT patient in Pasadena, twice a week. Can you take it?',
        '9:58',
      ],
      ['in', 'How far from my 10 am?', '10:01'],
      ['out', 'One mile. Any time after 11 works for the family.', '10:02'],
      ['in', 'Yes, I can take it.', '10:04'],
    ],
  },
  {
    name: 'Rosa K',
    initials: 'RK',
    about: 'Lindqvist, Vera (Long Beach)',
    ai: true,
    messages: [
      ['out', 'Hi Rosa, OT evaluation in Long Beach this week?', '9:31'],
      ['in', 'Thursday at 3 works.', '9:44'],
      ['out', 'You’re confirmed. The address is on your calendar.', '9:48'],
    ],
  },
  {
    name: 'Leon P',
    initials: 'LP',
    about: 'CPR card expires January 8',
    ai: true,
    messages: [
      ['out', 'Hi Leon, your CPR card expires soon. Could you send the new one?', '9:12'],
      ['in', 'Done, just sent the photo.', '9:31'],
    ],
  },
  {
    name: 'Pasadena team',
    initials: 'PT',
    about: 'Group chat, 6 people',
    ai: false,
    messages: [
      ['in', 'Anyone near Altadena on Friday?', '8:50'],
      ['in', 'Me, until 2.', '8:57'],
      ['out', 'Thanks Nora, I’ll put you down for 11:30.', '9:02'],
    ],
  },
  {
    name: 'Pablo L',
    initials: 'PL',
    about: 'Back from a break',
    ai: false,
    messages: [
      ['out', 'Welcome back, Pablo! Ready for new patients this week?', '8:20'],
      ['in', 'Yes! Two mornings.', '8:41'],
    ],
  },
];

const question: Message = [
  'out',
  'Hi Kira, can you see Cora in Pomona today at 2?',
  '10:10',
];
const answer: readonly Message[] = [
  ['in', 'Yes, I can take it.', '10:12'],
  ['out', 'Thank you! It’s on your calendar.', '10:12'],
];

/** Cada conversación, con el paciente o el asunto del que trata. */
export function MessagesView({ handoff }: { handoff: Handoff }) {
  const asked = wasAsked(handoff);
  const all: readonly Thread[] = asked
    ? [
        {
          name: 'Kira B',
          initials: 'KB',
          about: 'Montclair, Cora (Pomona)',
          ai: true,
          messages: handoff === 'accepted' ? [question, ...answer] : [question],
        },
        ...threads,
      ]
    : threads;
  const [chosen, setChosen] = useState(all[0]?.name);
  const [draft, setDraft] = useState('');
  const [written, setWritten] = useState<Record<string, readonly Message[]>>({});

  const thread = all.find(({ name }) => name === chosen) ?? all[0];
  if (!thread) return null;
  const mine = written[thread.name] ?? [];

  return (
    <div className="chats">
      <div className="chats__list">
        <p>
          <Orb /> Handled by ScriptaAI <span>{all.filter(({ ai }) => ai).length}</span>
        </p>
        <ul>
          {all.map(({ name, initials, about, ai, messages }) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={name === thread.name}
                onClick={() => {
                  setChosen(name);
                  setDraft('');
                }}
              >
                <span className="chats__face" aria-hidden="true">
                  {initials}
                  {ai && <Orb />}
                </span>
                <strong>{name}</strong>
                <time>{messages.at(-1)?.[2]}</time>
                <small>{about}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="chats__thread">
        <p>
          <span className="chats__face" aria-hidden="true">
            {thread.initials}
          </span>
          <strong>{thread.name}</strong>
          <small>{thread.about}</small>
        </p>
        <ol key={thread.name}>
          {[...thread.messages, ...mine].map(([side, text, time], index) => (
            <li key={index} data-side={side}>
              <span>{text}</span>
              <time>{time}</time>
            </li>
          ))}
        </ol>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const text = draft.trim();
            if (!text) return;
            setWritten({ ...written, [thread.name]: [...mine, ['out', text, 'Now']] });
            setDraft('');
          }}
        >
          <input
            aria-label={`Write to ${thread.name}`}
            placeholder={`Write to ${thread.name}`}
            autoComplete="off"
            maxLength={160}
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
            }}
          />
          <button type="submit" aria-label="Send" disabled={!draft.trim()}>
            <Icon name="send" />
          </button>
        </form>
        <small className="chats__note">
          {thread.ai && mine.length === 0
            ? 'ScriptaAI answers here. If you write, it waits.'
            : 'You’re writing. ScriptaAI stays out of this chat.'}
        </small>
      </div>
    </div>
  );
}
