import type { CSSProperties, ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import type { FieldName } from '@/features/emr/facesheet';
import {
  facesheet,
  history,
  homebound,
  reasons,
  therapies,
} from '@/features/emr/facesheet';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReferralDemo } from '@/features/emr/useReferralDemo';

export type Reading = 'facesheet' | 'history';

/** Lo que tarda la lectura de muestra. En la aplicación son de 10 a 35 segundos. */
const READING = 1900;
/** Lo que tarda en crear al paciente */
const SAVING = 1300;
/** En los móviles la hoja baja sola siguiendo lo que se rellena. Lo que se queda en cada sitio */
const PAUSE = 2100;
const tours: Record<Reading, readonly string[]> = {
  facesheet: ['patient', 'period', 'medical', 'therapy'],
  history: ['medical', 'therapy'],
};

interface ReferralViewProps {
  /** Se hace sola, con un ratón que lo enseña */
  plays?: boolean;
  onRead?: ((read: readonly Reading[]) => void) | undefined;
  /** Este paciente ya está creado */
  created?: boolean;
  onCreate: () => void;
}

/** El alta de un paciente, como en la aplicación: la IA lee el documento y rellena la hoja. */
export function ReferralView({
  plays = false,
  created = false,
  onRead,
  onCreate,
}: ReferralViewProps) {
  const [saving, setSaving] = useState(false);
  const save = useCallback(() => {
    setSaving(true);
  }, []);
  const [reading, setReading] = useState<Reading | null>(null);
  const [read, setRead] = useState<readonly Reading[]>([]);
  const [attached, setAttached] = useState<readonly Reading[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const attach = useCallback((name: Reading) => {
    setAttached((now) => [...now, name]);
  }, []);
  const show = useCallback((selector: string) => {
    const root = rootRef.current;
    const view = root?.closest('.emr__view');
    const target = selector === '.referral' ? root : root?.querySelector(selector);
    if (!root || !view || !target) return;
    const scale = root.getBoundingClientRect().width / root.offsetWidth || 1;
    const apart = target.getBoundingClientRect().top - view.getBoundingClientRect().top;
    view.scrollBy({ top: apart / scale - 12, behavior: 'smooth' });
  }, []);
  const narrow = useMediaQuery('(width < 48rem)');
  const demo = useReferralDemo(rootRef, plays, narrow ? PAUSE * 2 : 0, {
    attach,
    read: setReading,
    show,
    create: save,
  });

  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => {
      setSaving(false);
      onCreate();
    }, SAVING);
    return () => {
      clearTimeout(timer);
    };
  }, [saving, onCreate]);

  useEffect(() => {
    if (!reading) return;
    const timer = setTimeout(() => {
      const next = [...read, reading];
      setRead(next);
      onRead?.(next);
      setReading(null);
    }, READING);
    return () => {
      clearTimeout(timer);
    };
  }, [reading, read, onRead]);

  // Lo que se acaba de rellenar queda a la vista, sin mover la página.
  useEffect(() => {
    const last = read.at(-1);
    if (!last) return;
    if (!narrow) {
      show('.referral__banner');
      return;
    }
    // El dedo mueve la página, no la hoja: al acabar se deja a la vista lo que toca pulsar.
    const stops = [
      ...tours[last].map((tone) => `[data-tone='${tone}']`),
      read.length > 1 ? '.referral__create' : '.referral',
    ];
    const timers = stops.map((stop, index) =>
      setTimeout(() => {
        show(stop);
      }, index * PAUSE),
    );
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [read, show, narrow]);

  const filled = read.includes('facesheet');
  const checked = read.includes('history');
  const values = { ...(filled && facesheet), ...(checked && history) };
  const order = Object.keys(values);

  const field = (
    name: FieldName,
    label: string,
    { hint = '', wide = false, optional = false } = {},
  ) => {
    const [value, verify] = values[name] ?? [];
    return (
      <div
        className="referral__field"
        data-wide={wide}
        style={{ '--i': order.indexOf(name) } as CSSProperties}
      >
        <dt>
          {label}
          {!optional && <b aria-label="required"> **</b>}
          {value && <em data-check={verify === true}>{verify ? 'Verify' : 'AI'}</em>}
        </dt>
        <dd>{value ? <span key={value}>{value}</span> : <i>{hint}</i>}</dd>
      </div>
    );
  };
  const options = (
    list: readonly (readonly [label: string, chosen: boolean])[],
    on: boolean,
  ) => (
    <ul className="referral__options">
      {list.map(([label, chosen]) => (
        <li key={label} data-on={on && chosen}>
          <i>{on && chosen && <Icon name="check" />}</i>
          {label}
        </li>
      ))}
    </ul>
  );
  const document = (name: Reading, title: string, file: string, note: string) => {
    const busy = reading === name;
    const done = read.includes(name);
    const here = !demo.waiting || attached.includes(name);
    return (
      <div
        className="referral__doc"
        data-doc={name}
        data-state={busy ? 'reading' : done ? 'done' : 'ready'}
      >
        <p>
          <Icon name="orders" />
          <strong>{title}</strong>
          <em>
            <Icon name="spark" /> AI
          </em>
        </p>
        <span key={String(here)} className="referral__file" data-here={here}>
          <Icon name={here ? 'chart' : 'plus'} />
          {here ? file : `Drop the ${title} here`}
        </span>
        <button
          type="button"
          disabled={reading !== null || done || !here}
          onClick={() => {
            setReading(name);
          }}
        >
          <Icon name={done ? 'check' : 'spark'} />
          {busy ? `Reading ${title}…` : done ? 'Filled' : `Fill from ${title}`}
        </button>
        <small>{note}</small>
      </div>
    );
  };
  const box = (
    icon: IconName,
    tone: string,
    title: string,
    note: string,
    body: ReactNode,
  ) => (
    <section className="referral__box" data-tone={tone} aria-label={title}>
      <p>
        <Icon name={icon} />
        <span>
          <strong>{title}</strong>
          <small>{note}</small>
        </span>
      </p>
      {body}
    </section>
  );

  return (
    <div ref={rootRef} className="referral">
      <h3>New Patient Referral</h3>
      {box(
        'orders',
        'documents',
        'Supporting Documents',
        'Upload the Facesheet for AI auto-fill, plus any supporting documents by type',
        <div className="referral__docs">
          {document(
            'facesheet',
            'Facesheet',
            'facesheet.pdf',
            'This can take 10 to 35 seconds. The Facesheet is stored with the referral.',
          )}
          {document(
            'history',
            'Medical History',
            'medical-history.pdf',
            'Fills what a Facesheet lacks: PMH, homebound status and reasons for referral.',
          )}
          <div className="referral__other">
            <strong>Other</strong>
            <span className="referral__file">
              <Icon name="plus" /> Add document
            </span>
            <p>
              <Icon name="invoice" />
              <span>
                <strong>Extra Rates</strong>
                <small>None agreed yet</small>
              </span>
            </p>
          </div>
        </div>,
      )}
      {read.length > 0 && (
        <p className="referral__banner" role="status">
          <Icon name="spark" />
          The AI filled these fields. Check the ones marked Verify before you submit.
        </p>
      )}
      <div className="referral__columns">
        {box(
          'person',
          'patient',
          'Patient Information',
          'Basic demographic and contact details',
          <dl>
            {field('first', 'First name', { hint: 'Enter patient’s first name' })}
            {field('last', 'Last name', { hint: 'Enter patient’s last name' })}
            {field('birth', 'Date of birth', { hint: 'MM/DD/YYYY', wide: true })}
            {field('address', 'Full address', {
              hint: 'Street address, city, state, zip code',
              wide: true,
            })}
            {field('phone', 'Primary phone number', { hint: '(123) 456-7890' })}
            {field('contact', 'Emergency contact', {
              hint: 'Full name and phone',
              optional: true,
            })}
          </dl>,
        )}
        {box(
          'calendar',
          'period',
          'Care Period Information',
          'Insurance and certification period details',
          <dl>
            {field('payor', 'Payor type', { hint: 'e.g. Medicare', wide: true })}
            {field('start', 'Certification start', { hint: 'MM/DD/YYYY' })}
            {field('end', 'Certification end', { hint: 'MM/DD/YYYY' })}
            <p className="referral__info">
              The end date is calculated for a 60-day certification period when the start
              date is set.
            </p>
            {field('physician', 'Physician', { hint: 'Enter referring physician' })}
            {field('agency', 'Agency', { hint: 'Select Agency' })}
            {field('nurse', 'Nurse manager', { hint: 'Enter nurse manager name' })}
          </dl>,
        )}
        {box(
          'note',
          'medical',
          'Medical Information',
          'Clinical details and healthcare providers',
          <dl>
            {field('diagnosis', 'Nursing diagnosis', {
              hint: 'Enter complete nursing diagnosis',
              wide: true,
            })}
            {field('pmh', 'Past medical history (PMH)', {
              hint: 'Enter patient’s relevant past medical history',
              wide: true,
            })}
            <div className="referral__field" data-wide="true">
              <dt>
                Homebound status<b aria-label="required"> **</b>
              </dt>
              <dd>{options(homebound, checked)}</dd>
            </div>
          </dl>,
        )}
        {box(
          'shield',
          'therapy',
          'Therapy Information',
          'Treatment requirements and therapeutic disciplines',
          <dl>
            <div className="referral__field" data-wide="true">
              <dt>
                Reasons for referral<b aria-label="required"> **</b>
              </dt>
              <dd>{options(reasons, checked)}</dd>
            </div>
            {therapies.map(([key, name, visits, roles]) => (
              <div key={key} className="referral__therapy" data-pair={key}>
                <p>
                  <strong>{name}</strong>
                  <span>
                    Approved visits <b>{filled ? visits : 0}</b>
                  </span>
                </p>
                {roles.map(([code, job, chosen]) => {
                  const on = filled && chosen !== undefined;
                  return (
                    <div key={code}>
                      <span className="referral__role" data-on={on}>
                        <i>{on && <Icon name="check" />}</i>
                        <span>
                          <strong>{code}</strong>
                          <small>{job}</small>
                        </span>
                      </span>
                      {on && (
                        <span className="referral__pick">
                          <small>Select {code} Therapist</small>
                          <b translate="no">{chosen}</b>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </dl>,
        )}
      </div>
      <div className="referral__end">
        <button
          type="button"
          className="referral__create"
          data-state={saving ? 'saving' : created ? 'created' : undefined}
          disabled={!filled || saving || created}
          onClick={save}
        >
          {saving ? <i /> : <Icon name="check" />}
          {saving
            ? 'Creating Patient…'
            : created
              ? 'Patient created'
              : 'Create Patient Referral'}
        </button>
      </div>
      {demo.mouse && (
        <span
          className="referral__mouse"
          data-down={demo.mouse.down}
          style={{ '--x': demo.mouse.x, '--y': demo.mouse.y } as CSSProperties}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24">
            <path d="M5 2.5v17l4.600-4.200 3 6.700 3.200-1.400-3-6.500 6.200-.4z" />
          </svg>
          {demo.mouse.file && (
            <b>
              <Icon name="chart" />
              {demo.mouse.file}
            </b>
          )}
        </span>
      )}
    </div>
  );
}
