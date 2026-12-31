import type { PointerEvent } from 'react';
import { useRef, useState } from 'react';
import { VisitBadge } from '@/features/app/VisitBadge';
import type { Dot } from '@/features/sign/stroke';
import { strokeLength, strokePath } from '@/features/sign/stroke';
import { SAMPLE_SIGNATURE } from '@/features/sign/sampleSignature';
import { classNames } from '@/utils/classNames';

const VIEW = { width: 480, height: 220 };
/** Un toque accidental no cuenta como firma */
const SHORTEST = 90;
const SAMPLE = <path d={SAMPLE_SIGNATURE} transform="translate(64 48) scale(1.2)" />;

/** Quien visita la página firma la nota y ve todo lo que esa firma pone en marcha. */
export function SignNote() {
  const padRef = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<readonly (readonly Dot[])[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [sample, setSample] = useState(false);
  const [signed, setSigned] = useState(false);

  const dotAt = (event: PointerEvent): Dot | undefined => {
    const box = padRef.current?.getBoundingClientRect();
    if (!box) return undefined;
    return {
      x: ((event.clientX - box.left) / box.width) * VIEW.width,
      y: ((event.clientY - box.top) / box.height) * VIEW.height,
    };
  };
  const finish = () => {
    if (!drawing) return;
    setDrawing(false);
    const drawn = strokes.reduce((sum, stroke) => sum + strokeLength(stroke), 0);
    if (drawn > SHORTEST) setSigned(true);
  };

  const ink = sample
    ? SAMPLE
    : strokes.map((stroke, index) => <path key={index} d={strokePath(stroke)} />);
  const signature = signed && (
    <svg
      className="sign__copy"
      viewBox={`0 0 ${String(VIEW.width)} ${String(VIEW.height)}`}
    >
      {ink}
    </svg>
  );

  return (
    <div className={classNames('sign', signed && 'sign--signed')}>
      <svg
        className="sign__ink"
        viewBox="0 0 1200 560"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path pathLength={1} d="M600 280C420 280 460 120 250 120" />
        <path pathLength={1} d="M600 280C420 280 460 440 250 440" />
        <path pathLength={1} d="M600 280C780 280 740 120 950 120" />
        <path pathLength={1} d="M600 280C780 280 740 440 950 440" />
      </svg>

      <div className="sign__pad">
        <p>
          <strong>PT initial evaluation</strong>
          <span>
            {signed ? 'Finalized' : 'The patient signs here, with a finger or a mouse'}
          </span>
        </p>
        <svg
          ref={padRef}
          viewBox={`0 0 ${String(VIEW.width)} ${String(VIEW.height)}`}
          role="img"
          aria-label={signed ? 'Signed' : 'Signature area'}
          onPointerDown={(event) => {
            if (signed) return;
            const dot = dotAt(event);
            if (!dot) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            setDrawing(true);
            setStrokes([...strokes, [dot]]);
          }}
          onPointerMove={(event) => {
            const dot = dotAt(event);
            const last = strokes.at(-1);
            if (!drawing || !dot || !last) return;
            setStrokes([...strokes.slice(0, -1), [...last, dot]]);
          }}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          <line x1="40" x2="440" y1="172" y2="172" />
          {ink}
        </svg>
        {signed ? (
          <button
            type="button"
            onClick={() => {
              setStrokes([]);
              setSample(false);
              setSigned(false);
            }}
          >
            Sign again
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSample(true);
              setSigned(true);
            }}
          >
            Sign as the patient
          </button>
        )}
      </div>

      <div className="sign__paper sign__paper--chart">
        <h3>Patient chart</h3>
        <p>Evaluation, Dec 10</p>
        <div className="sign__line">{signature}</div>
      </div>
      <div className="sign__paper sign__paper--calendar">
        <h3>Calendar</h3>
        <p className="sign__row">
          Dec 10, 9:15 am <VisitBadge status={signed ? 'Completed' : 'Scheduled'} />
        </p>
        <p className="sign__row">
          Dec 17, 2:10 pm <VisitBadge status="Scheduled" />
        </p>
      </div>
      <div className="sign__paper sign__paper--invoice">
        <h3>Agency invoice</h3>
        <p className="sign__row">
          Evaluation{' '}
          <strong className="sign__amount">{signed ? '$120.00' : '$0.00'}</strong>
        </p>
        <p className="sign__row sign__row--total">
          This period <strong>{signed ? '$760.00' : '$640.00'}</strong>
        </p>
      </div>
      <div className="sign__paper sign__paper--payslip">
        <h3>Therapist payslip</h3>
        <p className="sign__row">
          Evaluation{' '}
          <strong className="sign__amount">{signed ? '$85.00' : '$0.00'}</strong>
        </p>
        <p className="sign__row sign__row--total">
          This period <strong>{signed ? '$525.00' : '$440.00'}</strong>
        </p>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {signed &&
          'Signed. The chart has the signature, the visit is completed, the invoice adds $120 and the payslip adds $85.'}
      </p>
    </div>
  );
}
