/** Cuánto se ha recorrido entre dos puntos, de 0 a 1 */
export const share = (value: number, from: number, to: number): number =>
  Math.min(1, Math.max(0, (value - from) / (to - from)));

/** Lo mismo, con la salida y la llegada suaves. */
export function ramp(value: number, from: number, to: number): number {
  const part = share(value, from, to);
  return part * part * (3 - 2 * part);
}

/** Al llegar de la portada (de -1 a 0), dónde toca la línea a Scripta y la enciende */
export const AWAKE_AT = -0.2;
/** En cada cambio de escena: la línea sale, llega al dibujo y cierra su contorno */
export const LEAVES_AT = 0.06;
export const DRAWN_AT = 0.44;
export const CLOSED_AT = 0.84;
/** Lo que suben las palabras al salir, en píxeles */
const RISE = 26;

/** Casi transparente, pero ya pintado: así encenderse no cuesta nada */
const FAINT = 0.01;

/**
 * Enciende las palabras y lo que hay dentro de cada silueta según se llega a su escena.
 * `place` es el sitio exacto de la historia. De moverlas se encarga el propio scroll.
 */
export function lightScenes(stage: HTMLElement, place: number): void {
  stage.querySelectorAll<HTMLElement>('.connect__scene').forEach((scene, index) => {
    if (index === 0) return;
    const since = place - index;
    const words = scene.querySelector<HTMLElement>('.connect__words');
    const drawing = scene.querySelector<HTMLElement>('.drawn__content');
    if (words) {
      // Salen al paso de la línea que las rodea.
      const out = ramp(since, -0.78, -0.5);
      words.style.opacity = out.toFixed(3);
      words.style.transform = `translate3d(0, ${((1 - out) * RISE).toFixed(1)}px, 0)`;
    }
    if (drawing)
      drawing.style.opacity = Math.max(
        FAINT,
        // Se va viendo mientras la línea aún lo está dibujando.
        ramp(since, DRAWN_AT - 1, CLOSED_AT - 1.04),
      ).toFixed(3);
  });
}
