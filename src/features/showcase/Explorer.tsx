import { useState } from 'react';
import { Choices } from '@/components/ui/Choices/Choices';
import { Peek } from '@/features/showcase/Peek';
import type { ShowcaseItem } from '@/features/showcase/showcase';
import { classNames } from '@/utils/classNames';

interface ExplorerProps {
  items: readonly ShowcaseItem[];
  /** La pantalla a la izquierda y las opciones a la derecha */
  flipped?: boolean;
}

/** Se elige un punto y se ve su pantalla en grande. */
export function Explorer({ items, flipped = false }: ExplorerProps) {
  const [chosen, setChosen] = useState(0);
  const item = items[chosen] ?? items[0];

  return (
    <div className={classNames('explorer', flipped && 'explorer--flipped')}>
      <Choices
        compact
        items={items.map(({ name, detail }) => ({ name, content: <p>{detail}</p> }))}
        chosen={chosen}
        onChoose={setChosen}
      />
      {item && (
        <div className="explorer__stage">
          <Peek key={item.name} peek={item.peek} />
        </div>
      )}
    </div>
  );
}
