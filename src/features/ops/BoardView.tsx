import { Fragment, lazy, Suspense, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import { HeaderSearch } from '@/features/ops/HeaderSearch';
import type { CaseRow } from '@/features/ops/sheet';
import {
  disciplines,
  HANDOFF_PATIENT,
  newcomer,
  sheetAt,
  statuses,
  week,
  zipOf,
} from '@/features/ops/sheet';
import type { Filter } from '@/features/ops/SheetFilters';
import { SheetFilters } from '@/features/ops/SheetFilters';
import { SheetRow } from '@/features/ops/SheetRow';

const AreaMap = lazy(async () => {
  const module = await import('@/features/ops/AreaMap');
  return { default: module.AreaMap };
});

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
const tones = { yes: 'confirmed', asking: 'asked', needed: 'needed' } as const;

/** La hoja: una fila por paciente y una columna por disciplina, día a día. */
export function BoardView({ handoff }: { handoff: Handoff }) {
  const [filters, setFilters] = useState<readonly Filter[]>([]);
  const [day, setDay] = useState<number | null>(TODAY);
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState(false);
  const [byStatus, setByStatus] = useState(false);
  const [cell, setCell] = useState({ patient: HANDOFF_PATIENT, column: 1 });
  /** Abierto en general, en un paciente o en una de sus casillas */
  const [map, setMap] = useState<{ row?: CaseRow; column?: number } | null>(null);

  const [mapped, setMapped] = useState(false);

  const now = [...(added ? [newcomer] : []), ...sheetAt(handoff)];
  const days = week.map((entry, index) =>
    index === TODAY ? { ...entry, rows: now } : entry,
  );
  const everyone = days.toReversed().flatMap((entry) => entry.rows);
  const rows = day === null ? everyone : (days[day]?.rows ?? []);
  const wanted = query.trim().toLowerCase();
  const states = filters.filter((filter) => filter !== 'urgent');
  const shown = rows.filter(
    ({ status, urgent, patient, place, agency }) =>
      (states.length === 0 || states.some((state) => state === status)) &&
      (!filters.includes('urgent') || urgent) &&
      `${patient} ${place} ${agency}`.toLowerCase().includes(wanted),
  );
  const groups = byStatus
    ? [...statuses, ['done', 'Complete'] as const]
        .map(
          ([status, label]) =>
            [label, shown.filter((row) => row.status === status)] as const,
        )
        .filter(([, list]) => list.length > 0)
    : [['', shown] as const];
  const picked = shown.find(({ patient }) => patient === cell.patient);
  const inside = picked?.cells[cell.column];

  return (
    <div className="case-sheet">
      <HeaderSearch label="Search the sheet" value={query} onChange={setQuery} />
      <SheetFilters
        days={days}
        day={day}
        rows={rows}
        filters={filters}
        added={added}
        mapIsNew={!mapped}
        onDay={setDay}
        onFilter={(next) => {
          setFilters(
            filters.includes(next)
              ? filters.filter((filter) => filter !== next)
              : [...filters, next],
          );
        }}
        onMap={() => {
          setMapped(true);
          setMap({});
        }}
        onAdd={() => {
          setAdded(true);
          setDay(TODAY);
          setFilters([]);
          setQuery('');
        }}
      />
      <div className="case-sheet__paper">
        <div className="case-sheet__tools">
          <div role="group" aria-label="Order">
            {[false, true].map((value) => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={byStatus === value}
                onClick={() => {
                  setByStatus(value);
                }}
              >
                <Icon name={value ? 'list' : 'board'} />
                {value ? 'By status' : 'Sheet order'}
              </button>
            ))}
          </div>
          {picked && inside && (
            <p>
              <b>{disciplines[cell.column]}</b>
              <span>
                <span translate="no">{picked.patient}</span>:{' '}
                {inside[1] ? `${inside[1]}, ${tones[inside[0]]}` : tones[inside[0]]}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMap({ row: picked, column: cell.column });
                }}
              >
                <Icon name="map" />
                Who is close
              </button>
            </p>
          )}
        </div>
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
              {groups.map(([label, list]) => (
                <Fragment key={label}>
                  {label && (
                    <tr className="case-sheet__band">
                      <th scope="rowgroup" colSpan={columns.length}>
                        {label} <span>{list.length}</span>
                      </th>
                    </tr>
                  )}
                  {list.map((row) => (
                    <SheetRow
                      key={`${row.patient}${row.at}`}
                      row={row}
                      active={row.patient === cell.patient ? cell.column : null}
                      onCell={(column) => {
                        setCell({ patient: row.patient, column });
                      }}
                      onMap={() => {
                        setMap({ row });
                      }}
                    />
                  ))}
                </Fragment>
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
      {map && (
        <section className="case-sheet__map" aria-label="Who can reach">
          <Suspense>
            <AreaMap
              key={map.row?.patient}
              patient={
                map.row && {
                  name: map.row.patient,
                  place: map.row.place,
                  zip: zipOf(map.row.place),
                  discipline:
                    map.column === undefined ? undefined : disciplines[map.column],
                }
              }
            />
          </Suspense>
          <button
            type="button"
            aria-label="Close the map"
            onClick={() => {
              setMap(null);
            }}
          >
            <Icon name="close" />
          </button>
        </section>
      )}
    </div>
  );
}
