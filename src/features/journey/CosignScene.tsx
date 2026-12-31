import { Icon } from '@/components/ui/Icon/Icon';
import { ordered } from '@/features/journey/ordered';
import { SAMPLE_SIGNATURE, THERAPIST_SIGNATURE } from '@/features/sign/sampleSignature';

const stages = [
  ['Draft', 'Joel, PTA, writes the follow up'],
  ['Pending co-sign', 'It lands on Mina’s list'],
  ['Completed', 'With the therapist’s saved signature'],
] as const;

export function CosignScene() {
  return (
    <>
      <div className="scene__words">
        <h3>The assistant writes. The therapist approves.</h3>
        <ol className="scene-cosign__stages">
          {stages.map(([name, text], index) => (
            <li key={name} style={ordered(index)}>
              <Icon name="check" />
              <strong>{name}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="scene__set scene-cosign">
        <div className="sheet sheet--under" aria-hidden="true" />
        <div className="sheet">
          <div className="sheet__head">
            <strong>PT follow up</strong>
            <span>Castell, Iris</span>
            <span>December 15, 2026</span>
          </div>
          <dl className="sheet__vitals">
            {(
              [
                ['Blood pressure', '128/76'],
                ['Heart rate', '72'],
                ['Oxygen', '97%'],
                ['Pain', '2 of 10'],
              ] as const
            ).map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>
            Walked 120 feet with a front-wheel walker and standby assistance. Climbed four
            steps holding the rail, one step at a time. Repeated sit to stand ten times
            with one rest.
          </p>
          <div className="sheet__signatures">
            <div style={ordered(0)}>
              <svg viewBox="0 0 320 90" aria-hidden="true">
                <path pathLength={1} d={SAMPLE_SIGNATURE} />
              </svg>
              <strong>Joel Tran, PTA</strong>
            </div>
            <div style={ordered(1)}>
              <svg viewBox="0 0 240 90" aria-hidden="true">
                <path pathLength={1} d={THERAPIST_SIGNATURE} />
              </svg>
              <strong>Pablo Lavoe, PT</strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
