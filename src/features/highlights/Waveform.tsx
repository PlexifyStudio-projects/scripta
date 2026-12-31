import type { CSSProperties } from 'react';

/** Alturas de una frase hablada: dos golpes de voz y una pausa. */
const bars = Array.from({ length: 44 }, (_, index) => {
  const phrase = Math.abs(Math.sin(index * 0.23)) ** 0.7;
  const voice = 0.55 + 0.45 * Math.abs(Math.sin(index * 1.9 + 0.6));
  return Math.max(0.08, phrase * voice);
});

export function Waveform() {
  return (
    <div className="waveform">
      <div className="waveform__bars" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{ '--height': height, '--order': index } as CSSProperties}
          />
        ))}
      </div>
      <blockquote>
        “She walked sixty feet with the walker, and I only had to stay close.”
      </blockquote>
      <dl>
        <dt>Gait</dt>
        <dd>
          Ambulated 60 feet with a front-wheel walker and standby assistance on level
          surfaces.
        </dd>
      </dl>
    </div>
  );
}
