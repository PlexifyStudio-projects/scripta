import { ordered } from '@/features/journey/ordered';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const visits: Record<string, readonly [time: string, code: 'pt' | 'pta']> = {
  'Dec 10': ['9:15', 'pt'],
  'Dec 15': ['2:10', 'pta'],
  'Dec 17': ['2:10', 'pta'],
  'Dec 22': ['9:00', 'pta'],
  'Dec 24': ['9:00', 'pta'],
  'Dec 29': ['10:00', 'pta'],
  'Dec 31': ['9:15', 'pta'],
  'Jan 5': ['10:00', 'pta'],
  'Jan 7': ['11:30', 'pt'],
};
const dates = Object.keys(visits);
const days = Array.from({ length: 35 }, (_, index) => {
  const date = new Date(2026, 11, 6 + index);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
});

export function CalendarScene() {
  return (
    <>
      <div className="scene__words">
        <p className="scene-calendar__code" aria-hidden="true">
          <span>1w1</span> <span>2w4</span>
        </p>
        <h3>Type the frequency. Nine visits appear.</h3>
        <p>
          One visit the first week, two a week for four. Scripta places them and counts
          every one against what was approved.
        </p>
      </div>
      <div className="scene__set scene-calendar">
        <div
          className="planner"
          role="img"
          aria-label="Five weeks with nine visits placed"
        >
          <div className="planner__head">
            <strong>Castell, Iris</strong>
            <span>9 of 9 visits placed</span>
          </div>
          <div className="planner__grid">
            {weekdays.map((name) => (
              <span key={name} className="planner__name">
                {name}
              </span>
            ))}
            {days.map((date) => {
              const visit = visits[date];
              return (
                <div key={date} className="planner__day">
                  <span>
                    {date.endsWith(' 1') || date === 'Dec 6' ? date : date.split(' ')[1]}
                  </span>
                  {visit && (
                    <strong
                      className={`planner__visit discipline--${visit[1]}`}
                      style={ordered(dates.indexOf(date))}
                    >
                      {visit[1].toUpperCase()} <span>{visit[0]}</span>
                    </strong>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
