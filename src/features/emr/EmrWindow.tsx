import { useCallback, useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Fit } from '@/components/ui/Fit/Fit';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import { site } from '@/config/site';
import { ChartCalendarView } from '@/features/emr/ChartCalendarView';
import { CreatedToast } from '@/features/emr/CreatedToast';
import { DayView } from '@/features/emr/DayView';
import { myPatients, referred } from '@/features/emr/myPatients';
import { MyPatientsView } from '@/features/emr/MyPatientsView';
import type { Reading } from '@/features/emr/ReferralView';
import { ReferralView } from '@/features/emr/ReferralView';

export type EmrView = 'day' | 'patients' | 'calendar' | 'referral';

const menu: readonly (readonly [EmrView, string, IconName])[] = [
  ['day', 'My Schedule', 'home'],
  ['patients', 'My Patients', 'team'],
  ['calendar', 'Calendar', 'calendar'],
  ['referral', 'New Referral', 'spark'],
];

/** Lo que mide la ventana reducida */
const MINI = [430, 712] as const;

interface EmrWindowProps {
  initial?: EmrView;
  /** El paciente ya firmó la visita de ahora */
  signed?: boolean;
  /** El alta de un paciente se hace sola la primera vez */
  plays?: boolean;
  onRead?: (read: readonly Reading[]) => void;
  /** En los móviles va reducida, al lado de otra cosa */
  mini?: boolean;
}

/** La cuenta de una terapeuta en el ordenador, con las pantallas de la aplicación. */
export function EmrWindow({
  initial = 'day',
  signed = false,
  plays = false,
  onRead,
  mini = false,
}: EmrWindowProps) {
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));
  const [view, setView] = useState(initial);
  const [created, setCreated] = useState(false);
  const [told, setTold] = useState(false);
  const create = useCallback(() => {
    setCreated(true);
    setTold(true);
  }, []);
  const open = (next: EmrView) => () => {
    setView(next);
  };

  return (
    <Fit width={1040} height={640} small={mini ? MINI : undefined}>
      <div
        className="emr"
        role="group"
        aria-label="A therapist’s account in Scripta, with sample patients"
        data-view={view}
      >
        <div className="emr__bar">
          <p className="emr__brand" translate="no">
            <Logo />
            <span>{site.name}</span>
          </p>
          <div className="emr__menu">
            {menu.map(([name, label, icon]) => (
              <button
                key={name}
                type="button"
                data-name={name}
                aria-pressed={name === view}
                onClick={open(name)}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <p className="emr__me">
            <span>PL</span>
            <span>
              <strong translate="no">Pablo Lavoe</strong>
              <small>PT</small>
            </span>
          </p>
        </div>
        <div key={view} className="emr__view">
          {view === 'day' && (
            <DayView
              signed={signed}
              onPatients={open('patients')}
              onReferral={open('referral')}
              onChart={open('calendar')}
            />
          )}
          {view === 'patients' && (
            <MyPatientsView
              patients={created ? [referred, ...myPatients] : myPatients}
              onOpen={open('calendar')}
            />
          )}
          {view === 'calendar' && <ChartCalendarView signed={signed} />}
          {view === 'referral' && (
            <ReferralView
              plays={plays && moves && !created}
              created={created}
              onRead={onRead}
              onCreate={create}
            />
          )}
        </div>
        {told && (
          <CreatedToast
            patient="Luis Nava, ID #1048"
            onClose={() => {
              setTold(false);
            }}
          />
        )}
      </div>
    </Fit>
  );
}
