// Pantallas de Marea. Cada pantalla es una función que pinta dentro de <main>.
import { iso, toDate, addDays, isMonday, monday, stepGoal, routinePlan } from './logic.js';
import * as store from './store.js';

const main = document.querySelector('main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (s, opts = { day: 'numeric', month: 'short' }) => toDate(s).toLocaleDateString('es-ES', opts);
const num = (n) => Math.round(n).toLocaleString('es-ES', { useGrouping: 'always' });
const dec = (n) => (Math.round(n * 10) / 10).toLocaleString('es-ES');
const isActive = (d) => ['casa', 'piscina', 'ruta'].includes(d.training);

let view = 'hoy';
let day = iso(); // día que se está viendo en "Hoy"
let session = null; // rutina en marcha
let syncText = '';

function show(name) {
  view = name;
  document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.view === name));
  render();
  window.scrollTo(0, 0);
}

function render() {
  ({ hoy: renderToday, rutina: renderRoutine, progreso: renderProgress, planes: renderPlans, ajustes: renderSettings })[view]();
}

// ---------------- HOY ----------------
const choice = (field, options, value) =>
  `<div class="choices n${options.length}">${options
    .map(([v, label]) => `<button data-set="${field}" data-value='${JSON.stringify(v)}' class="${value === v ? 'on' : ''}" aria-pressed="${value === v}">${label}</button>`)
    .join('')}</div>`;

function renderToday() {
  const today = iso();
  const d = store.get('day:' + day) || {};
  const goal = stepGoal(day);
  const pct = Math.min(100, ((d.steps || 0) / goal) * 100);
  const showWeight = isMonday(day) || day !== today || d.weight;
  const week = monday(day);
  const active = store.list('day').filter((x) => x.date >= week && x.date <= addDays(week, 6) && isActive(x)).length;

  main.innerHTML = `
    <header class="date">
      <button data-day="-1" aria-label="Día anterior">‹</button>
      <div><h1>${day === today ? 'Hoy' : fmt(day, { weekday: 'long' })}</h1>
        <p>${fmt(day, { weekday: day === today ? 'long' : undefined, day: 'numeric', month: 'long' })}</p></div>
      <button data-day="1" aria-label="Día siguiente" ${day >= today ? 'disabled' : ''}>›</button>
    </header>
    <p class="week">${active} de 7 días activos ${week === monday(today) ? 'esta semana' : 'esa semana'}</p>

    <section>
      <h2>Entreno</h2>
      ${choice('training', [['casa', '🏠 Casa'], ['piscina', '🏊 Piscina'], ['ruta', '🥾 Ruta'], ['descanso', '😌 Descanso']], d.training)}
      ${day === today ? '<button class="link" data-view="rutina">Empezar la rutina de casa →</button>' : ''}
    </section>

    <section>
      <h2><label for="steps">Pasos</label> <small>objetivo ${num(goal)}</small></h2>
      <input id="steps" data-field="steps" type="number" inputmode="numeric" min="0" placeholder="Mira el reloj" value="${esc(d.steps)}">
      <div class="bar"><i style="width:${pct}%"></i></div>
    </section>

    <section>
      <h2>Desayuno de casa <small>bocadillo o batido</small></h2>
      ${choice('breakfast', [[true, 'Sí'], [false, 'No']], d.breakfast)}
      <h2>Dulces</h2>
      ${choice('sweets', [[0, '0'], [1, '1'], [2, '2+']], d.sweets)}
    </section>

    ${showWeight ? `<section>
      <h2><label for="weight">Peso</label> <small>kg</small></h2>
      <input id="weight" data-field="weight" type="number" inputmode="decimal" step="0.1" min="0" value="${esc(d.weight)}">
    </section>` : ''}

    <section>
      <h2><label for="note">Nota</label> <small>opcional</small></h2>
      <input id="note" data-field="note" type="text" maxlength="200" value="${esc(d.note)}">
    </section>
    <p class="hint">Se guarda solo.</p>`;
}

const saveDay = (changes) => store.put('day:' + day, { date: day, ...changes });

// ---------------- RUTINA ----------------
const exercises = (p) => [
  ['Sentadilla a la silla', `${p.reps} reps`],
  ['Flexiones con las manos en la mesa', `${p.reps} reps`],
  ['Puente de glúteo', `${p.reps} reps`],
  ['Remo con la mochila', `${p.reps} reps`],
  ['Plancha', `${p.plank} s`],
  ['Zancadas estáticas', `${p.reps} por pierna`],
];

let timer = null; // { end, label }
let audio = null;

function startTimer(seconds, label) {
  audio ||= new AudioContext();
  audio.resume();
  timer = { end: Date.now() + seconds * 1000, label };
  render();
}

function beep() {
  navigator.vibrate?.([200, 100, 200]);
  if (!audio) return;
  const o = audio.createOscillator();
  o.frequency.value = 880;
  o.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.4);
}

const secondsLeft = () => Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));

setInterval(() => {
  if (!timer) return;
  const el = document.getElementById('clock');
  if (el) el.textContent = secondsLeft();
  if (secondsLeft() === 0) {
    beep();
    timer = null;
    if (view === 'rutina') render();
  }
}, 250);

function renderRoutine() {
  const plan = session?.plan || routinePlan(store.list('workout'));
  const head = `<h1>Rutina de casa</h1><p class="week">${plan.rounds} vueltas · ${plan.reps} reps · plancha ${plan.plank} s</p>`;
  const warning = '<p class="notice">Calienta 5–10 min y ten el inhalador a mano.</p>';

  if (!session) {
    main.innerHTML = `${head}${warning}
      <section><ul class="ex">${exercises(plan).map(([n, r]) => `<li><span>${n}</span><b>${r}</b></li>`).join('')}</ul></section>
      <button class="primary" data-act="start">Empezar</button>
      <p class="hint">Material: silla, mesa, mochila y esterilla. 60 s de descanso entre vueltas.</p>`;
  } else if (session.round > plan.rounds) {
    main.innerHTML = `${head}
      <section><h2>¡Hecho! ¿Completaste todas las repeticiones?</h2>
        <button class="primary" data-act="finish" data-complete="1">Sí, todas</button>
        <button class="secondary" data-act="finish" data-complete="">No todas</button>
        <p class="hint">Las dos cuentan como entreno. Tras 2 sesiones completas seguidas, sube un poco.</p></section>`;
  } else if (timer?.label === 'Descanso') {
    main.innerHTML = `${head}
      <section class="center"><h2>Descanso</h2><div id="clock">${secondsLeft()}</div>
        <button class="secondary" data-act="skip">Saltar</button></section>`;
  } else {
    main.innerHTML = `${head}
      <section><h2>Vuelta ${session.round} de ${plan.rounds}</h2>
        <ul class="ex">${exercises(plan).map(([n, r], i) => `<li><label><input type="checkbox" data-check="${i}" ${session.checked[i] ? 'checked' : ''}><span>${n}</span><b>${r}</b></label></li>`).join('')}</ul>
        ${timer ? `<div class="center"><div id="clock">${secondsLeft()}</div><button class="secondary" data-act="skip">Parar</button></div>`
          : `<button class="secondary" data-act="plank">⏱ Cronometrar plancha (${plan.plank} s)</button>`}
      </section>
      <button class="primary" data-act="round">${session.round === plan.rounds ? 'Terminar' : 'Vuelta hecha'}</button>
      <button class="link" data-act="cancel">Cancelar rutina</button>`;
  }
}

const routineActions = {
  start() { session = { plan: routinePlan(store.list('workout')), round: 1, checked: [] }; },
  plank() { startTimer(session.plan.plank, 'Plancha'); },
  skip() { timer = null; },
  round() {
    timer = null;
    session.round++;
    session.checked = [];
    if (session.round <= session.plan.rounds) startTimer(60, 'Descanso');
  },
  cancel() { session = null; timer = null; },
  finish(el) {
    const now = new Date();
    const date = iso(now);
    store.put('workout:' + now.toISOString(), { at: now.toISOString(), date, complete: !!el.dataset.complete, ...session.plan });
    store.put('day:' + date, { date, training: 'casa' });
    session = null;
    day = date;
    show('hoy');
  },
};

// ---------------- PROGRESO ----------------
// Gráfica de líneas sencilla en SVG. points: [{label, value}]
function chart(points, format) {
  if (!points.length) return '<p class="hint">Aún no hay datos. Aparecerán según vayas apuntando.</p>';
  const values = points.map((p) => p.value);
  let min = Math.min(...values), max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const W = 320, H = 130, pad = 14;
  const x = (i) => (points.length === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (points.length - 1));
  const y = (v) => H - pad - ((v - min) / (max - min)) * (H - 2 * pad);
  const last = points.at(-1);
  return `
    <p class="big">${format(last.value)}</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="De ${format(points[0].value)} a ${format(last.value)}">
      <polyline points="${points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ')}"/>
      ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="4"><title>${p.label}: ${format(p.value)}</title></circle>`).join('')}
    </svg>
    <p class="axis"><span>${points[0].label}</span><span>${points.length > 1 ? last.label : ''}</span></p>`;
}

function renderProgress() {
  const days = store.list('day').sort((a, b) => a.date.localeCompare(b.date));
  const weeks = {};
  for (const d of days) (weeks[monday(d.date)] ||= []).push(d);
  const weekly = (fn) =>
    Object.entries(weeks).map(([w, ds]) => ({ label: fmt(w), value: fn(ds) })).filter((p) => p.value != null).slice(-26);
  const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

  const weight = weekly((ds) => avg(ds.map((d) => d.weight).filter(Boolean)));
  const steps = weekly((ds) => avg(ds.map((d) => d.steps).filter((s) => s != null)));
  const workouts = store.list('workout').sort((a, b) => a.at.localeCompare(b.at)).slice(-30);
  const totalReps = workouts.map((w) => ({ label: fmt(w.date), value: w.rounds * w.reps }));

  const thisWeek = monday(iso());
  const first = days.length ? monday(days[0].date) : thisWeek; // sin semanas vacías de antes de empezar
  const lastWeeks = Array.from({ length: 8 }, (_, i) => addDays(thisWeek, -7 * i)).filter((w) => w >= first);
  const activeRows = lastWeeks.map((w) => {
    const n = (weeks[w] || []).filter(isActive).length;
    return `<li><span>${w === thisWeek ? 'Esta semana' : 'Semana del ' + fmt(w)}</span><div class="bar"><i style="width:${(n / 7) * 100}%"></i></div><b>${n}/7</b></li>`;
  });

  main.innerHTML = `
    <h1>Progreso</h1>
    <section><h2>Días activos</h2><ul class="weeks">${activeRows.join('')}</ul></section>
    <section><h2>Peso <small>media semanal, kg</small></h2>${chart(weight, (v) => dec(v) + ' kg')}</section>
    <section><h2>Pasos <small>media semanal</small></h2>${chart(steps, num)}</section>
    <section><h2>Rutina <small>reps por ejercicio y sesión (vueltas × reps)</small></h2>${chart(totalReps, (v) => v + ' reps')}</section>
    <section><h2>Historial <small>toca un día para cambiarlo o añadir peso</small></h2>
      <input type="date" id="pick" aria-label="Elegir un día" max="${iso()}">
      <ul class="history">${days.slice(-30).reverse().map((d) => `<li><button data-open="${esc(d.date)}">
        <span>${fmt(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
        <span>${[esc(d.training), d.steps != null ? num(d.steps) + ' pasos' : '', d.weight ? dec(d.weight) + ' kg' : ''].filter(Boolean).join(' · ')}</span>
      </button></li>`).join('')}</ul>
    </section>`;
}

// ---------------- PLANES ----------------
function renderPlans() {
  const routes = store.list('route').sort((a, b) => (a.date || '9').localeCompare(b.date || '9') || a.name.localeCompare(b.name));
  const item = (r) => `<li class="route">
    <input type="checkbox" data-done="${esc(r.id)}" ${r.done ? 'checked' : ''} aria-label="Hecha">
    <button data-edit="${esc(r.id)}"><b>${esc(r.name)}</b><small>${[r.date ? fmt(r.date, { day: 'numeric', month: 'short', year: 'numeric' }) : '', esc(r.note)].filter(Boolean).join(' · ')}</small></button>
  </li>`;
  const group = (title, items) => (items.length ? `<section><h2>${title}</h2><ul>${items.map(item).join('')}</ul></section>` : '');

  main.innerHTML = `
    <h1>Planes</h1>
    ${group('Pendientes', routes.filter((r) => !r.done))}
    ${group('Hechas', routes.filter((r) => r.done))}
    <details id="routebox"><summary>➕ Nueva ruta</summary>
      <form id="routeform">
        <input type="hidden" name="id">
        <label>Nombre<input name="name" required maxlength="80"></label>
        <label>Nota<input name="note" maxlength="200"></label>
        <label>Fecha<input name="date" type="date"></label>
        <button class="primary">Guardar</button>
        <button type="button" class="link" data-delete hidden>Borrar ruta</button>
      </form>
    </details>`;
}

function editRoute(id) {
  const r = store.get(id);
  const form = document.getElementById('routeform');
  for (const f of ['name', 'note', 'date']) form.elements[f].value = r[f] || '';
  form.elements.id.value = id;
  form.querySelector('[data-delete]').hidden = false;
  const box = document.getElementById('routebox');
  box.querySelector('summary').textContent = '✏️ Editar ruta';
  box.open = true;
  box.scrollIntoView({ behavior: 'smooth' });
}

// ---------------- AJUSTES ----------------
function renderSettings() {
  const has = !!store.getToken();
  main.innerHTML = `
    <h1>Ajustes</h1>
    <section><h2>Sincronización</h2>
      <p>${has ? 'Activada en este dispositivo.' : 'Sin token, los datos se quedan solo en este dispositivo.'}</p>
      ${has ? `<button class="primary" data-act="sync">Sincronizar</button>
        <p class="hint" id="syncstate" role="status">${esc(syncText)}</p>
        <button class="link" data-act="forget">Quitar el token de este dispositivo</button>`
        : `<form id="tokenform">
          <label>Token de GitHub<input name="token" type="password" autocomplete="off" required placeholder="Pégalo aquí"></label>
          <button class="primary">Guardar y sincronizar</button>
        </form>
        <p class="hint">Cómo crearlo: mira el README. Solo se guarda en este dispositivo.</p>`}
    </section>
    <section><h2>Copia de seguridad</h2>
      <button class="secondary" data-act="export">Exportar datos</button>
      <label class="secondary file">Importar datos<input type="file" id="import" accept=".json,application/json"></label>
    </section>`;
}

const settingsActions = {
  sync() { store.sync(); },
  forget() { store.setToken(''); syncText = ''; },
  export() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([store.exportJSON()], { type: 'application/json' }));
    a.download = `marea-${iso()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
};

// ---------------- EVENTOS ----------------
document.addEventListener('click', (e) => {
  const el = e.target.closest('button');
  if (!el) return;
  const data = el.dataset;
  if (data.view) show(data.view);
  else if (data.day) { day = addDays(day, Number(data.day)); render(); }
  else if (data.set) {
    const value = JSON.parse(data.value);
    const current = (store.get('day:' + day) || {})[data.set];
    saveDay({ [data.set]: current === value ? null : value }); // tocar otra vez lo desmarca
    render();
  } else if (data.act in routineActions) {
    routineActions[data.act](el);
    if (view === 'rutina') render();
  } else if (data.act in settingsActions) {
    settingsActions[data.act]();
    if (data.act === 'forget') render();
  } else if (data.open) { day = data.open; show('hoy'); }
  else if (data.edit) editRoute(data.edit);
  else if ('delete' in data && confirm('¿Borrar esta ruta?')) {
    store.put(el.form.elements.id.value, { deleted: true });
    render();
  }
});

document.addEventListener('change', async (e) => {
  const el = e.target;
  if (el.dataset.field) {
    const f = el.dataset.field;
    let value = el.value.trim();
    if (f !== 'note') value = value === '' || !(Number(value) >= 0) ? null : Number(value);
    saveDay({ [f]: value });
    // sin repintar todo, para no cerrar el teclado al pasar al siguiente campo
    if (f === 'steps') document.querySelector('.bar i').style.width = Math.min(100, ((value || 0) / stepGoal(day)) * 100) + '%';
  } else if (el.dataset.check) session.checked[el.dataset.check] = el.checked;
  else if (el.dataset.done) {
    const r = store.get(el.dataset.done);
    store.put(el.dataset.done, { done: el.checked, date: el.checked && !r.date ? iso() : r.date });
    render();
  } else if (el.id === 'pick' && el.value && el.value <= iso()) { day = el.value; show('hoy'); }
  else if (el.id === 'import' && el.files[0]) {
    try {
      store.importJSON(await el.files[0].text());
      alert('Datos importados.');
    } catch (err) {
      alert('No se pudo importar: ' + err.message);
    }
    el.value = '';
  }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  if (e.target.id === 'tokenform') {
    store.setToken(values.token.trim());
    render();
    store.sync();
  } else {
    const { id, ...route } = values;
    store.put(id || 'route:' + Date.now().toString(36), id ? route : { ...route, done: false });
    render();
  }
});

// Repinta cuando llegan datos nuevos, pero nunca mientras estás escribiendo.
function refresh() {
  const el = document.activeElement;
  const typing = el?.matches('input:not([type=checkbox]), textarea');
  if (!typing && !document.querySelector('details[open]')) render();
}

store.onSync((text, done) => {
  syncText = text;
  const el = document.getElementById('syncstate');
  if (el) el.textContent = text;
  if (done) refresh();
});
window.addEventListener('storage', refresh);

// Si la app se quedó abierta de un día para otro, salta al día nuevo.
let lastToday = iso();
document.addEventListener('visibilitychange', () => {
  if (iso() === lastToday) return;
  if (day === lastToday) day = iso();
  lastToday = iso();
  render();
});

navigator.serviceWorker?.register('./sw.js');
navigator.storage?.persist?.();
show('hoy');
store.sync();
