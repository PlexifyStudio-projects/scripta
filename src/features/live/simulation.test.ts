import { describe, expect, it } from 'vitest';
import { cases } from '@/features/live/cases';
import { caseLength, liveStateAt } from '@/features/live/simulation';
import { staff } from '@/features/staff-map/staff';

const [first] = cases;
if (!first) throw new Error('Faltan casos');
const at = (seconds: number) => liveStateAt(seconds, cases, staff);

describe('simulación de Operations', () => {
  it('empieza con un caso abierto y sin nadie consultado', () => {
    expect(at(0)).toMatchObject({ covered: false, asked: [], current: { id: first.id } });
  });

  it('solo consulta a personas disponibles de la disciplina pedida', () => {
    const { asked } = at(3);
    expect(asked.length).toBeGreaterThan(0);
    expect(asked.every((a) => a.person.discipline === 'PT' && !a.person.away)).toBe(true);
  });

  it('cubre todos los casos antes de pasar al siguiente', () => {
    let start = 0;
    for (const item of cases) {
      const end = start + caseLength(item);
      const state = at(end - 0.5);
      expect(state.current.id).toBe(item.id);
      expect(state.covered).toBe(true);
      expect(state.messages.at(-1)?.id).toBe('agency');
      start = end;
    }
    expect(at(start).current.id).toBe(first.id);
  });
});
