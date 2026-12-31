import { describe, expect, it } from 'vitest';
import { balanceItems, scoreTest } from '@/features/app/tinetti';

describe('puntaje de la prueba', () => {
  it('suma las respuestas y sabe cuántas faltan', () => {
    expect(scoreTest(balanceItems, {})).toEqual({ score: 0, max: 7, answered: 0 });
    expect(scoreTest(balanceItems, { sitting: 0, rises: 2 })).toEqual({
      score: 2,
      max: 7,
      answered: 2,
    });
  });
});
