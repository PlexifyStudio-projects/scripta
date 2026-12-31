import type { PageKey } from '@/config/pages';

/**
 * Una parada de la línea que recorre la página (layout/PageThread): se enciende cuando la
 * línea llega, con el color de esa parte de Scripta.
 */
export function Stop({ page }: { page?: PageKey | undefined }) {
  return (
    <span className="stop" data-thread="stop" data-glyph={page} aria-hidden="true" />
  );
}
