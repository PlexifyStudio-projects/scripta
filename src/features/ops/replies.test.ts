import { describe, expect, it } from 'vitest';
import { caseReplies, morningReplies, script } from '@/features/ops/replies';

describe('respuestas en el teléfono', () => {
  it.each([morningReplies, caseReplies])(
    'cada persona contesta y se avisa de la siguiente',
    (...threads) => {
      const list = threads.filter((thread) => typeof thread === 'object');
      const frames = script(list);
      list.forEach(({ messages }, index) => {
        const mine = frames.filter(({ thread }) => thread === index);
        expect(mine.some(({ typing }) => typing)).toBe(true);
        expect(mine.at(-1)?.shown).toBe(messages.length);
        if (index < list.length - 1) expect(mine.at(-1)?.banner).toBe(index + 1);
      });
      expect(frames.at(-1)?.thread).toBeNull();
    },
  );
});
