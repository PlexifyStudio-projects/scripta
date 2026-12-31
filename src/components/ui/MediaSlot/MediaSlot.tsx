import { classNames } from '@/utils/classNames';

/**
 * Fotos y videos propios. Basta con dejar el archivo en src/assets/media con el nombre del
 * espacio (por ejemplo `therapist-at-home.jpg` o `ai-demo.mp4`) y aparece solo. Mientras
 * tanto, el espacio se queda en un color liso.
 */
const files = import.meta.glob<string>(
  '/src/assets/media/*.{jpg,jpeg,png,webp,avif,mp4,webm}',
  { eager: true, import: 'default', query: '?url' },
);

const findFile = (name: string) =>
  Object.entries(files).find(([path]) => path.split('/').at(-1)?.startsWith(`${name}.`));

interface MediaSlotProps {
  /** Nombre del archivo, sin extensión */
  name: string;
  /** Lo que se ve en la foto o el video */
  alt: string;
  width: number;
  height: number;
  video?: boolean;
}

export function MediaSlot({ name, alt, width, height, video = false }: MediaSlotProps) {
  const [path, url] = findFile(name) ?? [];
  const shape = { aspectRatio: `${String(width)} / ${String(height)}` };
  if (path && url && /\.(mp4|webm)$/.test(path)) {
    return (
      <video
        className="media-slot"
        style={shape}
        controls
        muted
        playsInline
        preload="metadata"
        src={url}
        aria-label={alt}
      />
    );
  }
  return (
    <div
      className={classNames('media-slot', !url && 'media-slot--waiting')}
      style={shape}
    >
      {url && <img src={url} alt={alt} width={width} height={height} loading="lazy" />}
      {!url && video && (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx={32} cy={32} r={31} />
          <path d="M26 20.5v23l19-11.5z" />
        </svg>
      )}
      {/* La etiqueta solo se ve en desarrollo. */}
      {import.meta.env.DEV && !url && (
        <span className="media-slot__label">
          {name}
          {video ? '.mp4' : '.jpg'}, {width} × {height}
        </span>
      )}
    </div>
  );
}
