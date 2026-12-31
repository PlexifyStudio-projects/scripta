import { Peek } from '@/features/showcase/Peek';
import type { ShowcaseItem } from '@/features/showcase/showcase';

/** De dos a cuatro puntos a la vez, con piezas de distinto tamaño. */
export function Mosaic({ items }: { items: readonly ShowcaseItem[] }) {
  return (
    <ul className="mosaic" data-count={items.length}>
      {items.map(({ name, detail, peek }) => (
        <li key={name}>
          <div>
            <h3>{name}</h3>
            <p>{detail}</p>
          </div>
          <Peek peek={peek} />
        </li>
      ))}
    </ul>
  );
}
