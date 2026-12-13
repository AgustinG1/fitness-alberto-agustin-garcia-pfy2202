import { useEffect, useState } from 'react';
import { ApolloProvider, useQuery } from '@apollo/client';
import { Link, NavLink, Route, Routes, useMatch, useParams, useSearchParams } from 'react-router-dom';
import { catalog, planEntry, restorePlan } from './domain';
import { days, shiftWeek, splits, weekLabel, weekNumber, weekStart } from './week';
import { detailQuery, loadCatalog } from './services';

const planKey = 'ritmo-plan';

function readPlan() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(planKey));
    return restorePlan(saved, weekStart());
  } catch {
    return [];
  }
}

const categoryIcons = {
  Fuerza: 'M2 10v4m3-8v12m3-10v8m0-4h8m0-4v8m3-10v12m3-8v4',
  Cardio: 'M2 12h5l3-8 4 16 3-8h5',
  Resistencia: 'M12 12C9 8 8 7 6 7a5 5 0 0 0 0 10c2 0 3-1 6-5s4-5 6-5a5 5 0 0 1 0 10c-2 0-3-1-6-5Z',
  Movilidad: 'M3 18c2-6 5-8 9-8s7-2 9-7M5 21c2-4 4-5 8-5s7-2 8-5',
};

function WorkoutInfo({ item }) {
  return (
    <div className="workout-info">
      <span className="category" data-category={item.category}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={categoryIcons[item.category]} /></svg>
        {item.category}
      </span>
      <span className="duration">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
        </svg>
        {item.subtitle}
      </span>
    </div>
  );
}

function Catalog({ category, onCategory, search }) {
  const [state, setState] = useState({ status: 'loading' });
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    loadCatalog(request.signal).then(
      (items) => { if (!request.signal.aborted) setState({ status: 'ready', items }); },
      () => { if (!request.signal.aborted) setState({ status: 'error' }); },
    );
    return () => request.abort();
  }, [revision]);

  function retry() {
    setState({ status: 'loading' });
    setRevision((value) => value + 1);
  }

  return (
    <>
      <section className="intro">
        <h1>{catalog.title}</h1>
        <p>{catalog.intro}</p>
      </section>
      {state.status === 'loading' && <p role="status">Cargando {catalog.itemPlural}…</p>}
      {state.status === 'error' && (
        <div className="panel">
          <p role="alert">No se pudo cargar el listado.</p>
          <button onClick={retry}>Reintentar</button>
        </div>
      )}
      {state.status === 'ready' && (
        <WorkoutCards items={state.items} category={category} onCategory={onCategory} search={search} />
      )}
    </>
  );
}

function WorkoutCards({ items, category, onCategory, search }) {
  if (!items.length) return <p role="status">Por ahora no hay {catalog.itemPlural} disponibles.</p>;

  const categories = ['Todas', ...new Set(items.map((item) => item.category))];
  const active = categories.includes(category) ? category : 'Todas';
  const visible = active === 'Todas' ? items : items.filter((item) => item.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar por categoría">
        {categories.map((name) => (
          <button key={name} aria-pressed={active === name} onClick={() => onCategory(name)}>
            {name}
          </button>
        ))}
        <small aria-live="polite">{visible.length} {visible.length === 1 ? 'rutina' : 'rutinas'}</small>
      </div>
      <ul className="cards">
        {visible.map((item) => (
          <li key={item.id}>
            <Link className="panel card" to={`/detalle/${item.id}${search}`} aria-labelledby={`title-${item.id}`}>
              <WorkoutInfo item={item} />
              <h2 id={`title-${item.id}`}>{item.title}</h2>
              <p>{item.description}</p>
              <span className="open-routine" aria-hidden="true">Ver rutina →</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function ExerciseCheck({ name, checked, onChange }) {
  return (
    <label className="exercise-check">
      <input type="checkbox" checked={checked.includes(name)} onChange={() => onChange(name)} />
      <span>{name}</span>
    </label>
  );
}

function ExerciseSchedule({ schedule, checked, onChange }) {
  return (
    <>
      <div className="exercise-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Orden</th>
              <th scope="col">Ejercicio</th>
              <th scope="col">Series</th>
              <th scope="col">Reps. o tiempo</th>
              <th scope="col">Descanso entre series</th>
            </tr>
          </thead>
          <tbody>
            {schedule.exercises.map((exercise, index) => (
              <tr key={exercise.name}>
                <td>{index + 1}</td>
                <th scope="row"><ExerciseCheck name={exercise.name} checked={checked} onChange={onChange} /></th>
                <td data-label="Series">{exercise.sets}</td>
                <td data-label={exercise.reps.includes(' s') ? 'Tiempo' : 'Reps.'}>{exercise.reps}</td>
                <td data-label="Descanso">{exercise.rest}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <small>{schedule.calories} kcal de referencia</small>
    </>
  );
}

function ExerciseList({ item, entry, onSave }) {
  const checked = entry?.checked ?? [];
  const total = item.schedule.exercises.length;
  const percent = Math.round(checked.length / total * 100);

  function toggle(name) {
    const next = checked.includes(name)
      ? checked.filter((exercise) => exercise !== name)
      : [...checked, name];
    onSave(item, next);
  }

  return (
    <section className="panel exercise-schedule">
      <div className="exercise-heading">
        <h2>Ejercicios</h2>
        <strong aria-live="polite">{checked.length} de {total} · {percent} %</strong>
      </div>
      <progress aria-label="Avance de la rutina" value={checked.length} max={total} />
      <p className="exercise-hint">
        {!entry ? 'Al marcar el primer ejercicio, la rutina se agrega a Mi plan.'
          : checked.length === total ? '¡Rutina completada!' : 'Tu avance se guarda en Mi plan.'}
      </p>
      <ExerciseSchedule schedule={item.schedule} checked={checked} onChange={toggle} />
    </section>
  );
}

function Details({ plan, onSave, search }) {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(detailQuery, { variables: { id } });
  const item = data?.[catalog.field];
  const entry = plan.find((workout) => workout.id === id);

  return (
    <section>
      <Link className="back" to={'/' + search}>← Volver a {catalog.itemPlural}</Link>
      {loading && <p role="status">Cargando detalle…</p>}
      {!loading && error && (
        <div className="panel">
          <p role="alert">No se pudo cargar el detalle.</p>
          <button onClick={() => { void refetch().catch(() => {}); }}>Reintentar</button>
        </div>
      )}
      {!loading && !error && !item && <h1>Detalle no encontrado</h1>}
      {!loading && !error && item && (
        <>
          <div className="intro detail">
            <WorkoutInfo item={item} />
            <h1>{item.title}</h1>
            <p>{item.description}</p>
          </div>
          <ExerciseList item={item} entry={entry} onSave={onSave} />
          <div className="detail-action">
            {entry
              ? <p role="status">Entrenamiento en tu plan.</p>
              : <button onClick={() => onSave(item, [])}>Agregar a mi plan</button>}
            <Link to={'/plan' + search}>Ver mi plan</Link>
          </div>
        </>
      )}
    </section>
  );
}

function isComplete(entry) {
  return entry.checked.length === entry.names.length;
}

function WeekSuggestions({ entries, onAdd }) {
  const plans = Object.entries(splits);
  const scheduled = plans.find(([, routines]) => routines.every(({ id }) =>
    entries.some((entry) => entry.id === id && entry.day)
  ));
  if (scheduled) return <p className="week-added">Ya tienes los tres días de {scheduled[0].toLowerCase()} en tu plan.</p>;

  return (
    <section className="suggestions" aria-label="Planes sugeridos">
      <h2>Elige un plan de tres días</h2>
      <p>Puedes cambiar los días después de agregar las rutinas.</p>
      <div className="week-options">
        {plans.map(([name, routines]) => (
          <article className="week-idea" data-plan={name} key={name}>
            <h3>{name}</h3>
            <p>{name === 'Fuerza' ? 'Series de 8 a 15 repeticiones y pausas de 1 a 2 minutos.' : 'Series más largas y descansos de 30 a 45 segundos.'}</p>
            <dl>
              {routines.map(({ id, day, focus }) => (
                <div key={id}>
                  <dt>{entries.find((entry) => entry.id === id)?.day || day}</dt>
                  <dd>{focus}</dd>
                </div>
              ))}
            </dl>
            <button onClick={() => onAdd(routines)}>Agregar plan de {name.toLowerCase()}</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Plan({ entries, onToggle, onRemove, onDay, week, changeWeek, addSplit, search }) {
  const completed = entries.filter(isComplete);
  const calories = completed.reduce((total, entry) => total + entry.calories, 0);
  const ordered = [...entries].sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day));

  return (
    <>
      <section className="intro">
        <h1>Mi plan</h1>
        <p>Organiza tus entrenamientos de lunes a domingo. Cada semana guarda su propio avance.</p>
      </section>
      <section className="panel plan" aria-labelledby="plan-title">
        <div className="week-nav">
          <button className="secondary" aria-label="Semana anterior" onClick={() => changeWeek(shiftWeek(week, -1))}>←</button>
          <h2 id="plan-title" aria-live="polite">
            <span className="week-number">Semana {weekNumber(week)}</span>
            {weekLabel(week)}
          </h2>
          <button className="secondary" aria-label="Semana siguiente" onClick={() => changeWeek(shiftWeek(week, 1))}>→</button>
        </div>
        {week !== weekStart() && <button className="secondary today" onClick={() => changeWeek(weekStart())}>Volver a esta semana</button>}
        <div className="week-summary" role="status">
          <div>
            <span>Entrenamientos</span>
            <strong>{completed.length} de {entries.length} completados</strong>
          </div>
          <div>
            <span>Calorías de referencia</span>
            <strong>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 2c1 6-5 7-3 12-2-1-3-3-3-5a8 8 0 1 0 10-1c0 2-1 3-2 4 2-4 0-8-2-10Z" />
              </svg>
              {calories} kcal
            </strong>
          </div>
        </div>
        {entries.length === 0 ? <p>Todavía no tienes entrenamientos en tu plan.</p> : (
          <>
            <progress aria-label="Avance del plan" value={completed.length} max={entries.length} />
            <ul className="entries plan-entries">
              {ordered.map((entry) => (
                <li key={entry.id}>
                  <div className="plan-summary">
                    <Link to={`/detalle/${entry.id}${search}`}>{entry.title}</Link>
                    <div className="plan-count">
                      <span className={isComplete(entry) ? 'plan-status done' : 'plan-status'}>
                        {isComplete(entry) ? 'Completado' : entry.checked.length ? 'En curso' : 'Pendiente'}
                      </span>
                      <small>{entry.checked.length} de {entry.names.length} ejercicios</small>
                    </div>
                    <progress aria-label={entry.title} value={entry.checked.length} max={entry.names.length} />
                  </div>
                  <div className="plan-actions">
                    <select aria-label={`Día de ${entry.title}`} value={entry.day} onChange={(event) => onDay(entry.id, event.target.value)}>
                      <option value="">Sin día</option>
                      {days.map((day) => <option key={day}>{day}</option>)}
                    </select>
                    <button
                      aria-label={`${isComplete(entry) ? 'Volver a pendiente' : 'Completar'} ${entry.title}`}
                      onClick={() => onToggle(entry.id)}
                    >
                      {isComplete(entry) ? 'Volver a pendiente' : 'Completar'}
                    </button>
                    <button className="secondary" aria-label={`Quitar ${entry.title}`} onClick={() => onRemove(entry.id)}>Quitar</button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        <Link to={'/' + search}>Explorar entrenamientos</Link>
        <WeekSuggestions entries={entries} onAdd={addSplit} />
      </section>
    </>
  );
}

export default function App({ client }) {
  const [plan, setPlan] = useState(readPlan);
  const [params, setParams] = useSearchParams();
  const inPlan = useMatch('/plan');
  const current = weekStart();
  const selected = params.get('semana');
  const week = selected && weekStart(new Date(selected + 'T12:00:00')) === selected ? selected : current;
  const search = params.size ? '?' + params.toString() : '';
  const entries = plan.filter((entry) => entry.week === week);

  function changeParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  useEffect(() => {
    try {
      // Los ejercicios y las calorías se recuperan del catálogo.
      const saved = plan.map(({ id, checked, week, day }) => ({ id, checked, week, day }));
      window.localStorage.setItem(planKey, JSON.stringify(saved));
    } catch {
      // Si falla el guardado, el plan queda en memoria.
    }
  }, [plan]);

  function updateWorkout(id, change) {
    setPlan((saved) => saved.map((entry) =>
      entry.week === week && entry.id === id ? change(entry) : entry
    ));
  }

  function saveWorkout(item, checked) {
    if (entries.some((entry) => entry.id === item.id)) {
      updateWorkout(item.id, (entry) => ({ ...entry, checked }));
    } else {
      setPlan((saved) => [...saved, planEntry(item, week, checked)]);
    }
  }

  function addSplit(routines) {
    setPlan((saved) => {
      const next = [...saved];
      for (const routine of restorePlan(routines, week)) {
        const index = next.findIndex((entry) => entry.week === week && entry.id === routine.id);
        if (index === -1) next.push(routine);
        else if (!next[index].day) next[index] = { ...next[index], day: routine.day };
      }
      return next;
    });
  }

  function toggleCompleted(id) {
    updateWorkout(id, (entry) => ({ ...entry, checked: isComplete(entry) ? [] : entry.names }));
  }

  function remove(id) {
    setPlan((saved) => saved.filter((entry) => entry.id !== id || entry.week !== week));
  }

  return (
    <ApolloProvider client={client}>
      <header className="header">
        <div className="wrap nav">
          <Link className="brand" to={'/' + search}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M5 21l4-10m3 15 8-20m3 15 4-10" />
            </svg>
            {catalog.name}
          </Link>
          <nav aria-label="Navegación principal">
            <NavLink to={'/' + search} end>{catalog.section}</NavLink>
            <NavLink to={'/plan' + search}>Mi plan</NavLink>
          </nav>
        </div>
      </header>
      <main className="wrap">
        {!inPlan && week !== current && <Link className="week-note" to={'/plan' + search}>Mi plan · {weekLabel(week)}</Link>}
        <Routes>
          <Route index element={<Catalog search={search} category={params.get('categoria')}
            onCategory={(name) => changeParam('categoria', name === 'Todas' ? '' : name)} />} />
          <Route path="detalle/:id" element={<Details plan={entries} onSave={saveWorkout} search={search} />} />
          <Route path="plan" element={<Plan entries={entries} onToggle={toggleCompleted} onRemove={remove}
            week={week} search={search} addSplit={addSplit}
            changeWeek={(value) => changeParam('semana', value === current ? '' : value)}
            onDay={(id, day) => updateWorkout(id, (entry) => ({ ...entry, day }))} />} />
          <Route path="*" element={<div className="panel"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></div>} />
        </Routes>
      </main>
    </ApolloProvider>
  );
}
