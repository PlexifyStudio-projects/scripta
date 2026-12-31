import { ordered } from '@/features/journey/ordered';

const speech =
  'She walked sixty feet with the walker and I only had to stay close. Her knee hurts less, a two today. Next week we start the front steps.'.split(
    ' ',
  );
const note = [
  ['Subjective', 'Reports less left knee pain, 2 of 10 today.'],
  [
    'Gait',
    'Ambulated 60 feet with a front-wheel walker and standby assistance on level surfaces.',
  ],
  ['Plan', 'Begin stair training on the two front steps next week.'],
] as const;
/** Alturas de la voz: frases con sus pausas. */
const bars = Array.from({ length: 96 }, (_, index) => {
  const phrase = Math.abs(Math.sin(index * 0.11)) ** 0.6;
  const voice =
    0.35 + 0.65 * Math.abs(Math.sin(index * 1.7 + 0.4) * Math.cos(index * 0.6));
  return Math.max(0.05, phrase * voice);
});

export function VisitScene() {
  return (
    <>
      <div className="scene-visit__voice" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{ ...ordered(index), height: `${String(Math.round(height * 100))}%` }}
          />
        ))}
      </div>
      <div className="scene__words scene-visit__words">
        <h3>Say what happened. The note writes itself.</h3>
        <blockquote>
          {speech.map((word, index) => (
            <span key={index} style={ordered(index)}>
              {word}{' '}
            </span>
          ))}
        </blockquote>
      </div>
      <div className="scene__set scene-visit">
        <div className="draft">
          <p className="draft__head">
            <strong>PT initial evaluation</strong>
            <span>Castell, Iris</span>
          </p>
          <dl>
            {note.map(([name, text], index) => (
              <div key={name} style={ordered(index)}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="draft__foot">Draft ready. The therapist only has to read it.</p>
        </div>
      </div>
    </>
  );
}
