export const WEEKS_IN_PERIOD = 9;
const MAX_VISITS_PER_WEEK = 7;

export type FrequencyResult =
  { ok: true; weeks: readonly number[] } | { ok: false; message: string };

/**
 * Lee una frecuencia de terapia. Es posicional: "0w1 1w1 2w3" son una semana sin
 * visitas, una semana con una visita y tres semanas con dos.
 */
export function parseFrequency(text: string): FrequencyResult {
  const weeks: number[] = [];

  for (const token of text
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)) {
    const match = /^(\d{1,2})w(\d{1,2})$/i.exec(token);
    if (!match) {
      return {
        ok: false,
        message: `“${token}” isn’t a frequency. Try 2w4: two visits a week for four weeks.`,
      };
    }
    const visits = Number(match[1]);
    const span = Number(match[2]);
    if (span === 0) return { ok: false, message: `“${token}” covers no weeks.` };
    if (visits > MAX_VISITS_PER_WEEK) {
      return { ok: false, message: `“${token}” is more than one visit a day.` };
    }
    weeks.push(...Array<number>(span).fill(visits));
  }

  if (weeks.length > WEEKS_IN_PERIOD) {
    return {
      ok: false,
      message: `That runs ${String(weeks.length)} weeks. This period has ${String(WEEKS_IN_PERIOD)}.`,
    };
  }
  return {
    ok: true,
    weeks: [...weeks, ...Array<number>(WEEKS_IN_PERIOD - weeks.length).fill(0)],
  };
}
