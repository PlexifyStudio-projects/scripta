import { useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import type { QueueName } from '@/features/ops/queues';
import { queues } from '@/features/ops/queues';

/** Lo que hace el botón de cada lista, y cómo queda después */
const actions: Record<QueueName, readonly [IconName, string, string]> = {
  calls: ['phone', 'Call back', 'Calling'],
  out: ['clock', 'Do not send', 'Stopped'],
  campaigns: ['voice', 'See answers', '38 said yes'],
};
/** Llamadas, lo que va a salir y las campañas: la misma lista, cada una con su botón. */
export function ChatQueue({ name, query }: { name: QueueName; query: string }) {
  const [done, setDone] = useState<readonly string[]>([]);
  const [icon, action, after] = actions[name];
  const wanted = query.trim().toLowerCase();
  const rows = queues[name].filter((row) => row.join(' ').toLowerCase().includes(wanted));
  return (
    <ul className="chat-queue">
      {rows.map(([who, what, when]) => (
        <li key={who}>
          <i>
            <Icon name={icon} />
          </i>
          <span>
            <strong>{who}</strong>
            <small>{what}</small>
          </span>
          <time>{when}</time>
          <button
            type="button"
            disabled={done.includes(who)}
            onClick={() => {
              setDone([...done, who]);
            }}
          >
            {done.includes(who) ? after : action}
          </button>
        </li>
      ))}
      {rows.length === 0 && <li>Nothing with that name.</li>}
    </ul>
  );
}
