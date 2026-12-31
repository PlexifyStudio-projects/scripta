const people = [
  { name: 'Pablo L.', code: 'PT', from: 0, to: 2, note: 'Back January 11', patients: 9 },
  {
    name: 'Otto L.',
    code: 'PTA',
    from: 3,
    to: 5,
    note: 'Away from January 18',
    patients: 14,
  },
  { name: 'Greta F.', code: 'OT', from: 0, to: 0, note: 'Taking patients', patients: 6 },
  { name: 'Zeno W.', code: 'COTA', from: 0, to: 0, note: 'At their limit', patients: 18 },
  {
    name: 'Hana B.',
    code: 'ST',
    from: 0,
    to: 6,
    note: 'On pause, no return date',
    patients: 0,
  },
] as const;
const weeks = ['Dec 28', 'Jan 4', 'Jan 11', 'Jan 18', 'Jan 25', 'Feb 1'];

export function TimeOff() {
  return (
    <figure className="time-off">
      <div className="time-off__scroll">
        <div className="time-off__weeks" aria-hidden="true">
          {weeks.map((week) => (
            <span key={week}>{week}</span>
          ))}
        </div>
        <ul>
          {people.map(({ name, code, from, to, note, patients }) => (
            <li key={name} className="time-off__person">
              <span className="time-off__name">
                <span className={`badge discipline--${code.toLowerCase()}`}>{code}</span>
                <strong>{name}</strong>
              </span>
              <span className="time-off__bar" aria-hidden="true">
                {to > from && (
                  <span
                    style={{
                      insetInlineStart: `${String((from / 6) * 100)}%`,
                      width: `${String(((to - from) / 6) * 100)}%`,
                    }}
                  />
                )}
              </span>
              <span className="time-off__note">
                {note}. {patients} active patients.
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>Invented team. Striped weeks are time away.</figcaption>
    </figure>
  );
}
