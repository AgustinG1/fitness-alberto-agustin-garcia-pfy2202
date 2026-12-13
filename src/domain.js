export const catalog = {
  name: 'Ritmo',
  section: 'Entrenamientos',
  title: 'Elige tu entrenamiento',
  intro: '¿Qué toca hoy? Arma tu semana en Mi plan y retoma cada rutina donde la dejaste.',
  itemPlural: 'entrenamientos',
  endpoint: '/api/entrenamientos',
  field: 'entrenamiento',
};

export const items = [
  {
    id: 'circuito',
    title: 'Circuito de cuerpo completo',
    subtitle: '30 min',
    category: 'Fuerza',
    description: 'Circuito de fuerza con peso corporal y mancuernas.',
    schedule: {
      calories: 150,
      exercises: [
        { name: 'Sentadillas', sets: 3, reps: '12', rest: '60 s' },
        { name: 'Flexiones', sets: 3, reps: '10', rest: '60 s' },
        { name: 'Remo con mancuernas', sets: 2, reps: '10', rest: '60 s' },
        { name: 'Press de hombros con mancuernas', sets: 2, reps: '10', rest: '60 s' },
        { name: 'Curl de bíceps con mancuernas', sets: 2, reps: '10', rest: '45 s' },
        { name: 'Extensión de tríceps con mancuerna', sets: 2, reps: '10', rest: '45 s' },
        { name: 'Crunch inverso', sets: 2, reps: '10–15', rest: '45 s' },
        { name: 'Plancha', sets: 3, reps: '30 s', rest: '45 s' },
      ],
    },
  },
  {
    id: 'intervalos',
    title: 'Cardio por intervalos',
    subtitle: '25 min',
    category: 'Cardio',
    description: 'Alterna bloques de movimiento y descanso a un ritmo que puedas mantener.',
    schedule: {
      calories: 140,
      exercises: [
        { name: 'Saltos de tijera', sets: 4, reps: '20', rest: '45 s' },
        { name: 'Marcha rápida', sets: 4, reps: '60 pasos', rest: '45 s' },
        { name: 'Zancadas caminando', sets: 4, reps: '8 por lado', rest: '60 s' },
        { name: 'Sentadillas sin peso', sets: 4, reps: '10', rest: '60 s' },
      ],
    },
  },
  {
    id: 'movilidad',
    title: 'Movilidad de cuerpo completo',
    subtitle: '20 min',
    category: 'Movilidad',
    description: 'Movimientos suaves para hombros, espalda, caderas y tobillos.',
    schedule: {
      calories: 60,
      exercises: [
        { name: 'Rotación de hombros', sets: 2, reps: '10', rest: '30 s' },
        { name: 'Zancada con rotación de tronco', sets: 2, reps: '6 por lado', rest: '45 s' },
        { name: 'Elevaciones de talones', sets: 2, reps: '12', rest: '30 s' },
        { name: 'Puente de cadera', sets: 2, reps: '12', rest: '45 s' },
      ],
    },
  },
  {
    id: 'resistencia-1',
    title: 'Resistencia 1 · Empuje',
    subtitle: '25–30 min',
    category: 'Resistencia',
    description: 'Pecho, hombros y tríceps con press, flexiones y extensiones en polea.',
    schedule: {
      calories: 120,
      exercises: [
        { name: 'Press inclinado con mancuernas', sets: 4, reps: '15–18', rest: '40 s' },
        { name: 'Press de hombros con mancuernas', sets: 3, reps: '12–15', rest: '45 s' },
        { name: 'Flexiones inclinadas', sets: 3, reps: '12–15', rest: '40 s' },
        { name: 'Elevaciones laterales con mancuernas', sets: 3, reps: '15–20', rest: '30 s' },
        { name: 'Extensión de tríceps en polea', sets: 3, reps: '15–20', rest: '40 s' },
      ],
    },
  },
  {
    id: 'resistencia-2',
    title: 'Resistencia 2 · Tirón',
    subtitle: '30–35 min',
    category: 'Resistencia',
    description: 'Espalda y bíceps con jalón y remos. Termina con plancha lateral para el abdomen.',
    schedule: {
      calories: 120,
      exercises: [
        { name: 'Jalón al pecho en polea', sets: 4, reps: '16–20', rest: '40 s' },
        { name: 'Remo sentado en polea baja', sets: 4, reps: '15–20', rest: '40 s' },
        { name: 'Remo con mancuerna a una mano', sets: 3, reps: '12–15 por lado', rest: '45 s' },
        { name: 'Curl martillo con mancuernas', sets: 3, reps: '15–18', rest: '40 s' },
        { name: 'Plancha lateral', sets: 3, reps: '20–30 s por lado', rest: '30 s' },
      ],
    },
  },
  {
    id: 'resistencia-3',
    title: 'Resistencia 3 · Piernas y abdomen',
    subtitle: '35–40 min',
    category: 'Resistencia',
    description: 'Cuádriceps, femorales y pantorrillas con sentadillas, peso muerto y zancadas. Cierra con plancha frontal.',
    schedule: {
      calories: 150,
      exercises: [
        { name: 'Sentadilla con mancuerna', sets: 4, reps: '18–20', rest: '45 s' },
        { name: 'Peso muerto rumano con barra', sets: 4, reps: '15–18', rest: '45 s' },
        { name: 'Zancadas búlgaras', sets: 3, reps: '15 por pierna', rest: '45 s' },
        { name: 'Puente de cadera', sets: 3, reps: '18–20', rest: '40 s' },
        { name: 'Elevaciones de talones', sets: 3, reps: '18–20', rest: '30 s' },
        { name: 'Plancha frontal', sets: 3, reps: '30–40 s', rest: '30 s' },
      ],
    },
  },
  {
    id: 'brazos-hombros',
    title: 'Brazos y hombros',
    subtitle: '30 min',
    category: 'Fuerza',
    description: 'Bíceps, tríceps y hombros con mancuernas.',
    schedule: {
      calories: 110,
      exercises: [
        { name: 'Press militar sentado con mancuernas', sets: 3, reps: '8–12', rest: '90 s' },
        { name: 'Elevaciones laterales', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Pájaros con mancuernas', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Curl inclinado con mancuernas', sets: 3, reps: '8–12', rest: '60 s' },
        { name: 'Press francés con mancuernas', sets: 3, reps: '8–12', rest: '60 s' },
        { name: 'Curl martillo', sets: 3, reps: '8–12', rest: '60 s' },
      ],
    },
  },
  {
    id: 'empuje',
    title: 'Empuje · Pecho y tríceps',
    subtitle: '35–40 min',
    category: 'Fuerza',
    description: 'Press de banca, aperturas y trabajo de hombros y tríceps.',
    schedule: {
      calories: 145,
      exercises: [
        { name: 'Press de banca con barra', sets: 3, reps: '8–12', rest: '2 min' },
        { name: 'Press inclinado con mancuernas', sets: 3, reps: '8–12', rest: '90 s' },
        { name: 'Aperturas en polea', sets: 3, reps: '8–12', rest: '60 s' },
        { name: 'Elevaciones laterales', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Extensión de tríceps en polea', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Extensión de tríceps sobre la cabeza', sets: 3, reps: '10–15', rest: '60 s' },
      ],
    },
  },
  {
    id: 'tiron',
    title: 'Tirón · Espalda y bíceps',
    subtitle: '40–45 min',
    category: 'Fuerza',
    description: 'Jalones, remos y dos variantes de curl para bíceps.',
    schedule: {
      calories: 150,
      exercises: [
        { name: 'Jalón al pecho', sets: 4, reps: '8–12', rest: '2 min' },
        { name: 'Remo en T', sets: 3, reps: '8–12', rest: '90 s' },
        { name: 'Remo Gironda', sets: 3, reps: '8–12', rest: '90 s' },
        { name: 'Face pull en polea', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Curl predicador', sets: 3, reps: '8–12', rest: '60 s' },
        { name: 'Curl martillo', sets: 3, reps: '8–12', rest: '60 s' },
      ],
    },
  },
  {
    id: 'piernas',
    title: 'Piernas y abdomen',
    subtitle: '45–50 min',
    category: 'Fuerza',
    description: 'Tren inferior con prensa, sentadilla búlgara y empuje de cadera.',
    schedule: {
      calories: 180,
      exercises: [
        { name: 'Prensa de piernas', sets: 4, reps: '8–12', rest: '2 min' },
        { name: 'Sentadilla búlgara', sets: 3, reps: '8–12 por lado', rest: '90 s' },
        { name: 'Hip thrust con barra', sets: 3, reps: '8–12', rest: '2 min' },
        { name: 'Curl femoral', sets: 3, reps: '10–15', rest: '90 s' },
        { name: 'Elevaciones de talones', sets: 3, reps: '10–15', rest: '60 s' },
        { name: 'Crunch en polea', sets: 3, reps: '10–15', rest: '60 s' },
      ],
    },
  },
];

function exerciseNames(item) {
  return item.schedule.exercises.map((exercise) => exercise.name);
}

export function planEntry(item, week, checked, day = '') {
  return {
    id: item.id, title: item.title, names: exerciseNames(item),
    calories: item.schedule.calories, week, day, checked,
  };
}

// Recupera los ejercicios marcados antes de dividir las rutinas de resistencia.
function moveResistanceChecks(saved, currentWeek) {
  const result = [...saved];
  const routines = items.filter((item) => item.category === 'Resistencia');
  for (const entry of saved) {
    if (!entry.checked.length || !routines.some((item) => item.id === entry.id)) continue;
    const week = entry.week || currentWeek;
    for (const routine of routines) {
      if (routine.id === entry.id) continue;
      const moved = exerciseNames(routine).filter((name) => entry.checked.includes(name));
      if (!moved.length) continue;
      const index = result.findIndex((value) => value.id === routine.id && (value.week || currentWeek) === week);
      if (index === -1) result.push({ id: routine.id, week, checked: moved });
      else result[index] = { ...result[index], checked: [...result[index].checked, ...moved] };
    }
  }
  return result;
}

export function restorePlan(saved, currentWeek) {
  if (!Array.isArray(saved)) return [];
  const replacements = { 'fuerza-a': 'resistencia-1', 'fuerza-b': 'resistencia-2' };
  const entries = saved.filter((entry) => typeof entry?.id === 'string').map((entry) => ({
    ...entry,
    checked: Array.isArray(entry.checked) ? entry.checked : [],
  }));
  return moveResistanceChecks(entries, currentWeek).flatMap((entry) => {
    const replacement = replacements[entry.id];
    const item = items.find(({ id }) => id === (replacement || entry.id));
    if (!item) return [];
    const workout = planEntry(item, entry.week || currentWeek, [], entry.day);
    // De Fuerza A y B solo se conserva la fecha.
    if (!replacement) {
      workout.checked = entry.completed ? workout.names : workout.names.filter((name) => entry.checked.includes(name));
    }
    return [workout];
  });
}
