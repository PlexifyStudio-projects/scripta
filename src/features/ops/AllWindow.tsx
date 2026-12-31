import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Module } from '@/features/ops/modules';
import { modules } from '@/features/ops/modules';
import type { OpsView } from '@/features/ops/OpsWindow';
import { today, week } from '@/features/ops/sheet';
import { Sky } from '@/features/ops/Sky';

/** Las cuatro cosas que se miran primero */
const live: readonly (readonly [OpsView, string, number, string])[] = [
  ['board', 'Patients', today.length, 'came in today'],
  ['restaff', 'Restaffs', 5, 'to cover'],
  ['ai', 'ScriptaAI', 4, 'waiting for a reply'],
  ['messages', 'Chats', 2, 'to read'],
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
  const [about, setAbout] = useState<Module | null>(null);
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
  const groups = modules
    .map(
      ([group, list]) =>
        [
          group,
          list.filter(({ name, note }) =>
            `${name} ${note}`.toLowerCase().includes(wanted),
          ),
        ] as const,
    )
    .filter(([, list]) => list.length > 0);

  return (
    <section className="all" aria-label="Everything" data-open={open} inert={!open}>
      <Sky time={time} />
      <header className="all__head">
        <h3>Everything</h3>
        <p>Brightwell sample agency</p>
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
      {!wanted && (
        <ul className="all__live">
          {live.map(([view, name, count, note], index) => (
            <li key={name} style={{ '--i': index } as CSSProperties}>
              <button
                type="button"
                onClick={() => {
                  onOpen(view);
                }}
              >
                <span translate={view === 'ai' ? 'no' : undefined}>{name}</span>
                <strong>{count}</strong>
                <small>{note}</small>
                {view === 'board' && (
                  <span className="all__bars" aria-hidden="true">
                    {week.map(({ day, rows }) => (
                      <i
                        key={day}
                        style={{ '--v': rows.length / most } as CSSProperties}
                      />
                    ))}
                  </span>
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
                  <button
                    type="button"
                    aria-pressed={about === module}
                    onClick={() => {
                      if (module.view) onOpen(module.view);
                      else setAbout(about === module ? null : module);
                    }}
                    onPointerEnter={() => {
                      setAbout(module);
                    }}
                  >
                    <Icon name={module.icon} />
                    <span>
                      <strong>{module.name}</strong>
                      <small>{module.note}</small>
                    </span>
                    {module.count && <em>{module.count}</em>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && <p>Nothing with that name. Try “chats” or “map”.</p>}
      </div>
      <p className="all__about" aria-live="polite">
        {about ? (
          <span key={about.name}>
            <strong>{about.name}</strong> {about.about}
          </span>
        ) : (
          <span>Point at any of them to see what it does.</span>
        )}
      </p>
    </section>
  );
}
