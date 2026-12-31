import type { CSSProperties } from 'react';
import { Fragment } from 'react';

interface SplitTextProps {
  children: string;
}

/** Un título que entra palabra por palabra, cada una desde debajo de su renglón. */
export function SplitText({ children }: SplitTextProps) {
  const words = children.split(' ');
  return (
    <span className="split" data-reveal="words">
      {words.map((word, index) => (
        <Fragment key={`${word}-${String(index)}`}>
          <span className="split__word">
            <span className="split__inner" style={{ '--i': index } as CSSProperties}>
              {word}
            </span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  );
}
