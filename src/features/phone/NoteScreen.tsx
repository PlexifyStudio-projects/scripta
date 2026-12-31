import type { CSSProperties } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { SAMPLE_SIGNATURE, THERAPIST_SIGNATURE } from '@/features/sign/sampleSignature';

export type Dictation = 'idle' | 'recording' | 'ready';
export type NoteSection = 'vitals' | 'signature';

const vitals = [
  ['Blood pressure', '128/76', 'mmHg'],
  ['Heart rate', '72', 'bpm'],
  ['Oxygen', '97', '%'],
  ['Pain', '3', 'of 10'],
] as const;
const summary =
  'Walked 150 ft with a front-wheeled walker and standby assist. Two verbal cues for posture.';

interface NoteScreenProps {
  section: NoteSection;
  dictation?: Dictation;
  signed?: boolean;
  online?: boolean;
  onRecord?: () => void;
  onSection?: (section: NoteSection) => void;
  onSign?: () => void;
  onClose?: () => void;
}

/** La nota de la visita en el teléfono: dictar, revisar y firmar. */
export function NoteScreen({
  section,
  dictation = 'ready',
  signed = false,
  online = true,
  onRecord,
  onSection,
  onSign,
  onClose,
}: NoteScreenProps) {
  const filled = dictation === 'ready';
  const signing = section === 'signature';

  return (
    <div className="therapist therapist--note">
      <div className="therapist__note-top">
        <strong>Follow Up</strong>
        <span>
          <span translate="no">Alvarado, Rosalind</span>
          <small>Dec 10, 2026</small>
        </span>
        {onClose ? (
          <button
            type="button"
            className="therapist__close"
            aria-label="Close the note"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        ) : (
          <span className="therapist__close">
            <Icon name="close" />
          </span>
        )}
      </div>

      <div className="therapist__ai" data-dictation={dictation}>
        {dictation === 'idle' && (
          <>
            <strong>AI writes the note</strong>
            <button type="button" disabled={!onRecord} onClick={onRecord}>
              <Icon name="mic" />
              Record
            </button>
          </>
        )}
        {dictation === 'recording' && (
          <>
            <strong>Recording…</strong>
            <span className="therapist__level" aria-hidden="true">
              {[4, 9, 6, 12, 7, 10, 5, 11, 6, 8, 4].map((height, index) => (
                <i key={index} style={{ '--h': height, '--i': index } as CSSProperties} />
              ))}
            </span>
          </>
        )}
        {filled && (
          <>
            <strong>Draft ready</strong>
            <span>
              <Icon name="check" />
              Review it
            </span>
          </>
        )}
      </div>

      <div className="therapist__sections">
        <button
          type="button"
          aria-label="Previous section"
          disabled={!onSection || !signing}
          onClick={() => {
            onSection?.('vitals');
          }}
        >
          <Icon name="back" />
        </button>
        <strong>{signing ? 'Visit Signature' : 'Vital Signs'}</strong>
        <button
          type="button"
          aria-label="Next section"
          disabled={!onSection || signing}
          onClick={() => {
            onSection?.('signature');
          }}
        >
          <Icon name="next" />
        </button>
      </div>

      {signing ? (
        <div className="therapist__panel" key="signature">
          <ul className="therapist__done">
            {['Vital Signs', 'Gait training', 'Balance, 12 of 16'].map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
          <div className="therapist__pad" data-signed={signed}>
            <span>
              Please have <b translate="no">Rosalind Alvarado</b> sign below
            </span>
            <svg viewBox="0 0 320 110" aria-hidden="true">
              <path pathLength={1} d={SAMPLE_SIGNATURE} />
              <path d="M10 98h300" />
            </svg>
          </div>
          <p className="therapist__saved">
            <svg viewBox="0 0 240 90" aria-hidden="true">
              <path d={THERAPIST_SIGNATURE} />
            </svg>
            <span>
              <strong>Pablo Lavoe, PT</strong>
              <small>Already signed, from the saved signature</small>
            </span>
          </p>
        </div>
      ) : (
        <div className="therapist__panel" key="vitals" data-filled={filled}>
          <dl className="therapist__vitals">
            {vitals.map(([name, value, unit]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <b>{filled ? value : ''}</b>
                  <small>{unit}</small>
                </dd>
              </div>
            ))}
          </dl>
          <div className="therapist__text">
            <span>Gait and mobility</span>
            <p>{filled ? summary : ''}</p>
          </div>
        </div>
      )}

      <div className="therapist__foot">
        <span>Save &amp; Exit</span>
        {signing ? (
          <button type="button" data-signed={signed} onClick={onSign}>
            <Icon name={signed && !online ? 'lock' : 'check'} />
            {signed ? (online ? 'Visit completed' : 'Saved, encrypted') : 'Patient signs'}
          </button>
        ) : (
          <button
            type="button"
            disabled={!filled || !onSection}
            onClick={() => {
              onSection?.('signature');
            }}
          >
            Next
            <Icon name="next" />
          </button>
        )}
      </div>
    </div>
  );
}
