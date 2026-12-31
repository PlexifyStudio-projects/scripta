import { describe, expect, it } from 'vitest';
import { classNames } from '@/utils/classNames';

describe('classNames', () => {
  it('une las clases e ignora los valores vacíos', () => {
    expect(classNames('button', false, undefined, null, '', 'button--primary')).toBe(
      'button button--primary',
    );
  });
});
