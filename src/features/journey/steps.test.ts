import { describe, expect, it } from 'vitest';
import { HOLD, MOVE, settledAt, steps } from '@/features/journey/steps';

describe('recorrido', () => {
  it('las paradas y los pasos suman el recorrido entero', () => {
    expect(steps.length * HOLD + (steps.length - 1) * MOVE).toBeCloseTo(1);
  });

  it('cada escena se detiene después de la anterior y antes del final', () => {
    steps.slice(1).forEach((_, index) => {
      expect(settledAt(index + 1)).toBeGreaterThan(settledAt(index));
    });
    expect(settledAt(steps.length - 1)).toBeLessThanOrEqual(1);
  });
});
