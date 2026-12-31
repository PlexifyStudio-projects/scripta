/**
 * Un caso que ScriptaAI lleva por todo Operations: propone, espera el permiso, avisa de lo
 * que va a salir, pregunta y apunta la respuesta. Todas las pantallas leen este estado.
 */
export type Handoff = 'proposed' | 'sending' | 'asked' | 'accepted' | 'dismissed';

/** Lo que espera cada paso antes de pasar solo al siguiente, en milisegundos */
export const waits: Partial<Record<Handoff, { ms: number; next: Handoff }>> = {
  sending: { ms: 5000, next: 'asked' },
  asked: { ms: 3200, next: 'accepted' },
};

export const wasAsked = (handoff: Handoff) =>
  handoff === 'asked' || handoff === 'accepted';
