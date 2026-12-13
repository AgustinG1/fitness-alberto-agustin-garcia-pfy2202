import { shiftWeek, weekNumber, weekStart } from '../src/week';

test('el lunes inicia otra semana incluso al cambiar de año', () => {
  expect(weekNumber('2026-12-07')).toBe(50);
  expect(weekNumber('2026-12-28')).toBe(53);
  expect(weekNumber('2027-01-04')).toBe(1);
  expect(weekNumber('2024-12-30')).toBe(1);
  expect(weekStart(new Date(2027, 0, 3, 23, 59))).toBe('2026-12-28');
  expect(shiftWeek('2026-12-28', 1)).toBe('2027-01-04');
  expect(shiftWeek('2027-01-04', -1)).toBe('2026-12-28');
});
