import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import { MediaSlot } from '@/components/ui/MediaSlot/MediaSlot';
import { SigningPhone } from '@/features/phone/SigningPhone';
import { TodayPhone } from '@/features/phone/TodayPhone';
import { Suite } from '@/features/suite/Suite';

interface Group {
  name: string;
  icon: IconName;
  /** Para quién es, en dos o tres palabras */
  who: string;
  promise: string;
  gains: readonly string[];
  media: string;
  alt: string;
  /** Qué parte de la foto no se puede perder al recortarla */
  focus: string;
  screen: ReactNode;
}

const groups: readonly Group[] = [
  {
    name: 'Therapists',
    icon: 'person',
    who: 'You and your day',
    promise: 'Finish the note before you leave the house, and have your evening back.',
    gains: [
      'The day’s patients on your phone, even offline',
      'Tests that add themselves up',
      'Save your signature once. It goes on every note',
    ],
    media: 'home-visit',
    alt: 'A therapist helps a man stand up in his living room, full of books and pictures',
    focus: '100% 40%',
    screen: (
      <div className="audience__phones">
        <TodayPhone />
        <SigningPhone signed onSign={() => undefined} />
      </div>
    ),
  },
  {
    name: 'Starting your own',
    icon: 'spark',
    who: 'Your first patients',
    promise: 'Your first patient and your first invoice, without hiring an office.',
    gains: [
      'New patients filled in from their papers',
      'Each signed visit goes on the invoice',
      'Add therapists when you grow. Nothing to move',
    ],
    media: 'clinic-team',
    alt: 'Two clinicians look at the day’s visits on a tablet',
    focus: '50% 12%',
    screen: <Suite initial="accounting" />,
  },
  {
    name: 'Staffing companies',
    icon: 'team',
    who: 'Agencies and pay',
    promise: 'Cover the case, bill the agency and pay the therapist from the same visit.',
    gains: [
      'Rates by agency and by therapist',
      'What each agency owes, and since when',
      'Payslips ready to email',
    ],
    media: 'staffing-office',
    alt: 'A staffing coordinator at work',
    focus: '70% 20%',
    screen: <Suite initial="accounting" />,
  },
  {
    name: 'Clinics and hospitals',
    icon: 'shield',
    who: 'The whole staff',
    promise: 'See every patient, every therapist and every pending note.',
    gains: [
      'Certifications in order of urgency',
      'Assistants’ notes in one list to co-sign',
      'Who opened what, on the record',
    ],
    media: 'clinic-team',
    alt: 'A clinic team reviewing the day’s visits',
    focus: '50% 12%',
    screen: <Suite initial="certifications" />,
  },
];

/** Cada público elige el suyo y ve su pantalla. */
export function Audience() {
  const [chosen, setChosen] = useState(0);
  const group = groups[chosen] ?? groups[0];

  return (
    <div className="audience">
      <div className="audience__pick">
        <div className="audience__tabs" role="group" aria-label="Who are you?">
          {groups.map(({ name, icon, who }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => {
                setChosen(index);
              }}
            >
              <Icon name={icon} />
              <strong>{name}</strong>
              <span>{who}</span>
            </button>
          ))}
        </div>
        {group && (
          <div key={group.name} className="audience__gains" aria-live="polite">
            <p>{group.promise}</p>
            <ul>
              {group.gains.map((gain) => (
                <li key={gain}>
                  <Icon name="check" />
                  {gain}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {group && (
        <div key={group.name} className="audience__stage">
          <div
            className="audience__photo"
            style={{ '--focus': group.focus } as CSSProperties}
          >
            <MediaSlot name={group.media} alt={group.alt} width={1600} height={1200} />
          </div>
          <div className="audience__screen">{group.screen}</div>
        </div>
      )}
    </div>
  );
}
