import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { TileName } from '@/features/connect/board';

export interface StoryChoice {
  label: string;
  /** Lo que se descubre al tocarla */
  answer: string;
}
export interface TileStory {
  ask: string;
  choices: readonly StoryChoice[];
  /** La que se toca sola si nadie juega */
  best: number;
  /** Lo que ocurre según la que se toque */
  scene: (choice: number) => ReactNode;
}

const at = (order: number, extra?: Record<string, string | number>) =>
  ({ '--n': order, ...extra }) as CSSProperties;

const face = (initials: string, name: string, order: number, tone: 'yes' | 'no') => (
  <span key={initials} className="story__face" data-tone={tone} style={at(order)}>
    <b>{initials}</b>
    {name}
  </span>
);

const DAYS = ['M', 'T', 'W', 'T', 'F'];
const HOURS = ['10:15', '11:30', '2:00'];
const SAID = ['She walked to the door on her own', 'His balance is better today'];
const COVER = ['Kira', 'Hilda'];
const LOAD = [
  { name: 'Pablo', patients: 12 },
  { name: 'Vera', patients: 10 },
  { name: 'Kira', patients: 6 },
];
const CHATS = [
  ['Can you take Elio in Pasadena?', 'Yes, I can take him'],
  ['Are you free on Thursday?', 'Thursday at 3 works'],
] as const;
const ROUTES = [
  { from: 'KB', at: [34, 33], path: 'M34 33H112V11H186' },
  { from: 'HW', at: [12, 11], path: 'M12 11H56V33H148V11H186' },
] as const;

/** Una pregunta con la que jugar por cada parte de Scripta. Personas y cifras inventadas. */
export const tileStories: Record<
  Exclude<TileName, 'home' | 'included' | 'contact' | 'operations'>,
  TileStory
> = {
  scripta: {
    ask: 'The patient signs at home. Who finds out?',
    choices: [
      { label: 'Nobody yet', answer: 'The office does, right then.' },
      { label: 'The office', answer: 'Yes. The moment it is signed.' },
    ],
    best: 1,
    scene: () => (
      <span className="story__two">
        <span>
          <Icon name="home" /> Home
        </span>
        <i />
        <span>
          <Icon name="team" /> Office
        </span>
      </span>
    ),
  },
  patients: {
    ask: 'A new patient. Who types it all in?',
    choices: [
      { label: 'I do', answer: 'Not here. The AI reads the facesheet.' },
      { label: 'Nobody', answer: 'Right. The AI reads the facesheet.' },
    ],
    best: 1,
    scene: () => (
      <span className="story__fax">
        <span className="story__paper">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="story__fields">
          {['Luis Nava', '04/09/2004', 'PPO'].map((value, index) => (
            <span key={value} style={at(index)}>
              {value}
            </span>
          ))}
        </span>
      </span>
    ),
  },
  scheduling: {
    ask: 'Where is Pablo on Thursday?',
    choices: [
      { label: 'At 10:15', answer: 'With Rosalind, in Pasadena.' },
      { label: 'At 11:30', answer: 'With Iris, in Burbank.' },
      { label: 'At 2:00', answer: 'With Tobias, in Altadena.' },
    ],
    best: 2,
    scene: (choice) => (
      <span className="story__week">
        {DAYS.map((day, index) => (
          <span key={index}>
            {day}
            {index === 3 && <b>{HOURS[choice]}</b>}
          </span>
        ))}
      </span>
    ),
  },
  notes: {
    ask: 'The visit is over. What is left to write?',
    choices: [
      { label: 'The whole note', answer: 'It is already written. You check it.' },
      { label: 'Nothing', answer: 'Right. You read it and check it.' },
    ],
    best: 1,
    scene: () => (
      <span className="story__note">
        {[92, 74, 86, 40].map((width, index) => (
          <i key={width} style={at(index, { '--w': `${String(width)}%` })} />
        ))}
        <Icon name="check" />
      </span>
    ),
  },
  dictation: {
    ask: 'What would you say after the visit?',
    choices: [
      { label: 'She walked', answer: 'You say it, and it is in the note.' },
      { label: 'Better balance', answer: 'You say it, and it is in the note.' },
    ],
    best: 0,
    scene: (choice) => (
      <span className="story__voice">
        <span className="story__bars">
          {[0.3, 0.7, 1, 0.5, 0.8, 0.35, 0.9, 0.6, 0.25].map((value, index) => (
            <i key={index} style={at(index, { '--v': value })} />
          ))}
        </span>
        <span className="story__said">
          {(SAID[choice] ?? '').split(' ').map((word, index) => (
            <span key={word} style={at(index)}>
              {word}{' '}
            </span>
          ))}
        </span>
      </span>
    ),
  },
  orders: {
    ask: 'An order has no signature yet',
    choices: [
      { label: 'Ask Dr. Sample to sign', answer: 'Signed. The visit can go on.' },
    ],
    best: 0,
    scene: () => (
      <svg className="story__sign" viewBox="0 0 220 60">
        <path
          pathLength={1}
          d="M14 42c14-34 26-36 22-14s-16 22-8 6 24-20 26-8-8 18 4 8 14-14 18-6 2 12 12 4 16-22 20-10-10 22 2 14 18-16 26-10 10 12 22 4 20-8 38-6"
        />
        <line x1="8" x2="212" y1="54" y2="54" />
      </svg>
    ),
  },
  billing: {
    ask: 'What happens when a visit ends?',
    choices: [
      { label: 'End the visit and see', answer: 'It is already on the invoice.' },
    ],
    best: 0,
    scene: () => (
      <span className="story__bill">
        {[
          ['Dec 9', '$80'],
          ['Dec 10', '$80'],
        ].map(([day, price], index) => (
          <span key={day} data-new={index === 1}>
            {day}
            <b>{price}</b>
          </span>
        ))}
      </span>
    ),
  },
  security: {
    ask: 'Who can open Rosalind’s chart?',
    choices: [
      { label: 'Pablo', answer: 'Yes. Pablo is on her team.' },
      { label: 'Anyone', answer: 'No. Only the people on her team.' },
    ],
    best: 1,
    scene: (choice) => (
      <span className="story__faces">
        {choice === 0
          ? face('PL', 'Lavoe, Pablo', 0, 'yes')
          : [face('PL', 'Pablo', 0, 'yes'), face('??', 'Not on her team', 1, 'no')]}
      </span>
    ),
  },
  teams: {
    ask: 'Who has room for one more patient?',
    choices: [
      { label: 'Pablo', answer: 'He has 12 already. Try another.' },
      { label: 'Vera', answer: 'Almost. She has 10 patients.' },
      { label: 'Kira', answer: 'Yes. Kira has 6, and she is close.' },
    ],
    best: 2,
    scene: (choice) => (
      <span className="story__load">
        {LOAD.map(({ name, patients }, index) => (
          <span key={name} data-on={index === choice}>
            <i style={at(index, { '--v': patients / 12 })} />
            <b>{patients}</b>
          </span>
        ))}
      </span>
    ),
  },
  opsStaffing: {
    ask: 'Cora needs a PTA. Who do you ask?',
    choices: [
      { label: 'Kira, 2 miles', answer: 'Kira said yes. Case covered.' },
      { label: 'Hilda, 4 miles', answer: 'Hilda said yes. Case covered.' },
    ],
    best: 0,
    scene: (choice) => (
      <span className="story__slot">
        <span>Montclair, Cora</span>
        <span>
          <i>PTA</i>
          <b>{COVER[choice]}</b>
        </span>
      </span>
    ),
  },
  opsMap: {
    ask: 'Who gets to Cora first?',
    choices: [
      { label: 'Kira', answer: 'Yes. She is 2 miles away.' },
      { label: 'Hilda', answer: 'She is 4 miles away. Kira is closer.' },
    ],
    best: 0,
    scene: (choice) => {
      const { from, at: spot, path } = ROUTES[choice] ?? ROUTES[0];
      return (
        <svg className="story__map" viewBox="0 0 220 44">
          <path
            className="story__street"
            d="M-200 11h620M-200 33h620M-120-40v140M-50-40v140M56-40v140M112-40v140M148-40v140M250-40v140M320-40v140"
          />
          <path className="story__route" pathLength={1} d={path} />
          <g className="story__goal">
            <circle cx="186" cy="11" r="9.5" />
            <path d="M182 11.300l4-3.800 4 3.800v3.700h-8z" />
          </g>
          <circle cx={spot[0]} cy={spot[1]} r="9.5" />
          <text x={spot[0]} y={spot[1] + 3.2}>
            {from}
          </text>
        </svg>
      );
    },
  },
  opsRestaff: {
    ask: 'Leon is sick today. Now what?',
    choices: [
      { label: 'Call everyone', answer: 'No need. Two people are close and free.' },
      { label: 'Ask ScriptaAI', answer: 'Two people are close and free.' },
    ],
    best: 1,
    scene: () => (
      <span className="story__faces">
        {face('LP', 'Leon', 0, 'no')}
        {face('KB', 'Kira', 1, 'yes')}
        {face('HW', 'Hilda', 2, 'yes')}
      </span>
    ),
  },
  opsMessages: {
    ask: 'What do you want to ask Vera?',
    choices: [
      { label: 'A new case', answer: 'She answered in two minutes.' },
      { label: 'Her Thursday', answer: 'She answered in one minute.' },
    ],
    best: 0,
    scene: (choice) => {
      const [sent, reply] = CHATS[choice] ?? CHATS[0];
      return (
        <span className="story__chat">
          <span>{sent}</span>
          <span>
            <em>
              <i />
              <i />
              <i />
            </em>
            <b>{reply}</b>
          </span>
        </span>
      );
    },
  },
  opsReports: {
    ask: 'How many new patients came today?',
    choices: [
      { label: '8', answer: 'More. 14, the most this week.' },
      { label: '11', answer: 'More. 14, the most this week.' },
      { label: '14', answer: 'Exactly. The most this week.' },
    ],
    best: 2,
    scene: () => (
      <span className="story__chart">
        {[0.5, 0.35, 0.62, 0.45, 0.7, 0.55, 1].map((value, index) => (
          <i key={index} style={at(index, { '--v': value })} />
        ))}
      </span>
    ),
  },
  ai: {
    ask: 'Can I write to Kira and Hilda?',
    choices: [
      { label: 'Yes, ask them', answer: 'Sent. Kira answered first.' },
      { label: 'Not now', answer: 'Fine. Nothing goes out without your yes.' },
    ],
    best: 0,
    scene: (choice) => (
      <span className="story__faces">
        {(['KB', 'HW'] as const).map((initials, index) =>
          face(initials, COVER[index] ?? '', index, choice ? 'no' : 'yes'),
        )}
      </span>
    ),
  },
};
