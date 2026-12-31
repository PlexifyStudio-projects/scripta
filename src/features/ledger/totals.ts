export interface SampleVisit {
  id: string;
  type: string;
  billed: number;
  paid: number;
}

/** Tarifas inventadas para la demostración. */
export const sampleVisits: readonly SampleVisit[] = [
  { id: 'eval', type: 'Initial evaluation', billed: 120, paid: 85 },
  { id: 'follow-1', type: 'Follow up', billed: 80, paid: 55 },
  { id: 'follow-2', type: 'Follow up', billed: 80, paid: 55 },
  { id: 'discharge', type: 'Discharge', billed: 95, paid: 65 },
];

/** Solo cuentan las visitas con la nota cerrada. */
export function sumClosed(visits: readonly SampleVisit[], closed: ReadonlySet<string>) {
  return visits
    .filter((visit) => closed.has(visit.id))
    .reduce(
      (sum, visit) => ({
        billed: sum.billed + visit.billed,
        paid: sum.paid + visit.paid,
      }),
      { billed: 0, paid: 0 },
    );
}
