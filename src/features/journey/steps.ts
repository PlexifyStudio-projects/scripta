/** Los cinco momentos de un caso y dónde se detiene el recorrido en cada uno. */
export const steps = ['Referral', 'Calendar', 'Visit', 'Co-sign', 'Invoice'] as const;

/** En tanto por uno: lo que dura cada parada y lo que tarda en pasar a la siguiente. */
export const HOLD = 0.12;
export const MOVE = 0.1;

/** Punto del recorrido donde cada escena ya se ve completa. */
export const settledAt = (index: number): number => index * (HOLD + MOVE) + HOLD * 0.85;
