const tabs = [
  'General Info',
  'Medical Info',
  'Disciplines',
  'Schedule',
  'Exercises',
  'Documents',
  'Orders',
];
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** 2w4: dos visitas por semana durante cuatro semanas. */
const visits: Partial<
  Record<number, readonly [type: string, time: string, done: boolean]>
> = {
  8: ['Evaluation', '10:00', true],
  10: ['Follow Up', '10:15', false],
  15: ['Follow Up', '10:00', false],
  17: ['Follow Up', '10:15', false],
  22: ['Follow Up', '9:30', false],
  23: ['Follow Up', '10:15', false],
  29: ['Follow Up', '10:00', false],
  31: ['Discharge', '10:15', false],
};
const weeks = [6, 13, 20, 27];
const LAST_DAY = 31;
const TODAY = 10;

/** El calendario de una paciente: cada semana contada contra lo aprobado. */
export function ChartCalendarView({ signed }: { signed: boolean }) {
  return (
    <div className="chart-calendar">
      <p className="chart-calendar__name">
        <strong translate="no">Alvarado, Rosalind</strong> <em>Active</em>
      </p>
      <ul className="chart-calendar__tabs">
        {tabs.map((tab) => (
          <li key={tab} data-on={tab === 'Schedule'}>
            {tab}
          </li>
        ))}
      </ul>
      <div className="chart-calendar__sheet">
        <p>
          <strong>Scheduled therapy visits</strong>
          <span>PT 2w4</span>
          <span>12/07/26 to 02/04/27</span>
        </p>
        <ol>
          <li aria-hidden="true">Week</li>
          {days.map((day) => (
            <li key={day}>{day}</li>
          ))}
          {weeks.map((first) => {
            const dates = days.map((_, index) => first + index);
            const count = dates.filter((date) => visits[date]).length;
            return [
              <li key={`week-${String(first)}`} className="chart-calendar__count">
                <b>
                  {count}/{count}
                </b>
              </li>,
              ...dates.map((date) => {
                const visit = visits[date];
                const done = visit?.[2] === true || (date === TODAY && signed);
                return (
                  <li
                    key={date}
                    data-visit={visit ? (done ? 'done' : 'next') : undefined}
                    data-today={date === TODAY}
                  >
                    {date > LAST_DAY ? date - LAST_DAY : date}
                    {visit && (
                      <span>
                        <strong>{visit[0]}</strong>
                        {visit[1]}
                      </span>
                    )}
                  </li>
                );
              }),
            ];
          })}
        </ol>
      </div>
    </div>
  );
}
