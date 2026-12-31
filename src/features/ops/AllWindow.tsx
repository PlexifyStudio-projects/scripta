import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import { ModuleRow } from '@/features/ops/ModuleRow';
import { modules } from '@/features/ops/modules';
import type { OpsView } from '@/features/ops/OpsWindow';
import { today, week } from '@/features/ops/sheet';
import { Sky } from '@/features/ops/Sky';

/** Las cuatro cosas que se miran primero */
const live: readonly (readonly [OpsView, string, number, string, IconName])[] = [
  ['board', 'Patients', today.length, 'came in today', 'person'],
  ['restaff', 'Restaffs', 5, 'to cover', 'swap'],
  ['messages', 'Chats', 3, 'unread messages', 'message'],
  ['reports', 'Reports', 60, 'cases this week', 'report'],
];
const most = Math.max(...week.map(({ rows }) => rows.length));

interface AllWindowProps {
  open: boolean;
  time: number;
  onOpen: (view: OpsView) => void;
  onClose: () => void;
}

/** «All»: la ventana que sale del menú con todo lo que tiene Operations. */
export function AllWindow({ open, time, onOpen, onClose }: AllWindowProps) {
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (!open) return;
    const onKey = ({ key }: KeyboardEvent) => {
      if (key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
  const wanted = query.trim().toLowerCase();
  const fits = (...words: string[]) => words.join(' ').toLowerCase().includes(wanted);
  const big = live.filter(([, name, , note]) => fits(name, note));
  const groups = modules
    .map(([group, list]) => [group, list.filter((m) => fits(m.name, m.note))] as const)
    .filter(([, list]) => list.length > 0);

  return (
    <section className="all" aria-label="Everything" data-open={open} inert={!open}>
      <Sky time={time} />
      <header className="all__head">
        <div>
          <h3>Everything</h3>
          <p>Brightwell sample agency</p>
        </div>
        <label>
          <Icon name="search" />
          <input
            type="search"
            aria-label="Find a module"
            placeholder="Find a module"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
        </label>
        <button type="button" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
      </header>
      {big.length > 0 && (
        <ul className="all__live">
          {big.map(([view, name, count, note, icon], index) => (
            <li key={name} style={{ '--i': index } as CSSProperties}>
              <button
                type="button"
                onClick={() => {
                  onOpen(view);
                }}
              >
                <span>{name}</span>
                <strong>{count}</strong>
                <small>{note}</small>
                {view === 'board' ? (
                  <span className="all__bars" aria-hidden="true">
                    {week.map(({ day, rows }) => (
                      <i
                        key={day}
                        style={{ '--v': rows.length / most } as CSSProperties}
                      />
                    ))}
                  </span>
                ) : (
                  <Icon name={icon} />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="all__groups">
        {groups.map(([group, list], index) => (
          <section
            key={group}
            aria-label={group}
            style={{ '--i': index + 3 } as CSSProperties}
          >
            <h4>{group}</h4>
            <ul>
              {list.map((module) => (
                <li key={module.name}>
                  <ModuleRow module={module} onOpen={onOpen} onClose={onClose} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && big.length === 0 && (
          <p>Nothing with that name. Try “chats” or “map”.</p>
        )}
      </div>
    </section>
  );
}
