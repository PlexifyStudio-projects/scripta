import { useState } from 'react';
import type { TileName } from '@/features/connect/board';
import { StoryCard } from '@/features/connect/StoryCard';
import type { TileStory } from '@/features/connect/tileStories';
import { tileStories } from '@/features/connect/tileStories';

/** Las tarjetas que se ven apiladas */
const KEPT = 3;

const stories: Partial<Record<TileName, TileStory>> = tileStories;

interface StoriesProps {
  /** Cambia cada vez que otra ficha pasa a ser la activa */
  turn: number;
  active: TileName;
  /** Alguien señala la ficha activa: la tarjeta espera */
  held: boolean;
  plays: boolean;
  pathOf: (name: TileName) => string;
  /** Pide que pase la siguiente */
  onNext: () => void;
}

/** La pregunta de la ficha activa. La nueva llega delante y las otras se quedan detrás. */
export function Stories({ turn, active, held, plays, pathOf, onNext }: StoriesProps) {
  const [told, setTold] = useState([{ turn, name: active }]);
  if (told.at(-1)?.turn !== turn)
    setTold([...told.slice(1 - KEPT), { turn, name: active }]);

  return (
    <div className="stories">
      {told.map(({ turn: id, name }, index) => {
        const story = stories[name];
        return (
          story && (
            <StoryCard
              key={id}
              name={name}
              story={story}
              path={pathOf(name)}
              depth={told.length - 1 - index}
              plays={plays}
              held={held}
              onNext={onNext}
            />
          )
        );
      })}
    </div>
  );
}
