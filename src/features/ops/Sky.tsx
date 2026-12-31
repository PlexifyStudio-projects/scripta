import { useState } from 'react';
import afternoon from '@/assets/images/sky/afternoon.webp';
import dawn from '@/assets/images/sky/dawn.webp';
import dusk from '@/assets/images/sky/dusk.webp';
import morning from '@/assets/images/sky/morning.webp';
import night from '@/assets/images/sky/night.webp';

/** Cada foto, y desde qué minuto del día se ve */
const photos = [
  [0, night],
  [5 * 60, dawn],
  [8.5 * 60, morning],
  [15.5 * 60, afternoon],
  [17.4 * 60, dusk],
  [19 * 60, night],
] as const;

/** El cielo de la ciudad a esa hora. Al cambiar, una foto se funde con la siguiente. */
export function Sky({ time }: { time: number }) {
  const now = photos.findLast(([from]) => from <= time)?.[1] ?? night;
  // Las que ya se han visto se quedan, para poder volver a ellas sin esperar.
  const [seen, setSeen] = useState<readonly string[]>([now]);
  if (!seen.includes(now)) setSeen([...seen, now]);
  return (
    <span className="ops__sky" aria-hidden="true">
      {seen.map((photo) => (
        <img
          key={photo}
          src={photo}
          alt=""
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
          data-on={photo === now}
        />
      ))}
    </span>
  );
}
