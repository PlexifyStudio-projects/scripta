import { describe, expect, it } from 'vitest';
import { sampleVisits, sumClosed } from '@/features/ledger/totals';

describe('sumClosed', () => {
  it('suma solo las visitas con la nota cerrada', () => {
    expect(sumClosed(sampleVisits, new Set(['eval', 'follow-1']))).toEqual({
      billed: 200,
      paid: 140,
    });
    expect(sumClosed(sampleVisits, new Set())).toEqual({ billed: 0, paid: 0 });
  });
});
