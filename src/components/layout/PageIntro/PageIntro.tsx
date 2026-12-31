import type { CSSProperties, ReactNode } from 'react';
import { useRef } from 'react';
import { LOGO_STROKE } from '@/components/ui/Logo/logoStroke';
import { SplitText } from '@/components/ui/SplitText/SplitText';
import { usePointerLight } from '@/hooks/usePointerLight';
import { classNames } from '@/utils/classNames';

interface PageIntroProps {
  title: string;
  /** Lo que se ve al lado: un trozo del producto */
  visual: ReactNode;
  /** Las páginas de Operations van de noche */
  night?: boolean;
  /** Aviso corto sobre el título */
  tag?: string;
  action?: ReactNode;
  children: ReactNode;
}

/** A partir de aquí, el título va en un cuerpo menor */
const SHORT_TITLE = 32;

/** Cada pieza entra un poco después de la anterior */
const after = (ms: number) => ({ '--reveal-delay': `${String(ms)}ms` }) as CSSProperties;

export function PageIntro({
  title,
  visual,
  night = false,
  tag,
  action,
  children,
}: PageIntroProps) {
  const ref = useRef<HTMLElement>(null);
  usePointerLight(ref);

  return (
    <header ref={ref} className={classNames('page-intro', night && 'page-intro--night')}>
      <div className="page-intro__stage" aria-hidden="true">
        <svg viewBox="8 4 24 29">
          <path pathLength={1} d={LOGO_STROKE} />
        </svg>
      </div>
      <div className="page-intro__inner">
        <div className="page-intro__words">
          {tag && (
            <p className="tag" data-reveal="rise">
              {tag}
            </p>
          )}
          <h1
            className={classNames(
              'page-intro__title',
              title.length > SHORT_TITLE && 'page-intro__title--long',
            )}
          >
            <SplitText>{title}</SplitText>
          </h1>
          <p className="page-intro__text" data-reveal="rise" style={after(260)}>
            {children}
          </p>
          {action && (
            <div className="page-intro__action" data-reveal="rise" style={after(400)}>
              {action}
            </div>
          )}
        </div>
        <div className="page-intro__visual" data-reveal="stage">
          {visual}
        </div>
      </div>
      <span className="page-intro__out" data-thread="start" />
    </header>
  );
}
