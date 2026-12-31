import type { CSSProperties, ReactNode } from 'react';
import { useRef } from 'react';
import { CalendarScene } from '@/features/journey/CalendarScene';
import { CosignScene } from '@/features/journey/CosignScene';
import { InvoiceScene } from '@/features/journey/InvoiceScene';
import { ReferralScene } from '@/features/journey/ReferralScene';
import { settledAt, steps } from '@/features/journey/steps';
import { VisitScene } from '@/features/journey/VisitScene';

const scenes: Record<(typeof steps)[number], ReactNode> = {
  Referral: <ReferralScene />,
  Calendar: <CalendarScene />,
  Visit: <VisitScene />,
  'Co-sign': <CosignScene />,
  Invoice: <InvoiceScene />,
};

const at = (step: number) => ({ '--step': step }) as CSSProperties;

/**
 * Un caso de principio a fin. Al bajar, la página avanza de lado y cada escena se
 * completa con el desplazamiento; en los móviles, cada una sube y tapa a la anterior. Todo el
 * movimiento es CSS.
 */
export function Journey() {
  const rootRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    const root = rootRef.current;
    const view = windowRef.current;
    if (!root || !view) return;
    const room = root.offsetHeight - view.offsetHeight;
    const smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    const track = view.firstElementChild;
    if (track && getComputedStyle(track).flexDirection === 'column') {
      window.scrollTo({
        top:
          root.getBoundingClientRect().top +
          window.scrollY +
          (track.clientHeight / steps.length) * index,
        behavior: smooth,
      });
      return;
    }
    // Con sitio de sobra, el recorrido va ligado a la página; sin él, se desliza solo.
    if (room > view.offsetHeight)
      window.scrollTo({
        top: root.getBoundingClientRect().top + window.scrollY + room * settledAt(index),
        behavior: smooth,
      });
    else view.scrollTo({ left: view.offsetWidth * index, behavior: smooth });
  };

  return (
    <section
      ref={rootRef}
      className="journey"
      aria-label="One case, from referral to invoice"
    >
      <span className="journey__in" data-thread="end" />
      <h2 className="visually-hidden">One case, from referral to invoice</h2>
      <div ref={windowRef} className="journey__window">
        <div className="journey__track">
          <svg
            className="journey__ink"
            viewBox="0 0 5000 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              d="M0 655C140 675 300 690 420 640S560 130 720 130 930 180 965 400 990 640 1000 655C1140 675 1300 690 1420 640S1560 130 1720 130 1930 180 1965 400 1990 640 2000 655C2140 675 2300 690 2420 640S2560 130 2720 130 2930 180 2965 400 2990 640 3000 655C3140 675 3300 690 3420 640S3560 130 3720 130 3930 180 3965 400 3990 640 4000 655C4140 675 4300 690 4420 640S4560 130 4720 130 4930 180 4965 400 4990 640 5000 655"
            />
          </svg>
          {steps.map((name, index) => (
            <article
              key={name}
              className={`scene scene--${name.toLowerCase()}`}
              style={at(index)}
            >
              <div className="scene__inner">{scenes[name]}</div>
            </article>
          ))}
        </div>
        <ol className="journey__rail">
          {steps.map((name, index) => (
            <li key={name} style={at(index)}>
              <button
                type="button"
                onClick={() => {
                  goTo(index);
                }}
              >
                {name}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <span className="journey__out" data-thread="start" />
    </section>
  );
}
