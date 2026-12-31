import { memo } from 'react';
import type { Discipline, Zone } from '@/features/staff-map/staff';
import { region } from '@/features/staff-map/staff';

interface MapGroundProps {
  zones: readonly Zone[];
  /** Unidades del mapa por píxel */
  pixel: number;
  prefix: string;
}

const STRIPE = 9;
const covered = region.zips.map(({ d }) => d).join('');

/** Mar, tierra, parques, zonas cubiertas y autopistas. */
export const MapGround = memo(function MapGround({
  zones,
  pixel,
  prefix,
}: MapGroundProps) {
  const mixes = new Map<string, readonly Discipline[]>();
  for (const { codes } of zones) if (codes.length > 1) mixes.set(codes.join('-'), codes);

  return (
    <g className="staff-map__ground">
      <defs>
        {[...mixes].map(([key, codes]) => (
          <pattern
            key={key}
            id={`${prefix}-${key}`}
            width={codes.length * STRIPE}
            height={STRIPE}
            patternUnits="userSpaceOnUse"
            patternTransform={`scale(${String(pixel)}) rotate(45)`}
          >
            {codes.map((code, index) => (
              <rect
                key={code}
                className={`staff-map__tint discipline--${code.toLowerCase()}`}
                x={index * STRIPE}
                width={STRIPE + 0.5}
                height={STRIPE}
              />
            ))}
          </pattern>
        ))}
      </defs>
      <path className="staff-map__land" d={region.land} />
      <path className="staff-map__parks" d={region.parks} />
      <path className="staff-map__airports" d={region.airports} />
      {zones.map(({ key, codes, opacity, d }) =>
        codes.length > 1 ? (
          <path
            key={key}
            d={d}
            fill={`url(#${prefix}-${codes.join('-')})`}
            opacity={opacity}
          />
        ) : (
          <path
            key={key}
            className={`staff-map__tint discipline--${codes.join('').toLowerCase()}`}
            d={d}
            opacity={opacity}
          />
        ),
      )}
      <path className="staff-map__borders" d={covered} />
      <path className="staff-map__verge" d={region.roads} />
      <path className="staff-map__road" d={region.roads} />
    </g>
  );
});
