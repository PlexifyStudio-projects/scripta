import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { MyPatient } from '@/features/emr/myPatients';

interface MyPatientsViewProps {
  patients: readonly MyPatient[];
  onOpen: () => void;
}

/** Los pacientes asignados a la terapeuta, y solo esos. */
export function MyPatientsView({ patients, onOpen }: MyPatientsViewProps) {
  const [search, setSearch] = useState('');
  const shown = patients.filter(({ name, city }) =>
    `${name} ${city}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="mine">
      <p className="mine__title">My Patients</p>
      <div className="mine__search">
        <label>
          <Icon name="search" />
          <input
            type="search"
            aria-label="Search by name or city"
            placeholder="Search by name or city…"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
          />
        </label>
        <span>
          <Icon name="check" /> Active
        </span>
      </div>
      <div className="mine__table">
        <table>
          <thead>
            <tr>
              {['Name', 'Agency', 'Address', 'Cert period', 'Chart'].map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map(({ name, agency, city, period, isNew }) => (
              <tr key={name} data-new={isNew}>
                <th scope="row">
                  <span translate="no">{name}</span>
                  {isNew && <em>New</em>}
                </th>
                <td>{agency}</td>
                <td>{city}</td>
                <td>{period}</td>
                <td>
                  <button type="button" aria-label={`Open ${name}`} onClick={onOpen}>
                    View profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Showing <b>{shown.length}</b> of 12 patients
        </p>
      </div>
    </div>
  );
}
