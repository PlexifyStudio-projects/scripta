import { AppFrame } from '@/features/app/AppFrame';
import { sampleVisits } from '@/features/app/sampleChart';
import { VisitBadge } from '@/features/app/VisitBadge';

/** Semanas de domingo a sábado, del 29 de noviembre al 2 de enero. */
const days = Array.from({ length: 35 }, (_, index) => {
  const date = new Date(2026, 10, 29 + index);
  const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return {
    label,
    day: date.getDate(),
    visit: sampleVisits.find((visit) => visit.date === label),
  };
});
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface ScheduleContentProps {
  view?: 'list' | 'calendar';
  /** Con estas acciones, la pantalla se puede usar */
  onView?: (view: 'list' | 'calendar') => void;
  onOpen?: () => void;
}

export function ScheduleContent({ view = 'list', onView, onOpen }: ScheduleContentProps) {
  const other = view === 'list' ? 'calendar' : 'list';
  return (
    <div className="app-schedule">
      <div className="app-schedule__banner">
        <strong>Scheduled therapy visits</strong>
        <span>12/04/26 – 02/01/27</span>
      </div>
      <div className="app-schedule__body">
        <div className="app-schedule__tools">
          <span className="app-schedule__frequency">
            PT <strong>1w1 2w4</strong> from 12/06 to 01/09
          </span>
          {onView ? (
            <button
              type="button"
              className="app-schedule__action"
              onClick={() => {
                onView(other);
              }}
            >
              View {other}
            </button>
          ) : (
            <span className="app-schedule__action">View {other}</span>
          )}
        </div>
        {view === 'list' ? (
          <ul className="app-schedule__visits">
            {sampleVisits.map(({ date, time, type, by, code, status }) => (
              <li key={date}>
                <div>
                  <strong>{type}</strong>
                  <VisitBadge status={status} />
                </div>
                <p>
                  <strong>{date}</strong> {time}
                </p>
                <p>
                  <span className={`badge discipline--${code.toLowerCase()}`}>
                    {code}
                  </span>{' '}
                  {by}
                </p>
                {onOpen && type === 'Initial evaluation' && (
                  <button type="button" className="app-schedule__open" onClick={onOpen}>
                    Open the note
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="app-calendar">
            {weekdays.map((name) => (
              <span key={name} className="app-calendar__weekday">
                {name}
              </span>
            ))}
            {days.map(({ label, day, visit }) => (
              <div key={label} className="app-calendar__day">
                <span>{day}</span>
                {visit && (
                  <span
                    className="app-calendar__visit"
                    data-status={visit.status}
                    title={visit.status}
                  >
                    {visit.code} {visit.time.split(' ')[0]}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ScheduleScreen() {
  return (
    <AppFrame
      tab="Schedule"
      label="The visits scheduled for a patient in December: one evaluation and five follow ups, each with its date, clinician and status"
    >
      <ScheduleContent />
    </AppFrame>
  );
}
