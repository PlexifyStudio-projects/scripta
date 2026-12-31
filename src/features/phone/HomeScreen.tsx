import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import { classNames } from '@/utils/classNames';

const week = [
  ['Sun', 6, 0],
  ['Mon', 7, 3],
  ['Tue', 8, 2],
  ['Wed', 9, 4],
  ['Thu', 10, 3],
  ['Fri', 11, 2],
  ['Sat', 12, 0],
] as const;

const visits = [
  ['10:15 AM', 'Now', 'Alvarado, Rosalind', 'Pasadena, CA', 'Follow Up'],
  ['11:30 AM', '1 hour left', 'Castell, Iris', 'Burbank, CA', 'Reassessment'],
  ['2:00 PM', '4 hours left', 'Okonjo, Tobias', 'Altadena, CA', 'Discharge'],
] as const;

interface CardProps {
  icon: IconName;
  title: string;
  note: string;
  action: string;
  tone?: 'ai' | 'sign';
  value?: string;
  onOpen?: (() => void) | undefined;
}

function Card({ icon, title, note, action, tone, value, onOpen }: CardProps) {
  const className = classNames('therapist__card', tone && `therapist__card--${tone}`);
  const content = (
    <>
      <span className="therapist__card-top">
        <span className="therapist__card-icon">
          <Icon name={icon} />
        </span>
        <span>
          <strong>{title}</strong>
          <small>{note}</small>
        </span>
        {value && <b>{value}</b>}
      </span>
      <span className="therapist__card-action">
        {action}
        <Icon name="next" />
      </span>
    </>
  );
  return onOpen ? (
    <button type="button" className={className} onClick={onOpen}>
      {content}
    </button>
  ) : (
    <div className={className}>{content}</div>
  );
}

interface HomeScreenProps {
  done?: boolean;
  /** Sin estas funciones, la pantalla solo se mira */
  onNote?: () => void;
  onSign?: () => void;
}

/** El inicio de la terapeuta, igual que en la aplicación. */
export function HomeScreen({ done = false, onNote, onSign }: HomeScreenProps) {
  return (
    <div className="therapist">
      <div className="therapist__bar">
        <span className="therapist__tool">
          <Icon name="menu" />
        </span>
        <span className="therapist__tool">
          <Icon name="message" />
        </span>
        <span className="therapist__tool">
          <Icon name="bell" />
        </span>
        <span className="therapist__me">PL</span>
      </div>
      <div className="therapist__body">
        <p className="therapist__date">
          <Icon name="calendar" />
          <span>
            <small>Thursday</small>
            December 10, 2026
          </span>
        </p>
        <p className="therapist__hello">
          Welcome back, <span translate="no">Pablo Lavoe</span>
        </p>
        <Card
          icon="team"
          title="My Active Patients"
          note="Assigned to you"
          action="View my patients"
          value="12"
        />
        <Card
          icon="spark"
          title="Fill Your Notes With AI"
          note="AI-powered note drafting"
          action="Start drafting"
          tone="ai"
          onOpen={onNote}
        />
        <Card
          icon="note"
          title="Collect A Patient Signature"
          note="Sign a visit without leaving here"
          action="Collect signature"
          tone="sign"
          onOpen={onSign}
        />
        <p className="therapist__section">
          <Icon name="calendar" />
          My Schedule
        </p>
        <ul className="therapist__week">
          {week.map(([day, date, count]) => (
            <li key={day} data-today={date === 10}>
              <small>{day}</small>
              {date}
              {count > 0 && <b>{count}</b>}
            </li>
          ))}
        </ul>
        <ul className="therapist__visits">
          {visits.map(([time, left, name, place, type], index) => (
            <li key={name}>
              <span className="therapist__time">{time}</span>
              <span className="therapist__type">{type}</span>
              <strong translate="no">{name}</strong>
              <small>{place}</small>
              <em>{index === 0 && done ? 'Completed' : left}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
