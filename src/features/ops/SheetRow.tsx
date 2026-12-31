import { Icon } from '@/components/ui/Icon/Icon';
import type { CaseRow } from '@/features/ops/sheet';
import { disciplines, newcomer } from '@/features/ops/sheet';

interface SheetRowProps {
  row: CaseRow;
  /** La columna de la casilla elegida, si es de esta fila */
  active: number | null;
  onCell: (column: number) => void;
  onMap: () => void;
}

/** Una fila de la hoja: el paciente, sus casillas y lo que hace falta para llegar. */
export function SheetRow({ row, active, onCell, onMap }: SheetRowProps) {
  return (
    <tr data-fresh={row === newcomer}>
      <th scope="row" data-status={row.status}>
        <span translate="no">{row.patient}</span>
        {row.urgent && <Icon name="bolt" />}
        <small>{row.at}</small>
      </th>
      {row.cells.map((cell, index) => (
        <td key={disciplines[index]} data-tone={cell?.[0]} data-active={active === index}>
          {cell && (
            <button
              key={cell.join()}
              type="button"
              onClick={() => {
                onCell(index);
              }}
            >
              <i>{cell[0] === 'yes' && <Icon name="check" />}</i>
              {cell[1] ?? 'Needed'}
              {!!cell[2] && <small>+{cell[2]}</small>}
            </button>
          )}
        </td>
      ))}
      <td>{row.note}</td>
      <td>
        <button
          type="button"
          className="case-sheet__place"
          title="See who is close"
          onClick={onMap}
        >
          <Icon name="map" />
          {row.place}
        </button>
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
  );
}
