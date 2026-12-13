import { screen, fireEvent } from '@testing-library/react';
import { delay, http, HttpResponse } from 'msw';
import { catalog, items } from '../src/domain';
import { server } from './setup';
import { renderApp } from './renderApp';

test('carga el catálogo por REST y consulta el detalle al seleccionar un elemento', async () => {
  server.use(http.get(catalog.endpoint, async () => {
    await delay(30);
    return HttpResponse.json(items);
  }));
  renderApp();
  expect(screen.getByRole('status')).toHaveTextContent('Cargando');
  fireEvent.click(await screen.findByRole('link', { name: items[0].title }));
  expect(await screen.findByRole('heading', { name: items[0].title })).toBeVisible();
  expect(screen.getByRole('checkbox', { name: 'Sentadillas' })).toBeVisible();
  expect(screen.getByText('150 kcal de referencia')).toBeVisible();
  fireEvent.click(screen.getByRole('link', { name: /Volver a/ }));
  expect(await screen.findByRole('link', { name: items[0].title })).toBeVisible();
});

test('filtra las tarjetas por categoría y conserva el filtro al volver del detalle', async () => {
  renderApp();
  fireEvent.click(await screen.findByRole('button', { name: 'Cardio' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'Cardio por intervalos' }));
  fireEvent.click(await screen.findByRole('link', { name: /Volver a entrenamientos/ }));
  expect(await screen.findByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Movilidad' }));
  expect(screen.getByRole('link', { name: 'Movilidad de cuerpo completo' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Fuerza' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  fireEvent.click(screen.getByRole('button', { name: 'Todas' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(10);
});

test('muestra el catálogo vacío cuando la lista no trae elementos', async () => {
  server.use(http.get(catalog.endpoint, () => HttpResponse.json([])));
  renderApp();
  expect(await screen.findByText(/Por ahora no hay/)).toBeVisible();
});

test('permite reintentar cuando REST responde con un error', async () => {
  server.use(http.get(catalog.endpoint, () => new HttpResponse(null, { status: 503 }), { once: true }));
  renderApp();
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el listado.');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('link', { name: items[0].title })).toBeVisible();
});

test('ofrece volver al inicio si la ruta no existe', () => {
  renderApp('/desconocida');
  expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
});
