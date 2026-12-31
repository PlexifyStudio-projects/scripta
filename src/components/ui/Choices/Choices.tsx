import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

interface ChoicesProps {
  items: readonly { name: string; content: ReactNode }[];
  chosen: number;
  onChoose: (index: number) => void;
  /** Para listas de más de tres opciones */
  compact?: boolean;
}

/** Títulos grandes de los que solo uno está abierto. */
export function Choices({ items, chosen, onChoose, compact = false }: ChoicesProps) {
  return (
    <div className={classNames('choices', compact && 'choices--compact')}>
      {items.map(({ name, content }, index) => (
        <div key={name} className="choices__item" data-open={index === chosen}>
          <h3>
            <button
              type="button"
              aria-expanded={index === chosen}
              onClick={() => {
                onChoose(index);
              }}
            >
              {name}
            </button>
          </h3>
          <div className="choices__more" inert={index !== chosen}>
            <div>{content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
