import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import type { CaseRow, CaseStatus } from '@/features/ops/sheet';
import { disciplines, newcomer, sheetAt, week } from '@/features/ops/sheet';

const filters: readonly (readonly [CaseStatus, string])[] = [
  ['new', 'New'],
  ['agency', 'Agency'],
  ['accepted', 'Accepted'],
  ['assistant', 'Assistant'],
];
const TODAY = week.length - 1;
const columns = [
  'Patient',
  ...disciplines,
  'Notes',
  'Address',
  'Agency',
  'Said no',
  'On hold',
];

/** Cuántos hay de cada estado, en una barrita de colores. */
function StatusBar({ rows }: { rows: readonly CaseRow[] }) {
  return (
    <i className="case-sheet__share" aria-hidden="true">
      {[...filters.map(([status]) => status), 'done' as const].map((status) => {
        const count = rows.filter((row) => row.status === status).length;
        return (
          count > 0 && <i key={status} data-status={status} style={{ flexGrow: count }} />
        );
      })}
    </i>
  );
}

/** La hoja: una fila por paciente y una columna por disciplina, día a día. */
export function BoardView({ handoff }: { handoff: Handoff }) {
  const [filter, setFilter] = useState<CaseStatus | 'urgent' | null>(null);
  const [day, setDay] = useState<number | null>(TODAY);
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState(false);

  const now = [...(added ? [newcomer] : []), ...sheetAt(handoff)];
  const days = week.map((entry, index) =>
    index === TODAY ? { ...entry, rows: now } : entry,
  );
  const rows =
    day === null
      ? days.toReversed().flatMap((entry) => entry.rows)
      : (days[day]?.rows ?? []);
  const wanted = query.trim().toLowerCase();
  const shown = rows
    .filter(
      (row) => !filter || (filter === 'urgent' ? row.urgent : row.status === filter),
    )
    .filter(({ patient, place, agency }) =>
      `${patient} ${place} ${agency}`.toLowerCase().includes(wanted),
    );
  const toggle = (next: CaseStatus | 'urgent') => {
    setFilter(filter === next ? null : next);
  };

  return (
    <div className="case-sheet">
      <div className="case-sheet__days" role="group" aria-label="Day">
        <button
          type="button"
          aria-pressed={day === null}
          onClick={() => {
            setDay(null);
          }}
        >
          <small>All</small>
          <b>{days.reduce((sum, entry) => sum + entry.rows.length, 0)}</b>
          <StatusBar rows={days.flatMap((entry) => entry.rows)} />
        </button>
        {days.map((entry, index) => (
          <button
            key={entry.day}
            type="button"
            aria-pressed={day === index}
            onClick={() => {
              setDay(index);
            }}
          >
            <small>{index === TODAY ? 'Today' : entry.day}</small>
            <b>{entry.rows.length}</b>
            <StatusBar rows={entry.rows} />
          </button>
        ))}
        <label className="case-sheet__search">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Search the sheet"
            placeholder="Search the sheet"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
        </label>
      </div>
      <div className="case-sheet__chips">
        <button
          type="button"
          aria-pressed={!filter}
          onClick={() => {
            setFilter(null);
          }}
        >
          All
        </button>
        {filters.map(([status, label]) => (
          <button
            key={status}
            type="button"
            data-status={status}
            aria-pressed={filter === status}
            onClick={() => {
              toggle(status);
            }}
          >
            <b>{rows.filter((row) => row.status === status).length}</b> {label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={filter === 'urgent'}
          onClick={() => {
            toggle('urgent');
          }}
        >
          <Icon name="bolt" />
          <b>{rows.filter((row) => row.urgent).length}</b> Urgent
        </button>
        <button
          type="button"
          className="case-sheet__new"
          disabled={added}
          onClick={() => {
            setAdded(true);
            setDay(TODAY);
            setFilter(null);
            setQuery('');
          }}
        >
          <Icon name={added ? 'check' : 'plus'} />
          {added ? 'On the sheet' : 'Add patient'}
        </button>
      </div>
      <div className="case-sheet__paper">
        <div className="case-sheet__scroll">
          <table>
            <thead>
              <tr>
                {columns.map((name) => (
                  <th key={name} scope="col" data-discipline={name.toLowerCase()}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={`${row.patient}${row.at}`} data-fresh={row === newcomer}>
                  <th scope="row" data-status={row.status}>
                    <span translate="no">{row.patient}</span>
                    {row.urgent && <Icon name="bolt" />}
                    <small>{row.at}</small>
                  </th>
                  {row.cells.map((cell, index) => (
                    <td key={disciplines[index]} data-tone={cell?.[0]}>
                      {cell && (
                        <span key={cell.join()}>
                          <i>{cell[0] === 'yes' && <Icon name="check" />}</i>
                          {cell[1] ?? 'Needed'}
                          {!!cell[2] && <small>+{cell[2]}</small>}
                        </span>
                      )}
                    </td>
                  ))}
                  <td>{row.note}</td>
                  <td>
                    <span className="case-sheet__place">
                      <Icon name="map" />
                      {row.place}
                    </span>
                  </td>
                  <td>
                    <span
                      className="case-sheet__agency"
                      data-agency={row.agency.split(' ')[0]?.toLowerCase()}
                    >
                      {row.agency}
                    </span>
                  </td>
                  <td>
                    {row.no?.map((name) => (
                      <s key={name}>{name}</s>
                    ))}
                  </td>
                  <td>{row.hold}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && (
            <p className="case-sheet__empty">
              No patients here. Try another day or state.
            </p>
          )}
        </div>
        <p className="case-sheet__foot">
          {shown.length} {shown.length === 1 ? 'patient' : 'patients'}
          <span>
            <i data-tone="yes" /> Confirmed
            <i data-tone="asking" /> Asked
            <i data-tone="needed" /> Needed
          </span>
        </p>
      </div>
    </div>
  );
}
