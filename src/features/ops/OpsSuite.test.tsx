import { act, fireEvent, render as mount, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OpsSuite } from '@/features/ops/OpsSuite';

const render = (suite: ReactNode) => mount(<MemoryRouter>{suite}</MemoryRouter>);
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
    press(/to cover/);
    expect(screen.getAllByText(/said yes/).length).toBeGreaterThan(1);
    press('Chats');
    expect(screen.getByText(/can you see Cora/)).toBeInTheDocument();
  });

  it('cambia de día, busca y añade un paciente', () => {
    render(<OpsSuite initial="board" />);
    press(/Sat 12/);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    press('New patient');
    expect(screen.getByRole('row', { name: /Nava, Luis/ })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'pomona' } });
    expect(screen.getAllByRole('row')).toHaveLength(2);
  });

  it('«All» abre pantallas, lleva a las páginas y deja lo demás con candado', () => {
    render(<OpsSuite initial="home" />);
    pressAll(0);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'e' } });
    expect(screen.getByRole('link', { name: /Email/ })).toHaveAttribute(
      'href',
      '/operations/messages',
    );
    expect(screen.queryByRole('button', { name: /Frequencies/ })).toBeNull();
    press(/came in today/);
    expect(screen.getByRole('row', { name: /Montclair/ })).toBeInTheDocument();
  });

  it('filtra la hoja por estado', () => {
    render(<OpsSuite initial="board" />);
    press(/\d New$/);
    expect(screen.queryByRole('row', { name: /Montclair/ })).not.toBeInTheDocument();
    press(/\d New$/);
    expect(screen.getByRole('row', { name: /Montclair/ })).toBeInTheDocument();
  });

  it('si alguien escribe, ScriptaAI se aparta de ese chat', () => {
    render(<OpsSuite initial="messages" />);
    fireEvent.change(screen.getByRole('textbox', { name: /Write to/ }), {
      target: { value: 'Thanks!' },
    });
    press('Send');
    expect(screen.getByText('Thanks!')).toBeInTheDocument();
    expect(screen.getByText(/stays out of this chat/)).toBeInTheDocument();
    press('Do not send');
    expect(screen.queryByText('Thanks!')).not.toBeInTheDocument();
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
