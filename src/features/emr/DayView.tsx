import type { IconName } from '@/components/ui/Icon/Icon';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';

type Visit = readonly [
  time: string,
  left: string,
  name: string,
  address: string,
  type: string,
];

const week: readonly {
  day: string;
  date: number;
  visits: readonly Visit[];
}[] = [
  { day: 'Sun', date: 6, visits: [] },
  {
    day: 'Mon',
    date: 7,
    visits: [
      ['9:00 AM', 'Completed', 'Petrov, Anton', '214 Sample St, Glendale', 'Follow Up'],
      ['11:15 AM', 'Completed', 'Linden, Marta', '9 Demo Way, Pasadena', 'Follow Up'],
    ],
  },
  {
    day: 'Tue',
    date: 8,
    visits: [
      [
        '10:00 AM',
        'Completed',
        'Alvarado, Rosalind',
        '88 Demo Ave, Pasadena',
        'Evaluation',
      ],
      ['1:30 PM', 'Completed', 'Castell, Iris', '402 Example Rd, Burbank', 'Evaluation'],
    ],
  },
  {
    day: 'Wed',
    date: 9,
    visits: [
      ['9:30 AM', 'Completed', 'Whitlow, June', '31 Test Ave, Arcadia', 'Follow Up'],
    ],
  },
  {
    day: 'Thu',
    date: 10,
    visits: [
      ['10:15 AM', 'Now', 'Alvarado, Rosalind', '88 Demo Ave, Pasadena', 'Follow Up'],
      [
        '11:30 AM',
        '1 hour left',
        'Castell, Iris',
        '402 Example Rd, Burbank',
        'Reassessment',
      ],
      ['2:00 PM', '4 hours left', 'Okonjo, Tobias', '17 Test Ln, Altadena', 'Discharge'],
    ],
  },
  {
    day: 'Fri',
    date: 11,
    visits: [
      ['9:00 AM', 'Tomorrow', 'Petrov, Anton', '214 Sample St, Glendale', 'Follow Up'],
      ['10:45 AM', 'Tomorrow', 'Linden, Marta', '9 Demo Way, Pasadena', 'Follow Up'],
    ],
  },
  { day: 'Sat', date: 12, visits: [] },
];
const TODAY = 10;

interface DayViewProps {
  /** El paciente ya firmó la visita de ahora */
  signed: boolean;
  onPatients: () => void;
  onReferral: () => void;
  onChart: () => void;
}

/** El inicio de la terapeuta: lo pendiente y su semana. */
export function DayView({ signed, onPatients, onReferral, onChart }: DayViewProps) {
  const [date, setDate] = useState(TODAY);
  const cards: readonly {
    icon: IconName;
    title: string;
    note: string;
    action: string;
    tone?: string;
    value?: number;
    onOpen: () => void;
  }[] = [
    {
      icon: 'team',
      title: 'My Active Patients',
      note: 'Assigned to you',
      action: 'View my patients',
      value: 12,
      onOpen: onPatients,
    },
    {
      icon: 'spark',
      title: 'New Referral With AI',
      note: 'From the facesheet',
      action: 'Start a new admission',
      tone: 'ai',
      onOpen: onReferral,
    },
    {
      icon: 'calendar',
      title: 'Rosalind’s Calendar',
      note: 'Visits by frequency',
      action: 'Open calendar',
      tone: 'sign',
      onOpen: onChart,
    },
  ];

  return (
    <div className="day">
      <div className="day__hello">
        <p>
          Welcome back, <span translate="no">Pablo Lavoe</span>
        </p>
        <span>
          <Icon name="calendar" /> Thursday, December 10
        </span>
      </div>
      <ul className="day__cards">
        {cards.map(({ icon, title, note, action, tone, value, onOpen }) => (
          <li key={title}>
            <button type="button" data-tone={tone} onClick={onOpen}>
              <span>
                <i>
                  <Icon name={icon} />
                </i>
                <strong>{title}</strong>
                <small>{note}</small>
                {value && <b>{value}</b>}
              </span>
              <span>
                {action}
                <Icon name="next" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="day__title">
        <Icon name="calendar" /> My Schedule <span>Dec 6 to Dec 12, 2026</span>
      </p>
      <ul className="day__week">
        {week.map(({ day, date: number, visits }) => (
          <li key={day}>
            <button
              type="button"
              aria-pressed={number === date}
              onClick={() => {
                setDate(number);
              }}
            >
              <small>{day}</small>
              {number}
              {visits.length > 0 && <b>{visits.length}</b>}
            </button>
          </li>
        ))}
      </ul>
      <ul key={date} className="day__visits">
        {week
          .find((item) => item.date === date)
          ?.visits.map(([time, left, name, address, type]) => {
            const state = signed && left === 'Now' ? 'Completed' : left;
            return (
              <li key={time}>
                <span className="day__time">{time}</span>
                <span className="day__left" data-left={state}>
                  {state}
                </span>
                <strong translate="no">{name}</strong>
                <span className="day__address">
                  <Icon name="map" />
                  {address}
                </span>
                <em>{type}</em>
              </li>
            );
          })}
        {week.find((item) => item.date === date)?.visits.length === 0 && (
          <li className="day__free">No visits. Enjoy the day.</li>
        )}
      </ul>
    </div>
  );
}
