import type { PointerEvent, ReactNode, Ref } from 'react';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { Laptop } from '@/features/laptop/laptop';
import { whenStill } from '@/utils/whenStill';

export interface LaptopHandle {
  open: (lid: number) => void;
  press: (key: number) => void;
}

interface LaptopViewProps {
  ref: Ref<LaptopHandle>;
  /** Cómo está la tapa antes de que nadie la mueva: 0 cerrada, 1 abierta */
  start: number;
  onKey: (key: number) => void;
  /** Lo que se ve en la pantalla */
  children: ReactNode;
}

/** Lo que se gira al pasar el ratón y al arrastrarlo, en radianes */
const LEAN = 0.09;
const DRAG = 0.9;

/**
 * Un portátil en 3D con una pantalla de verdad: lo de dentro es HTML y se puede usar. Se gira
 * arrastrándolo y sus teclas se hunden. Sin WebGL, queda la pantalla en un marco.
 */
export function LaptopView({ ref, start, onKey, children }: LaptopViewProps) {
  const holder = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const laptop = useRef<Laptop>(undefined);
  const lid = useRef(start);
  const drag = useRef<{ x: number; moved: boolean }>(undefined);
  const [flat, setFlat] = useState(false);

  useImperativeHandle(ref, () => ({
    open(next) {
      lid.current = next;
      laptop.current?.open(next);
    },
    press(key) {
      laptop.current?.press(key);
    },
  }));

  // Se prepara antes de llegar y con la página quieta, para que abrirlo no cueste nada.
  useEffect(() => {
    const element = holder.current;
    const face = screen.current;
    if (!element || !face) return;
    let gone = false;
    let cancel: (() => void) | undefined;
    const canvas = document.createElement('canvas');
    element.prepend(canvas);
    const sizes = new ResizeObserver(() => laptop.current?.resize());
    const prepare = async () => {
      const { createLaptop } = await import('@/features/laptop/laptop');
      if (gone) return;
      laptop.current = createLaptop(canvas, face);
      setFlat(!laptop.current);
      laptop.current?.open(lid.current);
      sizes.observe(element);
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        cancel = whenStill(() => void prepare());
      },
      { rootMargin: '400%' },
    );
    near.observe(element);
    return () => {
      gone = true;
      cancel?.();
      near.disconnect();
      sizes.disconnect();
      laptop.current?.destroy();
      laptop.current = undefined;
      canvas.remove();
    };
  }, []);

  const placeOf = ({ clientX, clientY, currentTarget }: PointerEvent) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    return [(clientX - left) / width, (clientY - top) / height] as const;
  };

  return (
    <div
      ref={holder}
      className="laptop"
      data-flat={flat}
      onPointerDown={(event) => {
        if (screen.current?.contains(event.target as Node)) return;
        drag.current = { x: event.clientX, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const [x, y] = placeOf(event);
        const held = drag.current;
        if (held) {
          const pulled = event.clientX - held.x;
          held.moved ||= Math.abs(pulled) > 6;
          if (held.moved)
            laptop.current?.aim(
              Math.max(
                -0.7,
                Math.min(0.7, (-pulled / event.currentTarget.offsetWidth) * DRAG * 2),
              ),
              0,
            );
        } else if (event.pointerType === 'mouse')
          laptop.current?.aim((0.5 - x) * LEAN * 2, (y - 0.5) * LEAN);
        event.currentTarget.dataset.over = String(
          (laptop.current?.keyAt(x, y) ?? -1) >= 0,
        );
      }}
      onPointerUp={(event) => {
        const key = laptop.current?.keyAt(...placeOf(event)) ?? -1;
        if (drag.current && !drag.current.moved && key >= 0) onKey(key);
        drag.current = undefined;
        laptop.current?.aim(0, 0);
      }}
      onPointerCancel={() => {
        drag.current = undefined;
        laptop.current?.aim(0, 0);
      }}
      onPointerLeave={() => {
        if (!drag.current) laptop.current?.aim(0, 0);
      }}
    >
      <div ref={screen} className="laptop__screen">
        {children}
      </div>
    </div>
  );
}
