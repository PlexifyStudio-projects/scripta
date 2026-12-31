import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { whenStill } from '@/utils/whenStill';

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});
const scrollFor = (ms: number) => {
  for (let time = 0; time < ms; time += 100) {
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(100);
  }
};

it('espera a que la página se quede quieta', () => {
  const run = vi.fn();
  whenStill(run);
  scrollFor(1000);
  expect(run).not.toHaveBeenCalled();
  vi.advanceTimersByTime(300);
  expect(run).toHaveBeenCalledOnce();
});

it('si no para, no espera para siempre, y se puede cancelar', () => {
  const [run, dropped] = [vi.fn(), vi.fn()];
  whenStill(run, 2000);
  whenStill(dropped)();
  scrollFor(2500);
  expect(run).toHaveBeenCalledOnce();
  expect(dropped).not.toHaveBeenCalled();
});
