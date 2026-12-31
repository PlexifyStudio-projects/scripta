import { describe, expect, it } from 'vitest';
import { threadPath, visiblePart } from '@/components/layout/PageThread/thread';

describe('línea de la página', () => {
  it('sale de una parada y acaba en la siguiente', () => {
    const path = threadPath({ x: 100, y: 0 }, { x: 100, y: 500 }, 40);
    expect(path).toMatch(/^M100\.0 0\.0H62\.0/);
    expect(path).toMatch(/500\.0H100\.0$/);
  });

  it('no se dobla del revés cuando las paradas están muy cerca', () => {
    expect(threadPath({ x: 100, y: 0 }, { x: 100, y: 10 }, 40)).toContain('V5.0');
  });

  it('crece, se conecta y se recoge', () => {
    expect(visiblePart(50, 300, 100, 500)).toEqual({ start: 0, end: 0 });
    expect(visiblePart(300, 300, 100, 500)).toEqual({ start: 0, end: 0.5 });
    expect(visiblePart(600, 300, 100, 500)).toEqual({ start: 0.5, end: 1 });
    expect(visiblePart(900, 300, 100, 500)).toEqual({ start: 1, end: 1 });
  });
});
