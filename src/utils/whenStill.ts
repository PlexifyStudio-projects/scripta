/** Lo que lleva quieta la página cuando ya se puede hacer algo costoso (ms) */
const STILL = 260;

/**
 * Hace algo costoso cuando la página está quieta, para que no se note como un tirón. Si no
 * para de moverse, no espera más de `limit`. Devuelve cómo cancelarlo.
 */
export function whenStill(run: () => void, limit = 3000): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const latest = performance.now() + limit;
  const cancel = () => {
    clearTimeout(timer);
    window.removeEventListener('scroll', wait);
  };
  const wait = () => {
    clearTimeout(timer);
    timer = setTimeout(
      () => {
        cancel();
        run();
      },
      Math.max(0, Math.min(STILL, latest - performance.now())),
    );
  };
  window.addEventListener('scroll', wait, { passive: true });
  wait();
  return cancel;
}
