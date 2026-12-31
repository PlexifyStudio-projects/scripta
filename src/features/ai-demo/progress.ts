import type { Phrase } from '@/features/ai-demo/visits';

export interface SpokenPhrase {
  words: readonly string[];
  /** Palabras ya dichas */
  spoken: number;
  done: boolean;
}

export const countWords = (phrases: readonly Phrase[]): number =>
  phrases.reduce((sum, { said }) => sum + said.split(' ').length, 0);

/** Reparte las palabras dichas hasta ahora entre las frases, por orden. */
export function spokenPhrases(
  phrases: readonly Phrase[],
  spokenWords: number,
): SpokenPhrase[] {
  let left = spokenWords;
  return phrases.map(({ said }) => {
    const words = said.split(' ');
    const spoken = Math.min(words.length, Math.max(0, left));
    left -= words.length;
    return { words, spoken, done: spoken === words.length };
  });
}

/** Tiempo hablado, como lo marca una grabadora: 0:07. */
export function talkTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  return `${String(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`;
}
