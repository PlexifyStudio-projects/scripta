import type { Cluster } from '@/features/staff-map/staff';
import { disciplines, initials } from '@/features/staff-map/staff';
import { classNames } from '@/utils/classNames';

const RADIUS = 18.2;
const RING = 2 * Math.PI * RADIUS;

interface MapMarkerProps {
  cluster: Cluster;
  pixel: number;
  dimmed: boolean;
  fresh?: boolean;
  onSelect?: () => void;
}

/** Una persona son sus iniciales; varias, un número con un anillo de sus disciplinas. */
export function MapMarker({
  cluster,
  pixel,
  dimmed,
  fresh = false,
  onSelect,
}: MapMarkerProps) {
  const { x, y, members } = cluster;
  const [first] = members;
  if (!first) return null;
  const parts = disciplines.map(
    (code) =>
      members.filter(({ discipline, away }) => discipline === code && !away).length /
      members.length,
  );

  return (
    <g
      className={classNames('map-marker', dimmed && 'map-marker--dimmed')}
      transform={`translate(${String(x)} ${String(y)}) scale(${String(pixel)})`}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.();
      }}
    >
      <g className={classNames(fresh && 'map-marker__fresh')}>
        {members.length === 1 ? (
          <g
            className={classNames(
              `discipline--${first.discipline.toLowerCase()}`,
              'map-marker__person',
              first.away && 'map-marker__person--away',
            )}
          >
            <circle r={17.5} />
            <text y={4.5}>{initials(first.name)}</text>
          </g>
        ) : (
          <>
            <circle className="map-marker__base" r={22.5} />
            <circle className="map-marker__away" r={RADIUS} />
            {parts.map((part, index) =>
              part > 0 ? (
                <circle
                  key={disciplines[index]}
                  className={`map-marker__ring discipline--${(disciplines[index] ?? 'PT').toLowerCase()}`}
                  r={RADIUS}
                  strokeDasharray={`${String(part * RING)} ${String(RING)}`}
                  strokeDashoffset={
                    -parts.slice(0, index).reduce((sum, value) => sum + value, 0) * RING
                  }
                />
              ) : null,
            )}
            <text className="map-marker__count" y={5.5}>
              {members.length}
            </text>
          </>
        )}
      </g>
    </g>
  );
}
