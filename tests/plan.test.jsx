import { screen, fireEvent } from '@testing-library/react';
import { items } from '../src/domain';
import { renderApp } from './renderApp';

test('agrega una rutina al plan, la completa y conserva el avance al volver a abrirlo', async () => {
  const view = renderApp('/plan');
  expect(screen.getByText(/Todavía no tienes/)).toBeVisible();
  fireEvent.click(screen.getByRole('link', { name: 'Explorar entrenamientos' }));
  fireEvent.click(await screen.findByRole('link', { name: items[0].title }));
  fireEvent.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));
  expect(screen.getByRole('status')).toHaveTextContent('Entrenamiento en tu plan.');
  fireEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
  expect(screen.getByRole('status')).toHaveTextContent('0 de 1 completados');
  fireEvent.click(screen.getByRole('button', { name: 'Completar ' + items[0].title }));
  expect(screen.getByRole('status')).toHaveTextContent('1 de 1 completados');
  view.unmount();
  renderApp('/plan');
  expect(screen.getByRole('status')).toHaveTextContent('1 de 1 completados');
  fireEvent.click(screen.getByRole('button', { name: 'Volver a pendiente ' + items[0].title }));
  expect(screen.getByRole('status')).toHaveTextContent('0 de 1 completados');
  expect(screen.getByText('Pendiente')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Quitar ' + items[0].title }));
  expect(screen.getByText(/Todavía no tienes/)).toBeVisible();
});

test('agrega el plan de resistencia respetando los días y las marcas que ya existen', () => {
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    { id: 'resistencia-1', day: 'Martes', checked: ['Flexiones inclinadas'] },
    { id: 'resistencia-2', checked: ['Plancha lateral'] },
  ]));
  renderApp('/plan');
  fireEvent.click(screen.getByRole('button', { name: 'Agregar plan de resistencia' }));
  expect(screen.getAllByRole('combobox')).toHaveLength(3);
  expect(screen.getByRole('combobox', { name: /Resistencia 1/ })).toHaveValue('Martes');
  expect(screen.getByRole('combobox', { name: /Resistencia 2/ })).toHaveValue('Miércoles');
  expect(screen.getByRole('combobox', { name: /Resistencia 3/ })).toHaveValue('Viernes');
  expect(screen.getAllByText('1 de 5 ejercicios')).toHaveLength(2);
  expect(screen.queryByRole('button', { name: /Agregar plan/ })).not.toBeInTheDocument();
});

test('asigna los días del plan si las tres rutinas se agregaron por separado', () => {
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    { id: 'empuje', day: 'Martes' }, { id: 'tiron' }, { id: 'piernas' },
  ]));
  renderApp('/plan');
  fireEvent.click(screen.getByRole('button', { name: 'Agregar plan de fuerza' }));
  const days = screen.getAllByRole('combobox').map((select) => select.value);
  expect(days).toEqual(['Martes', 'Miércoles', 'Viernes']);
});

test('suma solo las rutinas completas de la semana visible y descuenta las que se quitan', () => {
  const view = renderApp('/plan?semana=2026-12-28');
  const total = () => screen.getByRole('status');
  const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
  expect(screen.getByText('Semana 53')).toBeVisible();
  expect(total()).toHaveTextContent('0 kcal');
  click('Agregar plan de fuerza');
  click(/Completar Empuje/);
  expect(total()).toHaveTextContent('145 kcal');
  click(/Completar Tirón/);
  expect(total()).toHaveTextContent('295 kcal');
  click('Semana siguiente');
  expect(screen.getByText('Semana 1')).toBeVisible();
  expect(total()).toHaveTextContent('0 kcal');
  view.unmount();
  renderApp('/plan?semana=2026-12-28');
  expect(total()).toHaveTextContent('295 kcal');
  click(/Volver a pendiente Empuje/);
  expect(total()).toHaveTextContent('150 kcal');
  click(/Quitar Tirón/);
  expect(total()).toHaveTextContent('0 kcal');
});

test('organiza tres días y mantiene el avance independiente cada semana', async () => {
  const view = renderApp('/plan');
  const button = (name) => screen.getByRole('button', { name });
  const day = (name) => screen.getByRole('combobox', { name });
  fireEvent.click(button('Agregar plan de fuerza'));
  expect(day(/Día de Empuje/)).toHaveValue('Lunes');
  expect(day(/Día de Tirón/)).toHaveValue('Miércoles');
  expect(day(/Día de Piernas/)).toHaveValue('Viernes');
  fireEvent.change(day(/Día de Empuje/), { target: { value: 'Martes' } });
  fireEvent.click(button(/Completar Empuje/));
  fireEvent.click(button(/Quitar Tirón/));
  fireEvent.click(button('Agregar plan de fuerza'));
  expect(screen.getByRole('status')).toHaveTextContent('1 de 3 completados');
  fireEvent.click(button('Semana siguiente'));
  expect(screen.getByText(/Todavía no tienes/)).toBeVisible();
  fireEvent.click(screen.getByRole('link', { name: 'Explorar entrenamientos' }));
  fireEvent.click(await screen.findByRole('link', { name: /Empuje · Pecho/ }));
  const check = await screen.findByRole('checkbox', { name: 'Press de banca con barra' });
  expect(check).not.toBeChecked();
  fireEvent.click(check);
  fireEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
  expect(screen.getByText('1 de 6 ejercicios')).toBeVisible();
  fireEvent.click(button('Semana anterior'));
  expect(day(/Día de Empuje/)).toHaveValue('Martes');
  expect(screen.getByRole('status')).toHaveTextContent('1 de 3 completados');
  view.unmount();
  renderApp('/plan');
  fireEvent.click(button('Semana siguiente'));
  expect(screen.getByText('1 de 6 ejercicios')).toBeVisible();
  fireEvent.click(button(/Quitar Empuje/));
  fireEvent.click(button('Volver a esta semana'));
  expect(day(/Día de Empuje/)).toHaveValue('Martes');
  expect(screen.getByRole('status')).toHaveTextContent('1 de 3 completados');
});
