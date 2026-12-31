import type { CSSProperties } from 'react';
import type { PeekData } from '@/features/showcase/showcase';
import { SAMPLE_SIGNATURE } from '@/features/sign/sampleSignature';

function PeekBody({ peek }: { peek: PeekData }) {
  switch (peek.kind) {
    case 'fields':
      return (
        <dl className="peek__fields">
          {peek.rows.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      );
    case 'rows':
      return (
        <ul className="peek__rows">
          {peek.rows.map(([name, detail, state, tone = 'info']) => (
            <li key={name}>
              <span>
                <strong>{name}</strong>
                {detail && <small>{detail}</small>}
              </span>
              {state && <em data-tone={tone}>{state}</em>}
            </li>
          ))}
        </ul>
      );
    case 'meter':
      return (
        <ul className="peek__meters">
          {peek.rows.map(([name, share, value, tone = 'info']) => (
            <li key={name} data-tone={tone} style={{ '--share': share } as CSSProperties}>
              <strong>{name}</strong>
              <span>{value}</span>
            </li>
          ))}
        </ul>
      );
    case 'notice':
      return (
        <>
          <p className="peek__text">{peek.text}</p>
          <p className="peek__actions">
            {peek.actions.map((action) => (
              <span key={action}>{action}</span>
            ))}
          </p>
        </>
      );
    case 'switches':
      return (
        <ul className="peek__switches">
          {peek.rows.map(([name, on]) => (
            <li key={name} data-on={on}>
              {name}
            </li>
          ))}
        </ul>
      );
    case 'chat':
      return (
        <ul className="peek__chat">
          {peek.rows.map(([side, text]) => (
            <li key={text} data-side={side}>
              {text}
            </li>
          ))}
        </ul>
      );
    case 'paper':
      return (
        <>
          <p className="peek__text">{peek.text}</p>
          {peek.signer && (
            <p className="peek__sign">
              <svg viewBox="0 0 320 90">
                <path d={SAMPLE_SIGNATURE} />
              </svg>
              {peek.signer}
            </p>
          )}
          {peek.stamp && <p className="peek__stamp">{peek.stamp}</p>}
        </>
      );
  }
}

/** Ilustra lo que el texto de al lado ya dice; por eso no se lee en voz alta. */
export function Peek({ peek }: { peek: PeekData }) {
  return (
    <div
      className={`peek peek--${peek.kind}`}
      data-tone={peek.kind === 'notice' ? peek.tone : undefined}
      aria-hidden="true"
    >
      <p className="peek__title">{peek.title}</p>
      <PeekBody peek={peek} />
    </div>
  );
}
