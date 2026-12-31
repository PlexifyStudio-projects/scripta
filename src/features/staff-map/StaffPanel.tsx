import type { Person } from '@/features/staff-map/staff';
import { disciplines, initials } from '@/features/staff-map/staff';
import { classNames } from '@/utils/classNames';

export interface StaffRow {
  person: Person;
  miles?: number;
}

interface StaffPanelProps {
  title: string;
  hint: string;
  rows: readonly StaffRow[];
  /** Cuántos se ven de cada disciplina */
  shown: number;
  chosen?: number | undefined;
  onAll: (discipline: Person['discipline']) => void;
  onPerson: (person: Person) => void;
  onReset?: (() => void) | undefined;
}

const about = ({ person, miles }: StaffRow): string => {
  if (miles !== undefined)
    return miles < 1 ? 'Under 1 mile away' : `${miles.toFixed(1)} miles away`;
  if (person.away) return 'Away today';
  return person.id % 3 === 0 ? 'Can take patients' : `Lives in ${person.city}`;
};

export function StaffPanel({
  title,
  hint,
  rows,
  shown,
  chosen,
  onAll,
  onPerson,
  onReset,
}: StaffPanelProps) {
  return (
    <div className="staff-panel">
      <div className="staff-panel__top" aria-live="polite">
        <h3>{title}</h3>
        <p>{hint}</p>
        {onReset && (
          <button type="button" className="staff-panel__link" onClick={onReset}>
            Show everyone
          </button>
        )}
      </div>
      <div
        className="staff-panel__list"

        role="group"
        aria-label="Therapists"
      >
        {disciplines.map((code) => {
          const group = rows.filter(({ person }) => person.discipline === code);
          if (group.length === 0) return null;
          return (
            <section key={code} className={`discipline--${code.toLowerCase()}`}>
              <h4>
                {code} <span>{group.length}</span>
                {group.length > shown && (
                  <button
                    type="button"
                    className="staff-panel__link"
                    onClick={() => {
                      onAll(code);
                    }}
                  >
                    See all {group.length}
                  </button>
                )}
              </h4>
              <ul>
                {group.slice(0, shown).map((row) => (
                  <li key={row.person.id}>
                    <button
                      type="button"
                      aria-pressed={row.person.id === chosen}
                      onClick={() => {
                        onPerson(row.person);
                      }}
                    >
                      <span
                        className={classNames(
                          'staff-panel__face',
                          row.person.away && 'staff-panel__face--away',
                        )}
                      >
                        {initials(row.person.name)}
                      </span>
                      <span>
                        <strong>{row.person.name}</strong>
                        <small>{about(row)}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
