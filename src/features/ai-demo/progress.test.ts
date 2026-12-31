import { describe, expect, it } from 'vitest';
import { countWords, spokenPhrases, talkTime } from '@/features/ai-demo/progress';
import { visits } from '@/features/ai-demo/visits';

describe('demostración de dictado', () => {
  const [visit] = visits;
  if (!visit) throw new Error('Faltan visitas');
  const total = countWords(visit.phrases);

  it('empieza sin nada dicho y acaba con todo escrito', () => {
    expect(spokenPhrases(visit.phrases, 0).every(({ spoken }) => spoken === 0)).toBe(
      true,
    );
    expect(spokenPhrases(visit.phrases, total).every(({ done }) => done)).toBe(true);
  });

  it('no empieza una frase antes de acabar la anterior', () => {
    for (let words = 0; words <= total; words += 1) {
      const phrases = spokenPhrases(visit.phrases, words);
      expect(phrases.reduce((sum, { spoken }) => sum + spoken, 0)).toBe(words);
      phrases.slice(1).forEach(({ spoken }, index) => {
        if (spoken > 0) expect(phrases[index]?.done).toBe(true);
      });
    }
  });

  it('marca el tiempo hablado como una grabadora', () => {
    expect(talkTime(0)).toBe('0:00');
    expect(talkTime(7400)).toBe('0:07');
    expect(talkTime(83_000)).toBe('1:23');
  });
});
