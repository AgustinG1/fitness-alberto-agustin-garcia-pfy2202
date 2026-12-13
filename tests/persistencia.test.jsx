import { screen, fireEvent } from '@testing-library/react';
import { shiftWeek, weekStart } from '../src/week';
import { renderApp } from './renderApp';

test('conserva los planes anteriores y separa los ejercicios de cada rutina', async () => {
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    { id: 'tiron', completed: true }, { id: 'brazos-hombros', completed: false }, { id: 'retirada' },
  ]));
  renderApp('/plan');
  expect(screen.getByRole('status')).toHaveTextContent('1 de 2 completados');
  fireEvent.click(screen.getByRole('link', { name: 'Brazos y hombros' }));
  expect(await screen.findByRole('checkbox', { name: 'Curl martillo' })).not.toBeChecked();
  fireEvent.click(screen.getByRole('link', { name: 'Ver mi plan' }));
  fireEvent.click(screen.getByRole('link', { name: /Tirón/ }));
  expect(await screen.findByRole('checkbox', { name: 'Curl martillo' })).toBeChecked();
});

test('conserva los días de Fuerza A y B al pasar a resistencia', () => {
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    { id: 'fuerza-a', day: 'Lunes', checked: ['Press inclinado con mancuernas'] },
    { id: 'fuerza-b', day: 'Jueves', completed: true },
  ]));
  renderApp('/plan');
  expect(screen.getByRole('combobox', { name: /Resistencia 1/ })).toHaveValue('Lunes');
  expect(screen.getByRole('combobox', { name: /Resistencia 2/ })).toHaveValue('Jueves');
  expect(screen.getAllByText('0 de 5 ejercicios')).toHaveLength(2);
});

test('mueve las marcas de resistencia con sus ejercicios sin mezclarlas entre semanas', () => {
  const week = weekStart();
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    { id: 'resistencia-1', week, day: 'Martes', checked: ['Sentadilla con mancuerna', 'Remo con mancuerna a una mano'] },
    { id: 'resistencia-2', week, checked: ['Puente de cadera', 'Press de hombros con mancuernas'] },
    { id: 'resistencia-1', week: shiftWeek(week, 1), checked: ['Plancha frontal'] },
  ]));
  const view = renderApp('/plan');
  expect(screen.getAllByText('1 de 5 ejercicios')).toHaveLength(2);
  expect(screen.getByText('2 de 6 ejercicios')).toBeVisible();
  expect(screen.getByRole('combobox', { name: /Resistencia 1/ })).toHaveValue('Martes');
  view.unmount();
  renderApp('/plan');
  expect(screen.getByText('2 de 6 ejercicios')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Semana siguiente' }));
  expect(screen.getByText('1 de 6 ejercicios')).toBeVisible();
});

test('muestra el plan vacío si el navegador contiene datos que no se pueden leer', () => {
  window.localStorage.setItem('ritmo-plan', 'registro incompleto');
  renderApp('/plan');
  expect(screen.getByText(/Todavía no tienes/)).toBeVisible();
});

test('conserva las otras rutinas si una tiene marcas inválidas', () => {
  window.localStorage.setItem('ritmo-plan', JSON.stringify([
    null, { id: 'empuje', checked: {} }, { id: 'tiron', checked: ['Remo en T'] },
  ]));
  renderApp('/plan');
  expect(screen.getByText('1 de 6 ejercicios')).toBeVisible();
  expect(screen.getByText('0 de 6 ejercicios')).toBeVisible();
});
