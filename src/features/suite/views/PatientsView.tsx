import { useState } from 'react';
import { CERTIFICATION_DAYS, patients } from '@/features/suite/suiteData';
import { DisciplineTag } from '@/features/suite/views/DisciplineTag';

export function PatientsView() {
  const [search, setSearch] = useState('');
  const found = patients.filter(({ name, agency }) =>
    `${name} ${agency}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="suite-list">
      <input
        className="suite-search"
        type="search"
        aria-label="Search sample patients"
        placeholder="Search patients or agencies"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
        }}
      />
      <ul className="suite-table suite-table--patients">
        {found.map(({ name, agency, disciplines, ends, left, used, approved }) => (
          <li key={name}>
            <p>
              <strong>{name}</strong>
              <span>{agency}</span>
            </p>
            <p className="suite-table__tags">
              {disciplines.map((code) => (
                <DisciplineTag key={code} code={code} />
              ))}
            </p>
            <p>
              <span>Period ends {ends}</span>
              <progress max={CERTIFICATION_DAYS} value={CERTIFICATION_DAYS - left}>
                {left} days left
              </progress>
            </p>
            <p className="suite-table__end">
              <strong>
                {used} of {approved}
              </strong>
              <span>visits</span>
            </p>
          </li>
        ))}
      </ul>
      {found.length === 0 && (
        <p className="suite-empty">No sample patient has that name. Try “Alvarado”.</p>
      )}
    </div>
  );
}
