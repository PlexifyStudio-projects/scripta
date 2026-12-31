/** Lo que se enseña cada parte (ms): lo justo para que la tarjeta gráfica la pinte */
const HOLD = 450;
/** Antes se deja que la portada termine de entrar (ms) */
const FIRST = 1800;

/**
 * La primera vez que se pinta un efecto, la tarjeta gráfica tarda en prepararlo y el scroll
 * se para. Mientras se mira la portada, pinta de uno en uno, casi transparentes, los elementos
 * `data-warm` que vienen después. En cuanto la página se mueve, lo deja. Devuelve cómo pararlo.
 */
export function warmUp(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let restore: (() => void) | undefined;
  const pending = [...document.querySelectorAll<HTMLElement>('[data-warm]')];
  const stop = () => {
    clearTimeout(timer);
    restore?.();
    restore = undefined;
    window.removeEventListener('scroll', stop);
    window.removeEventListener('wheel', stop);
  };
  const next = () => {
    restore?.();
    restore = undefined;
    const element = pending.shift();
    if (!element) {
      stop();
      return;
    }
    const { transform, opacity, pointerEvents } = element.style;
    const { top } = element.getBoundingClientRect();
    if (top > window.innerHeight) {
      Object.assign(element.style, {
        transform: `translateY(${String(-top)}px)`,
        opacity: '0.01',
        pointerEvents: 'none',
      });
      restore = () => {
        Object.assign(element.style, { transform, opacity, pointerEvents });
      };
    }
    timer = setTimeout(next, HOLD);
  };
  if (window.scrollY > 10 || !window.matchMedia('(width >= 64rem)').matches)
    return () => undefined;
  window.addEventListener('scroll', stop, { passive: true });
  window.addEventListener('wheel', stop, { passive: true });
  timer = setTimeout(next, FIRST);
  return stop;
}
