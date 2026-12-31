import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

const groups = [
  { name: 'Clinical', tabs: ['General info', 'Medical info', 'Additional info'] },
  {
    name: 'Professional',
    tabs: ['Disciplines', 'Schedule', 'Exercises', 'Documents', 'Orders'],
  },
] as const;

export type AppTab = (typeof groups)[number]['tabs'][number];

interface AppFrameProps {
  /** Describe la pantalla a quien no la ve. */
  label: string;
  tab: AppTab;
  /** Si se indica, las pestañas funcionan */
  onSelect?: (tab: AppTab) => void;
  children: ReactNode;
}

/** Marco de la ficha del paciente, como en la aplicación. Paciente inventado. */
export function AppFrame({ label, tab, onSelect, children }: AppFrameProps) {
  return (
    <div
      className={classNames('app-frame', onSelect && 'app-frame--live')}
      role={onSelect ? 'group' : 'img'}
      aria-label={label}
    >
      <div className="app-frame__top">
        <span className="app-frame__logo" translate="no">
          Scripta
        </span>
        <span className="app-frame__user">
          <span>RV</span> Renata Vale
        </span>
      </div>
      <div className="app-frame__patient">
        <span className="app-frame__back">Back to patients</span>
        <strong translate="no">Alvarado, Rosalind</strong>
        <span className="app-frame__active">Active</span>
      </div>
      <div className="app-frame__tabs">
        {groups.map(({ name, tabs }) => (
          <div key={name}>
            <small>{name}</small>
            <p>
              {tabs.map((item) => {
                const className = classNames(
                  'app-frame__tab',
                  item === tab && 'app-frame__tab--current',
                );
                return onSelect ? (
                  <button
                    key={item}
                    type="button"
                    className={className}
                    aria-pressed={item === tab}
                    onClick={() => {
                      onSelect(item);
                    }}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={item} className={className}>
                    {item}
                  </span>
                );
              })}
            </p>
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
