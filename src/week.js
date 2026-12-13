export const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const splits = {
  Fuerza: [
    { id: 'empuje', day: 'Lunes', focus: 'Pecho y tríceps' },
    { id: 'tiron', day: 'Miércoles', focus: 'Espalda y bíceps' },
    { id: 'piernas', day: 'Viernes', focus: 'Piernas y abdomen' },
  ],
  Resistencia: [
    { id: 'resistencia-1', day: 'Lunes', focus: 'Pecho, hombros y tríceps' },
    { id: 'resistencia-2', day: 'Miércoles', focus: 'Espalda, bíceps y oblicuos' },
    { id: 'resistencia-3', day: 'Viernes', focus: 'Piernas y abdomen' },
  ],
};

// La semana cambia el lunes a medianoche, en hora local.
export function weekStart(date = new Date()) {
  const monday = new Date(date);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const month = String(monday.getMonth() + 1).padStart(2, '0');
  const day = String(monday.getDate()).padStart(2, '0');
  return `${monday.getFullYear()}-${month}-${day}`;
}

function dateInWeek(week, offset) {
  const date = new Date(week + 'T12:00:00');
  date.setDate(date.getDate() + offset);
  return date;
}

export function shiftWeek(week, direction) {
  return weekStart(dateInWeek(week, direction * 7));
}

export function weekNumber(week) {
  // El jueves determina a qué año pertenece la semana ISO.
  const thursday = new Date(week + 'T00:00:00Z');
  thursday.setUTCDate(thursday.getUTCDate() + 3);
  const january = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  return 1 + Math.floor((thursday.getTime() - january) / (7 * 86400000));
}

const range = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });

export function weekLabel(week) {
  return range.formatRange(dateInWeek(week, 0), dateInWeek(week, 6));
}
