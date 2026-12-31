import { Icon } from '@/components/ui/Icon/Icon';
import { SAMPLE_SIGNATURE, THERAPIST_SIGNATURE } from '@/features/sign/sampleSignature';

/** Quién firma y cuándo: la terapeuta una vez, el paciente en cada visita. */
export function SignaturePair() {
  return (
    <div className="signature-pair">
      <figure>
        <svg viewBox="0 0 240 90" aria-hidden="true">
          <path d={THERAPIST_SIGNATURE} />
        </svg>
        <figcaption>
          <strong>Pablo Lavoe, PT</strong>
          <span>
            <Icon name="check" /> Saved in the profile, added to every note
          </span>
        </figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 320 110" aria-hidden="true">
          <path d={SAMPLE_SIGNATURE} />
        </svg>
        <figcaption>
          <strong>Rosalind Alvarado, patient</strong>
          <span>
            <Icon name="check" /> Signed at home, December 10, 10:58 am
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
