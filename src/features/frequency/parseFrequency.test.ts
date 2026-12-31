import { describe, expect, it } from 'vitest';
import { parseFrequency } from '@/features/frequency/parseFrequency';

describe('parseFrequency', () => {
  it('reparte las visitas por semana', () => {
    expect(parseFrequency('1w1 2w4')).toEqual({
      ok: true,
      weeks: [1, 2, 2, 2, 2, 0, 0, 0, 0],
    });
  });

  it('respeta las semanas sin visitas al inicio', () => {
    expect(parseFrequency('0w2, 1W1')).toMatchObject({
      weeks: [0, 0, 1, 0, 0, 0, 0, 0, 0],
    });
  });

  it('acepta una frecuencia vacía', () => {
    expect(parseFrequency('  ')).toMatchObject({ ok: true });
  });

  it.each(['2w', 'hola', '2w0', '9w1', '1w10'])('rechaza %s', (text) => {
    expect(parseFrequency(text).ok).toBe(false);
  });
});
