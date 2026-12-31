import { useEffect, useRef } from 'react';
import type { Cloud, Mood } from '@/features/ops/cloud/cloud';
import { whenStill } from '@/utils/whenStill';

/**
 * La nube de ScriptaAI, la misma de la aplicación: miles de granos alrededor de un lazo
 * encendido. Solo se carga y se mueve mientras se ve.
 */
export function CloudView({ mood, active }: { mood: Mood; active: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const cloud = useRef<Cloud>(undefined);
  const latest = useRef(mood);
  const awake = useRef(active);

  useEffect(() => {
    latest.current = mood;
    cloud.current?.setMood(mood);
  }, [mood]);

  useEffect(() => {
    awake.current = active;
    if (active) cloud.current?.play();
    else cloud.current?.pause();
  }, [active]);

  // Se prepara cerrada, y solo se mueve abierta y a la vista.
  useEffect(() => {
    const element = holder.current;
    if (!element) return;
    let gone = false;
    let seen = false;
    // Un lienzo nuevo cada vez: el que se suelta ya no se puede volver a usar.
    const canvas = document.createElement('canvas');
    element.append(canvas);
    const prepare = async () => {
      const { createCloud } = await import('@/features/ops/cloud/cloud');
      if (gone || cloud.current) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      cloud.current = createCloud(canvas, still);
      cloud.current?.setMood(latest.current);
      if (seen && awake.current) cloud.current?.play();
    };
    // Encender la tarjeta gráfica para la página un instante: se espera a que esté quieta.
    const cancel = whenStill(() => void prepare());
    const observer = new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? false;
      if (seen && awake.current) cloud.current?.play();
      else cloud.current?.pause();
    });
    observer.observe(element);
    const look = ({ clientX, clientY }: PointerEvent) => {
      if (!seen || !awake.current) return;
      const { left, top, width, height } = element.getBoundingClientRect();
      const within = (value: number) => Math.max(-1, Math.min(1, value));
      cloud.current?.look(
        within(((clientX - left) / width) * 2 - 1),
        within(1 - ((clientY - top) / height) * 2),
      );
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => {
      gone = true;
      cancel();
      observer.disconnect();
      window.removeEventListener('pointermove', look);
      cloud.current?.destroy();
      cloud.current = undefined;
      canvas.remove();
    };
  }, []);

  return <div ref={holder} className="cloud" aria-hidden="true" />;
}
