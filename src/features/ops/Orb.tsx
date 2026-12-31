import { LOGO_STROKE } from '@/components/ui/Logo/logoStroke';

/** ScriptaAI: la S encendida dentro de una esfera. */
export function Orb() {
  return (
    <span className="orb" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <path d={LOGO_STROKE} />
      </svg>
    </span>
  );
}
