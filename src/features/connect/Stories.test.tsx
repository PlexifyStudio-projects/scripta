import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Stories } from '@/features/connect/Stories';

const names = ['scripta', 'ai', 'opsMap'] as const;

function Probe() {
  const [turn, setTurn] = useState(0);
  return (
    <Stories
      turn={turn}
      active={names[turn % names.length] ?? 'scripta'}
      held={false}
      plays
      pathOf={() => '/operations'}
      onNext={() => {
        setTurn(turn + 1);
      }}
    />
  );
}
const show = () =>
  render(
    <MemoryRouter>
      <Probe />
    </MemoryRouter>,
  );
const wait = (ms: number) => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe('preguntas de las fichas', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('cada respuesta que se toca enseña la suya, y se puede cambiar', () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Nobody yet' }));
    expect(screen.getByRole('link')).toHaveTextContent('The office does, right then.');
    fireEvent.click(screen.getByRole('button', { name: 'The office' }));
    expect(screen.getByRole('link')).toHaveTextContent('Yes. The moment it is signed.');
  });

  it('si nadie juega se contesta sola y pasa a la siguiente', () => {
    show();
    wait(3100);
    expect(screen.getByText('Yes. The moment it is signed.')).toBeInTheDocument();
    wait(4700);
    expect(screen.getByText('Can I write to Kira and Hilda?')).toBeInTheDocument();
  });

  it('espera mientras alguien está en la tarjeta', () => {
    show();
    fireEvent.pointerEnter(screen.getByRole('group'));
    wait(20000);
    expect(screen.getByText('Pick one and see what happens')).toBeInTheDocument();
  });
});
