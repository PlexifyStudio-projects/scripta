import { useRef } from 'react';
import { Link } from 'react-router';
import { Peek } from '@/features/showcase/Peek';
import type { ShowcaseItem } from '@/features/showcase/showcase';

/** Fila que se desliza de lado, de borde a borde de la ventana. */
export function Reel({ items }: { items: readonly ShowcaseItem[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const step = list?.firstElementChild?.getBoundingClientRect().width ?? 0;
    list?.scrollBy({ left: direction * step * 2 });
  };

  return (
    <div className="reel">
      <ul ref={listRef}>
        {items.map(({ name, detail, peek, to }) => (
          <li key={name}>
            <div className="reel__stage">
              <Peek peek={peek} />
            </div>
            <h3>{to ? <Link to={to}>{name}</Link> : name}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
      <div className="reel__arrows">
        {([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={direction === 1 ? 'Next' : 'Previous'}
            onClick={() => {
              move(direction);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={direction === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
