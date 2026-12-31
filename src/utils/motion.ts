/**
 * Activa las entradas animadas. Solo donde el navegador puede avisar de lo que entra en
 * pantalla y nadie pidió menos movimiento; si no, todo se ve en su estado final.
 */
export function startMotion(): boolean {
  const wanted =
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('motion', wanted);
  return wanted;
}
