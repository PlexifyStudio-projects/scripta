import { LOGO_STROKE } from '@/components/ui/Logo/logoStroke';

/** La S de Scripta, escrita de un solo trazo sobre la línea donde se firma. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" />
      <path className="logo__ink" pathLength={1} d={LOGO_STROKE} />
      <path className="logo__line" d="M9.5 33.200h21" />
    </svg>
  );
}
