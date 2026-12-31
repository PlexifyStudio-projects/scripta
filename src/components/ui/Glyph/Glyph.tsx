import type { GlyphName, Layer } from '@/components/ui/Glyph/shapes';
import { shapes } from '@/components/ui/Glyph/shapes';

export type { GlyphName };

/**
 * El icono propio de una parte de Scripta. En reposo es solo su contorno; dentro de algo
 * encendido (`data-lit="true"`), cada capa toma su color.
 */
export function Glyph({ name }: { name: GlyphName }) {
  const layers: readonly Layer[] = shapes[name];
  return (
    <svg className="glyph" viewBox="0 0 40 40" aria-hidden="true">
      {layers.map(([tone, path], index) => (
        <path key={index} data-tone={tone} d={path} />
      ))}
    </svg>
  );
}
