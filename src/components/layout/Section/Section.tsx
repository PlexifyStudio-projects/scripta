import type { ReactNode } from 'react';
import { useRef } from 'react';
import { Arrival } from '@/components/layout/Section/Arrival';
import type { PageKey } from '@/config/pages';
import { SplitText } from '@/components/ui/SplitText/SplitText';
import { usePointerLight } from '@/hooks/usePointerLight';
import { classNames } from '@/utils/classNames';

interface SectionProps {
  title: string;
  intro?: ReactNode;
  /** split: título a la izquierda y contenido a la derecha. stack: uno sobre otro. */
  layout?: 'split' | 'stack';
  /** Fondo de la sección */
  tone?: 'white' | 'mist' | 'night';
  /** Aviso corto sobre el título */
  tag?: string;
  action?: ReactNode;
  /** Parte de Scripta de la que habla: la línea que llega la dibuja con su color */
  stop?: PageKey;
  children: ReactNode;
}

export function Section({
  title,
  intro,
  layout = 'split',
  tone = 'white',
  tag,
  action,
  stop,
  children,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  usePointerLight(ref);

  return (
    <section
      ref={ref}
      className={classNames('section', `section--${layout}`, `section--${tone}`)}
    >
      <div className="section__inner">
        <Arrival page={stop} />
        <div className="section__heading">
          <div className="section__title">
            {tag && (
              <p className="tag" data-reveal="rise">
                {tag}
              </p>
            )}
            <h2>
              <SplitText>{title}</SplitText>
            </h2>
          </div>
          {(intro !== undefined || action !== undefined) && (
            <div className="section__intro" data-reveal="rise">
              {intro && <p>{intro}</p>}
              {action}
            </div>
          )}
        </div>
        <div className="section__content" data-reveal="open" data-enter={stop}>
          {children}
        </div>
      </div>
    </section>
  );
}
