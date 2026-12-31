import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';
import { Choices } from '@/components/ui/Choices/Choices';
import { Icon } from '@/components/ui/Icon/Icon';
import { MediaSlot } from '@/components/ui/MediaSlot/MediaSlot';
import { SigningPhone } from '@/features/phone/SigningPhone';
import { TodayPhone } from '@/features/phone/TodayPhone';
import { Suite } from '@/features/suite/Suite';

interface Group {
  name: string;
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
    promise: 'Finish the note before you leave the house, and have your evening back.',
    gains: [
      'The day’s patients on your phone, even offline',
      'Tests that add themselves up',
      'Save your signature once. It goes on every note',
    ],
    media: 'therapist-at-home',
    alt: 'A therapist working with a patient at home',
    focus: '60% 38%',
    screen: (
      <div className="audience__phones">
        <TodayPhone />
        <SigningPhone signed onSign={() => undefined} />
      </div>
    ),
  },
  {
    name: 'Starting your own',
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
      <Choices
        chosen={chosen}
        onChoose={setChosen}
        items={groups.map(({ name, promise, gains }) => ({
          name,
          content: (
            <>
              <p>{promise}</p>
              <ul>
                {gains.map((gain) => (
                  <li key={gain}>
                    <Icon name="check" />
                    {gain}
                  </li>
                ))}
              </ul>
            </>
          ),
        }))}
      />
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
