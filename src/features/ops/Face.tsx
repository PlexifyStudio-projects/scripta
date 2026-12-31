import { Icon } from '@/components/ui/Icon/Icon';
import { Orb } from '@/features/ops/Orb';
import type { Thread } from '@/features/ops/threads';
import { spoken } from '@/features/ops/threads';

const icons = { agency: 'home', team: 'team' } as const;

/** La cara de una conversación: las iniciales en el color de su disciplina. */
export function Face({
  thread: { name, kind, discipline },
  ai = false,
}: {
  thread: Pick<Thread, 'name' | 'kind' | 'discipline'>;
  ai?: boolean;
}) {
  return (
    <span
      className={`face${discipline ? ` discipline--${discipline.toLowerCase()}` : ''}`}
      data-kind={kind}
      aria-hidden="true"
    >
      <i>
        {kind === 'agency' || kind === 'team' ? (
          <Icon name={icons[kind]} />
        ) : (
          spoken(name).replace(/[^A-Z]/g, '')
        )}
      </i>
      {ai && <Orb />}
    </span>
  );
}
