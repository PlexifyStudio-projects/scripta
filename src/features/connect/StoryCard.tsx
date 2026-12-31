import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Glyph } from '@/components/ui/Glyph/Glyph';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import type { TileName } from '@/features/connect/board';
import type { TileStory } from '@/features/connect/tileStories';

/** Lo que se espera a que alguien conteste, y lo que se deja ver la respuesta (ms) */
const WAIT = 3000;
const SEEN = 4600;
/** Si ha contestado una persona, tiene más tiempo */
const SEEN_BY_HAND = 9000;

interface StoryCardProps {
  name: TileName;
  story: TileStory;
  path: string;
  /** 0 es la de delante; las otras asoman por detrás */
  depth: number;
  plays: boolean;
  /** Se está señalando su ficha: se queda */
  held: boolean;
  onNext: () => void;
}

/** Una pregunta con respuestas que se tocan. Si nadie juega, se contesta sola y pasa a otra. */
export function StoryCard({
  name,
  story,
  path,
  depth,
  plays,
  held,
  onNext,
}: StoryCardProps) {
  const [pick, setPick] = useState<{ choice: number; count: number; byHand: boolean }>();
  const [near, setNear] = useState(false);
  const front = depth === 0;

  useEffect(() => {
    if (!front || !plays || near || (held && pick)) return;
    const timer = setTimeout(
      () => {
        if (pick) onNext();
        else setPick({ choice: story.best, count: 0, byHand: false });
      },
      !pick ? WAIT : pick.byHand ? SEEN_BY_HAND : SEEN,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [front, plays, near, held, pick, story.best, onNext]);

  return (
    // Solo escucha si alguien anda por la tarjeta, para esperarle: no es un control.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      role="group"
      aria-label={story.ask}
      className="story"
      data-depth={depth}
      data-glyph={name}
      data-lit="true"
      inert={!front}
      onPointerEnter={() => {
        setNear(true);
      }}
      onPointerLeave={() => {
        setNear(false);
      }}
      onFocus={() => {
        setNear(true);
      }}
      onBlur={() => {
        setNear(false);
      }}
    >
      <div className="story__top" data-lit="true">
        {name === 'scripta' ? <Logo /> : <Glyph name={name} />}
        <strong>{story.ask}</strong>
        <button
          type="button"
          className="story__next"
          aria-label="Next question"
          onClick={onNext}
        >
          <Icon name="next" />
        </button>
      </div>
      <div className="story__choices">
        {story.choices.map(({ label }, choice) => (
          <button
            key={label}
            type="button"
            aria-pressed={pick?.choice === choice}
            onClick={() => {
              setPick({ choice, count: (pick?.count ?? 0) + 1, byHand: true });
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {pick ? (
        // Con cada toque la escena vuelve a empezar.
        <div key={pick.count} className="story__result">
          <div className="story__scene" aria-hidden="true">
            {story.scene(pick.choice)}
          </div>
          <Link className="story__answer" to={path} viewTransition>
            {story.choices[pick.choice]?.answer}
            <Icon name="next" />
          </Link>
        </div>
      ) : (
        // Mientras nadie elige, la escena se adivina detrás.
        <div className="story__result" data-idle="">
          <div className="story__scene" aria-hidden="true">
            {story.scene(0)}
          </div>
          <p className="story__hint">Pick one and see what happens</p>
        </div>
      )}
    </div>
  );
}
