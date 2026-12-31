import { describe, expect, it } from 'vitest';
import { clinicians, clock, DAY, patients } from '@/features/suite/suiteData';

describe('datos de la agencia de muestra', () => {
  it('escribe las horas como en la agenda', () => {
    expect(clock(9.25)).toBe('9:15');
    expect(clock(13)).toBe('1:00');
    expect(clock(12.5)).toBe('12:30');
  });

  it('nadie tiene dos visitas a la vez ni fuera del horario', () => {
    for (const { visits } of clinicians)
      visits.forEach((visit, index) => {
        const next = visits[index + 1];
        expect(visit.start).toBeGreaterThanOrEqual(DAY.from);
        expect(visit.start + visit.length).toBeLessThanOrEqual(next?.start ?? DAY.to);
      });
  });

  it('ningún paciente supera sus visitas aprobadas', () => {
    for (const { used, approved } of patients) expect(used).toBeLessThanOrEqual(approved);
  });
});
