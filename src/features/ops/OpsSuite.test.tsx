import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OpsSuite } from '@/features/ops/OpsSuite';

const press = (name: string | RegExp) => {
  fireEvent.click(screen.getByRole('button', { name }));
};
const wait = (ms: number) => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

/** «All» está en el menú y en los filtros de la hoja */
const pressAll = (position: number) => {
  const button = screen.getAllByRole('button', { name: 'All' }).at(position);
  if (button) fireEvent.click(button);
};

describe('OpsSuite', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('no envía nada sin permiso, y se puede cancelar antes de que salga', () => {
    render(<OpsSuite initial="board" />);
    const cora = () => screen.getByRole('row', { name: /Montclair/ });
    wait(20_000);
    expect(cora()).toHaveTextContent('Needed');
    press('Ask them');
    press('Cancel');
    wait(20_000);
    expect(cora()).toHaveTextContent('Needed');
  });

  it('con permiso, la respuesta llega a la hoja, a restaffs y a los chats', () => {
    render(<OpsSuite initial="board" />);
    press('Ask them');
    wait(5000);
    expect(screen.getByRole('row', { name: /Montclair/ })).toHaveTextContent('Kira B+1');
    wait(3200);
    expect(screen.getByText('Kira said yes')).toBeInTheDocument();
    pressAll(0);
    press(/Therapist changes/);
    expect(screen.getAllByText(/said yes/).length).toBeGreaterThan(1);
    press('Chats');
    expect(screen.getByText(/can you see Cora/)).toBeInTheDocument();
  });

  it('cambia de día, busca y añade un paciente', () => {
    render(<OpsSuite initial="board" />);
    press(/Sat 12/);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    press('Add patient');
    expect(screen.getByRole('row', { name: /Nava, Luis/ })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'pomona' } });
    expect(screen.getAllByRole('row')).toHaveLength(2);
  });

  it('«All» enseña cada módulo y cuenta para qué sirve', () => {
    render(<OpsSuite initial="home" />);
    pressAll(0);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'email' } });
    press(/Email/);
    expect(screen.getByText(/reads each referral/)).toBeInTheDocument();
  });

  it('filtra la hoja por estado', () => {
    render(<OpsSuite initial="board" />);
    press(/\d New$/);
    expect(screen.queryByText('Montclair, Cora')).not.toBeInTheDocument();
    pressAll(-1);
    expect(screen.getByText('Montclair, Cora')).toBeInTheDocument();
  });

  it('si alguien escribe, ScriptaAI se aparta de ese chat', () => {
    render(<OpsSuite initial="messages" />);
    fireEvent.change(screen.getByRole('textbox', { name: /Write to/ }), {
      target: { value: 'Thanks!' },
    });
    press('Send');
    expect(screen.getByText('Thanks!')).toBeInTheDocument();
    expect(screen.getByText(/stays out of this chat/)).toBeInTheDocument();
  });

  it('ScriptaAI entiende lo escrito y no pregunta a nadie sin permiso', () => {
    render(<OpsSuite initial="ai" />);
    const box = screen.getByRole('textbox', { name: 'Ask ScriptaAI something' });
    fireEvent.change(box, { target: { value: 'who is close to Cora?' } });
    press('Ask');
    wait(1300);
    expect(screen.getByText(/Two people are close/)).toBeInTheDocument();
    wait(20_000);
    expect(screen.getByText('Can I ask both of them?')).toBeInTheDocument();
    press('Ask them');
    wait(5000);
    wait(3200);
    expect(screen.getByText(/Kira said yes/)).toBeInTheDocument();
  });
});
