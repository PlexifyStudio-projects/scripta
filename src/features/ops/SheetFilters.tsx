import { Icon } from '@/components/ui/Icon/Icon';
import type { CaseRow, CaseStatus, SheetDay } from '@/features/ops/sheet';
import { statuses } from '@/features/ops/sheet';

export type Filter = CaseStatus | 'urgent';

/** Los estados que piden algo, en rayitas de colores bajo el día. */
function Marks({ rows }: { rows: readonly CaseRow[] }) {
  return (
    <i className="day-marks" aria-hidden="true">
      {statuses.map(([status]) => {
        const count = rows.filter((row) => row.status === status).length;
        return (
          count > 0 && <i key={status} data-status={status} style={{ flexGrow: count }} />
        );
      })}
    </i>
  );
}

interface SheetFiltersProps {
  days: readonly SheetDay[];
  /** `null`: todos */
  day: number | null;
  rows: readonly CaseRow[];
  filters: readonly Filter[];
  added: boolean;
  /** Nadie ha abierto el mapa todavía */
  mapIsNew: boolean;
  onDay: (day: number | null) => void;
  onFilter: (filter: Filter) => void;
  onMap: () => void;
  onAdd: () => void;
}

/** La barra de la hoja, en tres grupos: qué día, qué estado y qué hacer. */
export function SheetFilters({
  days,
  day,
  rows,
  filters,
  added,
  mapIsNew,
  onDay,
  onFilter,
  onMap,
  onAdd,
}: SheetFiltersProps) {
  return (
    <div className="sheet-bar">
      <div className="sheet-bar__days" role="group" aria-label="Days">
        <button
          type="button"
          aria-pressed={day === null}
          onClick={() => {
            onDay(null);
          }}
        >
          All
        </button>
        {days.map((entry, index) => {
          const [weekday, date] = entry.day.split(' ');
          return (
            <button
              key={entry.day}
              type="button"
              aria-pressed={day === index}
              aria-label={`${entry.day}, ${String(entry.rows.length)} patients`}
              title={`${String(entry.rows.length)} patients`}
              onClick={() => {
                onDay(day === index ? null : index);
              }}
            >
              <small>{index === days.length - 1 ? 'today' : weekday}</small>
              <b>{date}</b>
              <Marks rows={entry.rows} />
            </button>
          );
        })}
      </div>
      <div className="sheet-bar__states" role="group" aria-label="Filter by status">
        {statuses.map(([status, label]) => (
          <button
            key={status}
            type="button"
            data-status={status}
            aria-pressed={filters.includes(status)}
            onClick={() => {
              onFilter(status);
            }}
          >
            <i />
            <b>{rows.filter((row) => row.status === status).length}</b>{' '}
            <span>{label}</span>
          </button>
        ))}
        <button
          type="button"
          data-status="urgent"
          aria-pressed={filters.includes('urgent')}
          onClick={() => {
            onFilter('urgent');
          }}
        >
          <i />
          <b>{rows.filter((row) => row.urgent).length}</b> <span>Urgent</span>
        </button>
      </div>
      <div className="sheet-bar__acts">
        <button type="button" data-act="map" data-new={mapIsNew} onClick={onMap}>
          <Icon name="map" />
          Map
        </button>
        <button type="button" aria-label="New patient" disabled={added} onClick={onAdd}>
          <Icon name={added ? 'check' : 'plus'} />
        </button>
      </div>
    </div>
  );
}
