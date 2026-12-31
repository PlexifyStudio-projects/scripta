import { Logo } from '@/components/ui/Logo/Logo';
import { ordered } from '@/features/journey/ordered';
import { SAMPLE_SIGNATURE } from '@/features/sign/sampleSignature';

const cells = [
  ['Patient name', 'Castell, Iris', true],
  ['Date of birth', '08/19/1944', true],
  ['Sex', 'F', false],
  ['Address', 'Sample St, Pasadena, CA', true],
  ['Payor', 'Medicare', true],
  ['Physician', 'Dr. Sample', true],
  ['Primary diagnosis', 'R26.2 Difficulty in walking', true],
  ['Hospital stay', '12/01 to 12/07', false],
  ['Orders', 'PT, OT evaluate and treat', true],
] as const;
const read = cells.filter(([, , known]) => known);

/** El documento se lee de arriba abajo y el formulario se rellena al mismo ritmo. */
export function ReferralScene() {
  return (
    <>
      <div className="scene__words">
        <h3>The referral arrives. Nobody types it.</h3>
        <p>
          Drop in the facesheet the agency sent. Scripta reads it, fills in the form and
          your team checks it.
        </p>
      </div>
      <div className="scene__set scene-referral">
        <div className="fax">
          <div className="fax__head">
            <strong>Sample Home Health</strong>
            <span>Facesheet</span>
            <svg viewBox="0 0 96 28" aria-hidden="true">
              <path d="M1 0v28M5 0v28M7 0v28M13 0v28M16 0v28M22 0v28M24 0v28M27 0v28M34 0v28M37 0v28M43 0v28M45 0v28M51 0v28M55 0v28M58 0v28M64 0v28M66 0v28M73 0v28M76 0v28M79 0v28M86 0v28M88 0v28M94 0v28" />
            </svg>
          </div>
          <dl>
            {cells.map(([name, value, known]) => {
              const order = read.findIndex(([label]) => label === name);
              return (
                <div key={name} data-known={known} style={ordered(Math.max(order, 0))}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              );
            })}
          </dl>
          <div className="fax__sign">
            <svg viewBox="0 0 320 90" aria-hidden="true">
              <path d={SAMPLE_SIGNATURE} />
            </svg>
            <span>Referring clinician</span>
          </div>
          <span className="fax__beam" />
        </div>
        <div className="intake">
          <p className="intake__title">
            <Logo />
            New patient referral
          </p>
          <dl>
            {read.map(([name, value], index) => (
              <div key={name} style={ordered(index)}>
                <dt>{name}</dt>
                <dd>
                  <span>{value}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="intake__save">Save and open the chart</p>
        </div>
      </div>
    </>
  );
}
