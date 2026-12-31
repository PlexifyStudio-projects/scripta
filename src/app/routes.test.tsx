import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '@/app/routes';
import { notFoundTitle, pages } from '@/config/pages';

// El entorno de pruebas no implementa el desplazamiento de la ventana.
vi.stubGlobal('scrollTo', vi.fn());

function renderAt(path: string) {
  render(
    <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />,
  );
}

describe('rutas', () => {
  it.each(Object.values(pages))('$path tiene página, título y un solo h1', (page) => {
    renderAt(page.path);
    expect(document.title).toBe(page.title);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.queryByText('This page doesn’t exist')).not.toBeInTheDocument();
  });

  it('avisa cuando la página no existe', () => {
    renderAt('/nope');
    expect(document.title).toBe(notFoundTitle);
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('actualiza las semanas al escribir una frecuencia y conserva la última válida', () => {
    renderAt('/scheduling');
    const input = screen.getByRole('textbox', { name: 'Speech therapy' });
    fireEvent.change(input, { target: { value: '3w2' } });
    expect(screen.getByText('6 visits')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: '3w' } });
    expect(input).toBeInvalid();
    expect(screen.getAllByText('Week 1: 3')).toHaveLength(1);
  });
});
