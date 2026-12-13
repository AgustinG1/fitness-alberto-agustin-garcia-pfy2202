import { screen, fireEvent, waitFor, within } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { items } from '../src/domain';
import { server } from './setup';
import { renderApp } from './renderApp';

test('muestra en orden las series, repeticiones y descansos de resistencia', async () => {
  renderApp();
  fireEvent.click(await screen.findByRole('button', { name: 'Resistencia' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  for (const [title, expected] of [
    ['Resistencia 1', [
      ['Press inclinado con mancuernas', '4', '15–18', '40 s'],
      ['Press de hombros con mancuernas', '3', '12–15', '45 s'],
      ['Flexiones inclinadas', '3', '12–15', '40 s'],
      ['Elevaciones laterales con mancuernas', '3', '15–20', '30 s'],
      ['Extensión de tríceps en polea', '3', '15–20', '40 s'],
    ]],
    ['Resistencia 2', [
      ['Jalón al pecho en polea', '4', '16–20', '40 s'],
      ['Remo sentado en polea baja', '4', '15–20', '40 s'],
      ['Remo con mancuerna a una mano', '3', '12–15 por lado', '45 s'],
      ['Curl martillo con mancuernas', '3', '15–18', '40 s'],
      ['Plancha lateral', '3', '20–30 s por lado', '30 s'],
    ]],
    ['Resistencia 3', [
      ['Sentadilla con mancuerna', '4', '18–20', '45 s'],
      ['Peso muerto rumano con barra', '4', '15–18', '45 s'],
      ['Zancadas búlgaras', '3', '15 por pierna', '45 s'],
      ['Puente de cadera', '3', '18–20', '40 s'],
      ['Elevaciones de talones', '3', '18–20', '30 s'],
      ['Plancha frontal', '3', '30–40 s', '30 s'],
    ]],
  ]) {
    fireEvent.click(await screen.findByRole('link', { name: new RegExp(title) }));
    const rows = within(await screen.findByRole('table')).getAllByRole('row');
    expect(rows).toHaveLength(expected.length + 1);
    expected.forEach(([name, ...values], index) => {
      const row = within(rows[index + 1]);
      expect(row.getByRole('checkbox', { name })).toBeVisible();
      expect(row.getAllByRole('cell').map((cell) => cell.textContent)).toEqual([String(index + 1), ...values]);
    });
    expect(screen.getByText(/kcal de referencia/)).toBeVisible();
    fireEvent.click(screen.getByRole('link', { name: /Volver a entrenamientos/ }));
    expect(await screen.findByRole('button', { name: 'Resistencia' })).toHaveAttribute('aria-pressed', 'true');
  }
});

test.each(items)('guarda el avance por ejercicio en $title', async (item) => {
  const path = '/detalle/' + item.id;
  const view = renderApp(path);
  const checks = await screen.findAllByRole('checkbox');
  const total = item.schedule.exercises.length;
  expect(checks).toHaveLength(total);
  fireEvent.click(checks[0]);
  expect(screen.getByRole('progressbar')).toHaveValue(1);
  view.unmount();

  renderApp(path);
  const restored = await screen.findAllByRole('checkbox');
  expect(restored[0]).toBeChecked();
  restored.slice(1).forEach((check) => fireEvent.click(check));
  expect(screen.getByText('¡Rutina completada!')).toBeVisible();
  expect(screen.getByText(item.schedule.calories + ' kcal de referencia')).toBeVisible();
  fireEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
  expect(screen.getByRole('status')).toHaveTextContent('1 de 1 completados');
  expect(screen.getByRole('progressbar', { name: item.title })).toHaveValue(total);
  fireEvent.click(screen.getByRole('link', { name: item.title }));
  fireEvent.click(await screen.findByRole('checkbox', { name: item.schedule.exercises[0].name }));
  fireEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
  expect(screen.getByText('En curso')).toBeVisible();
  expect(screen.getByText(`${total - 1} de ${total} ejercicios`)).toBeVisible();
  expect(screen.getByRole('status')).toHaveTextContent('0 de 1 completados');
});

test('informa si el identificador del detalle no existe', async () => {
  renderApp('/detalle/no-existe');
  expect(await screen.findByRole('heading', { name: 'Detalle no encontrado' })).toBeVisible();
});

test('permite recuperar el detalle después de un error en GraphQL', async () => {
  server.use(graphql.query('Detalle', () => HttpResponse.json({
    errors: [{ message: 'Servicio en mantenimiento' }],
  }), { once: true }));
  renderApp('/detalle/' + items[0].id);
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el detalle.');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: items[0].title })).toBeVisible();
});

test('permite volver a intentar si GraphQL falla dos veces seguidas', async () => {
  const fail = jest.fn(() => HttpResponse.json({
    errors: [{ message: 'Servicio en mantenimiento' }],
  }));
  server.use(
    graphql.query('Detalle', fail, { once: true }),
    graphql.query('Detalle', fail, { once: true }),
  );

  renderApp('/detalle/' + items[0].id);
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el detalle.');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  await waitFor(() => expect(fail).toHaveBeenCalledTimes(2));
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el detalle.');

  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: items[0].title })).toBeVisible();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
