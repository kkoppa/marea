// Pantallas de Marea. Cada pantalla es una función que pinta dentro de <main>.
import { iso, toDate, addDays, isMonday, monday, stepGoal, routinePlan, totalReps, swimPlan, waterGoal, WATER } from './logic.js';
import * as store from './store.js';
import { icon } from './ui-icons.js';
import { EXERCISES, WARMUP, STRETCHES, cardioSteps, TEST_FIELDS, TEST_EVERY_DAYS } from './exercises.js';
import { MEALS, PRODUCTS, BUTCHER, AT_HOME, SUPPLEMENTS, available, PRICES_DATE, amounts, PREP, WEEK, RULES, MEASURES } from './food.js';
import { POOL_SAFETY, POOL_BAG, POOL_TECHNIQUE, POOL_SESSIONS, SWIM_FIELDS, ROUTES, ROUTE_TIPS, TIPS, GOAL_FIELDS } from './plan.js';

const main = document.querySelector('main');
const sheet = document.getElementById('sheet');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (s, opts = { day: 'numeric', month: 'short' }) => toDate(s).toLocaleDateString('es-ES', opts);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const num = (n) => Math.round(n).toLocaleString('es-ES', { useGrouping: 'always' });
const dec = (n) => (Math.round(n * 10) / 10).toLocaleString('es-ES');
const liters = (ml) => (ml / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 });
const isActive = (d) => ['casa', 'piscina', 'ruta'].includes(d.training);
const dayData = (date) => store.get('day:' + date) || {};
const mealOption = (meal, id) => meal.options.find((o) => o[0] === id);

let view = 'hoy';
let day = iso(); // día que se ve en "Hoy"
let foodDay = iso(); // día que se ve en "Comida"
let foodTab = 'menu';
let session = null; // rutina en marcha
let routineTab = 'casa';
let poolDay = toDate(iso()).getDay() === 5 ? 'viernes' : 'lunes';
let poolChecked = {};
let syncText = '';

function show(name) {
  view = name;
  sheet.close();
  document.querySelectorAll('nav button').forEach((b) => {
    b.classList.toggle('on', b.dataset.view === name);
    b.setAttribute('aria-current', b.dataset.view === name ? 'page' : 'false');
  });
  render();
  main.classList.remove('enter');
  void main.offsetWidth; // reinicia la animación de entrada
  main.classList.add('enter');
  window.scrollTo(0, 0);
}

function render() {
  ({ hoy: renderToday, rutina: renderRoutine, comida: renderFood, progreso: renderProgress, planes: renderPlans, ajustes: renderSettings, consejos: renderTips })[view]();
}

// ---------------- Piezas comunes ----------------
const title = (text, sub, extra = '') =>
  `<header class="top"><div><p class="eyebrow">${sub}</p><h1>${text}</h1></div>${extra}</header>`;
const heading = (ic, text, aside = '') =>
  `<div class="head"><span class="badge">${icon(ic)}</span><h2>${text}</h2>${aside ? `<small>${aside}</small>` : ''}</div>`;
const empty = (ic, text) => `<div class="empty">${icon(ic)}<p>${text}</p></div>`;
const dateNav = (kind, date, max) => `
  <div class="datenav">
    <button class="iconbtn" data-nav="${kind}" data-step="-1" aria-label="Día anterior">${icon('left')}</button>
    <span>${cap(fmt(date, { weekday: 'long', day: 'numeric', month: 'long' }))}</span>
    <button class="iconbtn" data-nav="${kind}" data-step="1" aria-label="Día siguiente" ${date >= max ? 'disabled' : ''}>${icon('right')}</button>
  </div>`;
const ring = (pct, inner, id = '') =>
  `<div class="ring" ${id ? `id="${id}"` : ''}><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9"/><circle class="value" cx="18" cy="18" r="15.9" stroke-dasharray="${Math.max(0, Math.min(100, pct))} 100"/></svg><div>${inner}</div></div>`;

function openSheet(heading, body) {
  sheet.innerHTML = `<div class="sheethead"><h2>${heading}</h2><button class="iconbtn" data-close aria-label="Cerrar">${icon('x')}</button></div>${body}`;
  sheet.showModal();
  sheet.scrollTop = 0;
}

// ---------------- HOY ----------------
const TRAININGS = [['casa', 'home', 'Casa'], ['piscina', 'waves', 'Piscina'], ['ruta', 'map', 'Ruta'], ['descanso', 'moon', 'Descanso']];

const segmented = (field, options, value) =>
  `<div class="segmented">${options
    .map(([v, label]) => `<button data-set="${field}" data-value='${JSON.stringify(v)}' class="${value === v ? 'on' : ''}" aria-pressed="${value === v}">${label}</button>`)
    .join('')}</div>`;

const stepsRing = (steps) => {
  const pct = ((steps || 0) / stepGoal(day)) * 100;
  return ring(pct, pct >= 100 ? icon('check') : `<b>${Math.round(pct)}%</b>`, 'stepsring');
};

function weekStrip(week) {
  const today = iso();
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(week, i);
    const done = isActive(dayData(date));
    return `<button data-open="${date}" class="${done ? 'done' : ''} ${date === day ? 'on' : ''}" ${date > today ? 'disabled' : ''}
      aria-label="${fmt(date, { weekday: 'long', day: 'numeric' })}${done ? ', activo' : ''}">
      <small>${'LMXJVSD'[i]}</small><span>${done ? icon('check') : toDate(date).getDate()}</span></button>`;
  }).join('');
}

function waterCard(d) {
  const ml = d.water || 0;
  const goal = waterGoal(d.training);
  const glasses = ml / WATER.glass;
  return `<section>
    ${heading('droplet', 'Agua', 'Objetivo ' + dec(goal / 1000) + ' L')}
    <p class="big">${liters(ml)} L <small>${glasses} de ${goal / WATER.glass} vasos${ml >= goal ? ' · objetivo cumplido' : ''}</small></p>
    ${progressBar(Math.min(100, (ml / goal) * 100))}
    <div class="water">
      <button class="secondary" data-water="-1" aria-label="Quitar un vaso" ${ml ? '' : 'disabled'}>${icon('minus')}</button>
      <button class="primary" data-water="1">${icon('plus')} Vaso de 250 ml</button>
    </div>
    ${d.training === 'ruta' ? '<p class="hint">En rutas largas, suma 0,5 L por cada hora.</p>' : ''}
  </section>`;
}

function renderToday() {
  const today = iso();
  const d = dayData(day);
  const week = monday(day);
  const active = store.list('day').filter((x) => x.date >= week && x.date <= addDays(week, 6) && isActive(x)).length;
  const showWeight = isMonday(day) || day !== today || d.weight;

  main.innerHTML = `
    ${title(day === today ? 'Hoy' : cap(fmt(day, { weekday: 'long' })), cap(fmt(day, { weekday: 'long', day: 'numeric', month: 'long' })),
      `<div class="topbtns">
        <button class="iconbtn" data-view="consejos" aria-label="Consejos">${icon('book')}</button>
        <button class="iconbtn" data-view="ajustes" aria-label="Ajustes">${icon('settings')}</button></div>`)}

    <section class="hero">
      <div class="herotop">
        <button class="iconbtn" data-nav="hoy" data-step="-7" aria-label="Semana anterior">${icon('left')}</button>
        <p><b>${active} de 7</b> días activos ${week === monday(today) ? 'esta semana' : 'la semana del ' + fmt(week)}</p>
        <button class="iconbtn" data-nav="hoy" data-step="7" aria-label="Semana siguiente" ${week >= monday(today) ? 'disabled' : ''}>${icon('right')}</button>
      </div>
      <div class="strip">${weekStrip(week)}</div>
    </section>

    <div class="grid">
      <section>
        ${heading('dumbbell', 'Entreno')}
        <div class="tiles">${TRAININGS.map(([v, ic, label]) =>
          `<button data-set="training" data-value='"${v}"' class="${d.training === v ? 'on' : ''}" aria-pressed="${d.training === v}">${icon(ic)}<span>${label}</span></button>`).join('')}</div>
        ${day === today ? `<button class="link" data-go="${d.training === 'piscina' ? 'piscina' : 'casa'}">${d.training === 'piscina' ? 'Ver la sesión de piscina' : 'Ir a la rutina de casa'} ${icon('right')}</button>` : ''}
      </section>

      <section>
        ${heading('steps', '<label for="steps">Pasos</label>', 'Objetivo ' + num(stepGoal(day)))}
        <div class="stepsrow">${stepsRing(d.steps)}
          <input id="steps" data-field="steps" type="number" inputmode="numeric" min="0" placeholder="Mira el reloj" value="${esc(d.steps)}"></div>
      </section>

      ${waterCard(d)}

      <section>
        ${heading('utensils', 'Comidas')}
        <ul class="rows">${MEALS.map((m) => {
          const o = mealOption(m, d[m.id]);
          return `<li><button class="row" data-meal="${m.id}" data-date="${day}">
            <span class="badge soft">${icon(m.icon)}</span>
            <span class="grow"><small>${m.name}</small><span class="${o ? '' : 'muted'}">${o ? o[1] : 'Elegir'}</span></span>
            ${icon('right')}</button></li>`;
        }).join('')}</ul>
      </section>

      <section>
        ${heading('check', 'Hábitos')}
        <h3>Desayuno de casa <small>en lugar de bollería</small></h3>
        ${segmented('breakfast', [[true, 'Sí'], [false, 'No']], d.breakfast)}
        <h3>Dulces</h3>
        ${segmented('sweets', [[0, '0'], [1, '1'], [2, '2 o más']], d.sweets)}
        ${SUPPLEMENTS.creatina ? `<h3>Creatina <small>temporal, hasta que se acabe</small></h3>
        <label class="check"><input type="checkbox" id="creatine" ${d.creatine ? 'checked' : ''}><span>${day === today ? 'Tomada hoy' : 'Tomada ese día'}<small>3–5 g al día, a cualquier hora. 5 g solo si tu cacito marca esa medida.</small></span></label>` : ''}
      </section>

      ${showWeight ? `<section>
        ${heading('weight', '<label for="weight">Peso</label>', 'kg')}
        <input id="weight" data-field="weight" type="number" inputmode="decimal" step="0.1" min="0" placeholder="Sin apuntar" value="${esc(d.weight)}">
      </section>` : ''}

      <section>
        ${heading('info', '<label for="note">Nota</label>', 'Opcional')}
        <input id="note" data-field="note" type="text" maxlength="200" placeholder="Cómo ha ido" value="${esc(d.note)}">
      </section>
    </div>
    <p class="hint">Todo se guarda solo.</p>`;
}

// ---------------- RUTINA ----------------
let timer = null; // { end, total, onEnd }
let audio = null;
let wakeLock = null;

function startTimer(seconds, onEnd) {
  audio ||= new AudioContext();
  audio.resume();
  timer = { end: Date.now() + seconds * 1000, total: seconds, onEnd };
}
const secondsLeft = () => Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
const countdown = () => ring((secondsLeft() / timer.total) * 100, `<b>${secondsLeft()}</b><small>segundos</small>`, 'clock');

function beep() {
  navigator.vibrate?.([200, 100, 200]);
  if (!audio) return;
  const o = audio.createOscillator();
  o.frequency.value = 880;
  o.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.4);
}

setInterval(() => {
  if (!timer) return;
  const el = document.getElementById('clock');
  if (el) {
    el.querySelector('b').textContent = secondsLeft();
    el.querySelector('.value').setAttribute('stroke-dasharray', `${(secondsLeft() / timer.total) * 100} 100`);
  }
  if (secondsLeft() > 0) return;
  const { onEnd } = timer;
  timer = null;
  beep();
  onEnd?.();
  if (view === 'rutina') render();
}, 250);

// Mantiene la pantalla encendida mientras entrenas (si el dispositivo lo permite).
const keepAwake = async () => { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch { /* da igual */ } };
function endSession() {
  session = null;
  timer = null;
  wakeLock?.release();
  wakeLock = null;
}

// Bloques guiados con cronómetro: calentamiento, resistencia y estiramientos.
const BLOCKS = {
  warmup: { title: 'Calentamiento', skip: 'Ya he calentado', then: 'el circuito', steps: () => WARMUP, after: () => { session.phase = 'work'; } },
  cardio: { title: 'Resistencia', skip: 'Saltar resistencia', then: 'los estiramientos', steps: () => cardioSteps(session.plan.cardio), after: () => startBlock('stretch') },
  stretch: { title: 'Estiramientos', skip: 'Saltar estiramientos', then: 'terminar', steps: () => STRETCHES, after: () => { session.phase = 'done'; } },
};

function startBlock(name, i = 0) {
  const block = BLOCKS[name];
  const steps = block.steps();
  timer = null;
  if (i >= steps.length) return block.after();
  session.phase = 'guided';
  session.block = name;
  session.step = i;
  startTimer(steps[i].seconds, () => startBlock(name, i + 1));
}

function nextExercise() {
  timer = null;
  session.plankDone = false;
  if (++session.ex < EXERCISES.length) return;
  session.ex = 0;
  if (++session.round > session.plan.rounds) { startBlock('cardio'); return; }
  session.phase = 'rest';
  startTimer(60, () => { session.phase = 'work'; });
}

const progressBar = (pct) => `<div class="bar"><i style="width:${pct}%"></i></div>`;
const cancelButton = '<button class="link muted" data-act="cancel">Salir de la rutina</button>';
const breathingAlert = `<div class="alert">${icon('alert')}<p>Para si notas pitos, opresión en el pecho, tos que no cede o falta de aire. Usa tu inhalador como te haya indicado tu médico. Si no mejora, llama al <b>112</b>.</p></div>`;

const routineTabs = () => `<div class="segmented tabs">${[['casa', 'En casa'], ['piscina', 'Piscina']]
  .map(([v, label]) => `<button data-rtab="${v}" class="${routineTab === v ? 'on' : ''}" aria-pressed="${routineTab === v}">${label}</button>`).join('')}</div>`;

function renderRoutine() {
  const plan = session?.plan || routinePlan(store.list('workout'));
  const phase = { check: routineCheck, guided: routineGuided, work: routineWork, rest: routineRest, done: routineDone }[session?.phase];
  main.innerHTML = phase ? phase(plan) : routineTab === 'piscina' ? poolOverview() : routineOverview(plan);
}

function poolOverview() {
  const plan = swimPlan(store.list('swim'), poolDay);
  const info = POOL_SESSIONS[poolDay];
  return `
    ${title('Piscina', 'Lunes y viernes')}
    ${routineTabs()}
    <div class="alert">${icon('alert')}<p>${POOL_SAFETY}</p></div>
    <div class="grid">
      <section>
        ${heading('waves', info.name, plan.rest + ' s de descanso')}
        <div class="segmented">${Object.keys(POOL_SESSIONS).map((d) => `<button data-pool="${d}" class="${poolDay === d ? 'on' : ''}" aria-pressed="${poolDay === d}">${cap(d)}</button>`).join('')}</div>
        <div class="blocks">${info.blocks(plan).map((text, i) =>
          `<label class="check"><input type="checkbox" data-block="${i}" ${poolChecked[i] ? 'checked' : ''}><span>${text}</span></label>`).join('')}</div>
        ${timer ? `<div class="center">${countdown()}<button class="link" data-act="stoppool">Parar</button></div>`
          : `<button class="secondary" data-act="poolrest">${icon('timer')} Cronometrar ${plan.rest} s de descanso</button>`}
        <p class="hint">${POOL_TECHNIQUE}</p>
        <button class="primary" data-act="swimdone" data-complete="1">${icon('check')} Terminada sin ahogo</button>
        <button class="secondary" data-act="swimdone" data-complete="">Con ahogo o incompleta</button>
        <p class="hint">Tras 2 veces seguidas sin ahogo, el descanso baja 5 s. Al llegar a 15 s, las series de crol son de 2 largos.</p>
      </section>
      <div>
        ${testsCard('swimtest')}
        <section>${heading('check', 'Qué llevar')}<ul class="bullets">${POOL_BAG.map((x) => `<li>${x}</li>`).join('')}</ul></section>
      </div>
    </div>`;
}

function routineOverview(plan) {
  const done = store.list('workout');
  const thisWeek = done.filter((w) => w.date >= monday(iso())).length;
  return `
    ${title('Rutina de casa', `Nivel ${plan.level} de 8`)}
    ${routineTabs()}
    <section class="hero">
      <div class="stats">
        <div><b>${plan.rounds}</b><small>vueltas</small></div>
        <div><b>${EXERCISES.length}</b><small>ejercicios</small></div>
        <div><b>${plan.plank} s</b><small>plancha</small></div>
        <div><b>${plan.kg} kg</b><small>mochila</small></div>
      </div>
      <button class="primary onhero" data-act="start">${icon('play')} Empezar</button>
      <p>${thisWeek} de 3 sesiones esta semana · unos 30 min en total</p>
    </section>

    <div class="alert">${icon('wind')}<p><b>Ten el inhalador a mano.</b> Antes del circuito hay un calentamiento guiado de unos 6 minutos.</p></div>

    <h2 class="section-title">Circuito</h2>
    <p class="muted">Al terminar: resistencia (${plan.cardio} tandas de 30 s rápidos y 30 s suaves) y estiramientos guiados.</p>
    <ul class="grid cards">${EXERCISES.map((e) => `<li><button class="exercise" data-ex="${e.id}">
      ${e.art}
      <span><b>${e.name}</b><small>${e.muscles}</small>
      <span class="chips"><i>${plan.rounds} × ${e.target(plan)}</i><i>${e.load(plan)}</i></span></span>
    </button></li>`).join('')}</ul>
    ${done.length ? '' : '<p class="hint">Toca un ejercicio para ver cómo se hace antes de empezar.</p>'}
    <p class="hint">De 60 a 90 s de descanso entre vueltas. Tras 2 sesiones seguidas completando todo, sube de nivel solo. Los pesos son orientativos: si no puedes hacerlo bien, quita botellas.</p>`;
}

function showExercise(id) {
  const e = EXERCISES.find((x) => x.id === id);
  const plan = session?.plan || routinePlan(store.list('workout'));
  const list = (items) => items.map((x) => `<li>${x}</li>`).join('');
  openSheet(e.name, `
    ${e.art}
    <div class="chips"><i>${plan.rounds} series</i><i>${e.target(plan)}</i><i>${e.load(plan)}</i></div>
    <p class="muted">${e.muscles}</p>
    <h3>Paso a paso</h3><ol>${list(e.steps)}</ol>
    <h3>Errores comunes</h3><ul class="bullets">${list(e.mistakes)}</ul>
    <h3>Respiración</h3><p>${e.breath}</p>
    <h3>Más fácil</h3><p>${e.easier}</p>
    <h3>Más difícil</h3><p>${e.harder}</p>`);
}

function routineCheck() {
  return `
    ${title('Antes de empezar', 'Rutina de casa')}
    <section>
      ${heading('wind', 'Respiración')}
      <label class="check"><input type="checkbox" id="inhaler"><span>Tengo el inhalador a mano</span></label>
      <label class="check"><input type="checkbox" id="space"><span>Tengo agua, espacio, silla, mochila y esterilla</span></label>
    </section>
    ${breathingAlert}
    <button class="primary" data-act="warmup" id="gowarmup" disabled>${icon('play')} Empezar calentamiento</button>
    ${cancelButton}`;
}

function routineGuided() {
  const block = BLOCKS[session.block];
  const steps = block.steps();
  const step = steps[session.step];
  const next = steps[session.step + 1];
  return `
    ${title(block.title, `Paso ${session.step + 1} de ${steps.length}`)}
    ${progressBar((session.step / steps.length) * 100)}
    <section class="center player">
      <h2>${step.name}</h2><p>${step.text}</p>
      ${countdown()}
      <p class="muted">Después: ${next ? next.name : block.then}</p>
    </section>
    ${session.block === 'cardio' ? breathingAlert : ''}
    <button class="primary" data-act="nextstep">Siguiente</button>
    <button class="link" data-act="skipblock">${block.skip}</button>
    ${cancelButton}`;
}

function routineWork(plan) {
  const e = EXERCISES[session.ex];
  const total = plan.rounds * EXERCISES.length;
  const step = (session.round - 1) * EXERCISES.length + session.ex;
  let action = `<button class="primary" data-act="next">${icon('check')} Hecho</button>`;
  if (e.timed && !session.plankDone) {
    action = timer
      ? `<button class="secondary" data-act="stopplank">Parar</button>`
      : `<button class="primary" data-act="plank">${icon('timer')} Iniciar ${plan.plank} segundos</button>
         <button class="link" data-act="next">Saltar cronómetro</button>`;
  }
  return `
    ${title(e.name, `Vuelta ${session.round} de ${plan.rounds} · ejercicio ${session.ex + 1} de ${EXERCISES.length}`)}
    ${progressBar((step / total) * 100)}
    <section class="center player">
      ${e.timed && timer ? countdown() : e.art}
      <p class="target">${e.target(plan)}</p>
      <p class="muted">${e.load(plan)}</p>
      <p>${e.breath}</p>
      <button class="link" data-ex="${e.id}">${icon('info')} Cómo se hace</button>
    </section>
    ${action}
    ${cancelButton}`;
}

function routineRest(plan) {
  return `
    ${title('Descanso', `Vuelta ${session.round} de ${plan.rounds} a continuación`)}
    ${progressBar(((session.round - 1) / plan.rounds) * 100)}
    <section class="center player">
      ${countdown()}
      <p>Respira tranquilo y bebe agua.</p>
      ${timer && timer.total < 90 ? '<button class="link" data-act="morerest">Descansar 30 s más</button>' : ''}
    </section>
    <button class="primary" data-act="skiprest">Seguir ya</button>
    ${cancelButton}`;
}

function routineDone() {
  return `
    ${title('Hecho', 'Rutina terminada')}
    <section class="center player">
      <span class="trophy">${icon('check')}</span>
      <h2>¿Has completado todas las repeticiones?</h2>
      <p class="muted">Las dos respuestas cuentan como entreno.</p>
    </section>
    <button class="primary" data-act="finish" data-complete="1">Sí, todas</button>
    <button class="secondary" data-act="finish" data-complete="">No todas</button>`;
}

const routineActions = {
  poolrest() { startTimer(swimPlan(store.list('swim'), poolDay).rest); },
  stoppool() { timer = null; },
  swimdone(el) {
    const now = new Date();
    const date = iso(now);
    store.put('swim:' + now.toISOString(), { at: now.toISOString(), date, day: poolDay, complete: !!el.dataset.complete, ...swimPlan(store.list('swim'), poolDay) });
    store.put('day:' + date, { date, training: 'piscina' });
    poolChecked = {};
    timer = null;
    day = date;
    show('hoy');
  },
  start() { timer = null; session = { plan: routinePlan(store.list('workout')), phase: 'check', round: 1, ex: 0 }; },
  warmup() { keepAwake(); startBlock('warmup'); },
  nextstep() { startBlock(session.block, session.step + 1); },
  skipblock() { startBlock(session.block, Infinity); },
  morerest() { timer.end += 30000; timer.total += 30; },
  plank() { startTimer(session.plan.plank, () => { session.plankDone = true; }); },
  stopplank() { timer = null; },
  next() { nextExercise(); },
  skiprest() { timer = null; session.phase = 'work'; },
  cancel() { if (session.phase === 'check' || confirm('¿Salir? Esta sesión no se guardará.')) endSession(); },
  finish(el) {
    const now = new Date();
    const date = iso(now);
    const { level, cardio, ...targets } = session.plan;
    store.put('workout:' + now.toISOString(), { at: now.toISOString(), date, complete: !!el.dataset.complete, v: 2, ...targets });
    store.put('day:' + date, { date, training: 'casa' });
    endSession();
    day = date;
    show('hoy');
  },
};

// ---------------- COMIDA ----------------
function renderFood() {
  const tabs = `<div class="segmented tabs">${[['menu', 'Menú'], ['shop', 'Lista de la compra']]
    .map(([v, label]) => `<button data-tab="${v}" class="${foodTab === v ? 'on' : ''}" aria-pressed="${foodTab === v}">${label}</button>`).join('')}</div>`;
  main.innerHTML = title('Comida', 'Sin contar calorías') + tabs + (foodTab === 'menu' ? menuTab() : shopTab());
}

// Cada ingrediente con sus gramos, la medida sin pesar y el producto exacto.
const ingredientList = (ingredients) => `<ul class="ingredients">${ingredients.map((x) => {
  const [, , product, shop] = PRODUCTS[x.product];
  return `<li><b>${cap(x.text)}</b>${x.eye ? ` · ${x.eye}` : ''}
    <small>${product ? [product, shop].filter(Boolean).join(' · ') : BUTCHER}</small></li>`;
}).join('')}</ul>`;

const mealName = (slot, id) => mealOption(MEALS.find((m) => m.id === slot), id)[1];

function menuTab() {
  const d = dayData(foodDay);
  const week = monday(foodDay);
  const tags = [];
  for (let i = 0; i < 7; i++) {
    const data = dayData(addDays(week, i));
    for (const m of MEALS) tags.push(mealOption(m, data[m.id])?.[3]);
  }
  const counter = (tag, label) => {
    const n = tags.filter((t) => t === tag).length;
    return `<div><b>${n} de 2</b><small>${label}</small>${progressBar(Math.min(100, n * 50))}</div>`;
  };
  return `
    ${dateNav('comida', foodDay, addDays(iso(), 6))}
    <div class="grid">${MEALS.map((m) => {
      const o = mealOption(m, d[m.id]);
      return `<section class="meal">
        ${heading(m.icon, m.name)}
        <p class="${o ? 'chosen' : 'muted'}">${o ? o[1] : 'Aún sin elegir'}</p>
        ${o ? ingredientList(o[2]) + (PREP[o[0]] ? `<p class="prep"><b>Preparación.</b> ${PREP[o[0]]}</p>` : '') : `<small>${m.hint}</small>`}
        <button class="${o ? 'secondary' : 'primary'}" data-meal="${m.id}" data-date="${foodDay}">${o ? icon('refresh') + ' Cambiar' : icon('plus') + ` Elegir entre ${available(m).length}`}</button>
      </section>`;
    }).join('')}</div>
    <p class="hint">Cantidades aproximadas, en crudo (las legumbres, secas). Las medidas a ojo son orientativas.</p>
    <section>${heading('utensils', 'Semana tipo', 'Comida y cena')}
      <dl>${WEEK.map(([name, lunch, dinner]) => `<dt>${name}</dt><dd>${mealName('comida', lunch)} / ${mealName('cena', dinner)}</dd>`).join('')}</dl></section>
    <div class="grid">
      <section>
        ${heading('chart', 'Esa semana')}
        <div class="counters">${counter('legumbre', 'legumbres')}${counter('pescado', 'pescado')}</div>
      </section>
      <section>
        ${heading('info', 'Fuera de casa, a ojo')}
        <dl>${MEASURES.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
      </section>
    </div>
    <section>${heading('check', 'Reglas sencillas')}<ul class="bullets">${RULES.map((r) => `<li>${r}</li>`).join('')}</ul></section>`;
}

function pickMeal(mealId, date) {
  const m = MEALS.find((x) => x.id === mealId);
  const chosen = dayData(date)[mealId];
  openSheet(`${m.name} · ${fmt(date)}`, `
    <p class="muted">${m.hint}</p>
    <ul class="rows">${available(m).map(([id, text, ingredients]) => `<li><button class="option ${chosen === id ? 'on' : ''}" aria-pressed="${chosen === id}"
      data-pick="${id}" data-slot="${mealId}" data-date="${date}"><span class="grow">${text}<small>${amounts(ingredients)}</small></span>${chosen === id ? icon('check') : ''}</button></li>`).join('')}</ul>
    ${chosen ? `<button class="link muted" data-pick="" data-slot="${mealId}" data-date="${date}">Quitar elección</button>` : ''}`);
}

const shopId = (item) => 'shop:' + item.normalize('NFD').replace(/[^a-zA-Z ]/g, '').trim().replace(/ +/g, '-').toLowerCase();

// Lo que hace falta para las comidas elegidas desde hoy hasta dentro de 6 días.
function needed() {
  const total = {};
  let meals = 0;
  for (let i = 0; i < 7; i++) {
    const d = dayData(addDays(iso(), i));
    for (const m of MEALS) {
      const o = mealOption(m, d[m.id]);
      if (!o) continue;
      meals++;
      for (const x of o[2]) total[x.product] = (total[x.product] || 0) + x.amount;
    }
  }
  return { total, meals };
}

const quantity = (n, unit) => {
  if (!unit) return Math.ceil(n) + ' ud.';
  if (unit === 'cdta') return n + (n === 1 ? ' cucharadita' : ' cucharaditas');
  return n >= 1000 ? `${liters(n)} ${unit === 'g' ? 'kg' : 'L'}` : `${n} ${unit}`;
};

function shopTab() {
  // la lista del súper: sin carnicería ni lo que ya tienes en casa
  const items = Object.keys(PRODUCTS).filter((i) => ![BUTCHER, AT_HOME].includes(PRODUCTS[i][0]));
  const groups = [...new Set(items.map((i) => PRODUCTS[i][0]))];
  const meat = Object.keys(PRODUCTS).filter((i) => PRODUCTS[i][0] === BUTCHER);
  const checked = items.filter((i) => store.get(shopId(i))?.checked).length;
  const { total, meals } = needed();
  const row = (item) => {
    const [, unit, product, shop, price] = PRODUCTS[item];
    return `<label class="check"><input type="checkbox" data-shop="${shopId(item)}" ${store.get(shopId(item))?.checked ? 'checked' : ''}>
      <span>${product}<small>${[shop, price].filter(Boolean).join(' · ') || 'Cualquier marca'}</small></span>
      ${total[item] ? `<b class="qty">${quantity(total[item], unit)}</b>` : ''}</label>`;
  };
  return `
    <p class="summary">${icon('cart')} ${checked} de ${items.length} marcados</p>
    <p class="hint">${meals
      ? `Cantidades para las ${meals} comidas elegidas de hoy al ${fmt(addDays(iso(), 6))}, en crudo y aproximadas. No descuenta lo que ya tengas en casa.`
      : 'Elige las comidas de los próximos días en «Menú» y aquí saldrá cuánto comprar.'}</p>
    <p class="hint">Precios por envase del ${PRICES_DATE}; pueden variar.</p>
    <div class="grid">${groups.map((group) => `<section><h2>${group}</h2>${items.filter((i) => PRODUCTS[i][0] === group).map(row).join('')}</section>`).join('')}</div>
    ${checked ? '<button class="secondary" data-act="clearshop">Desmarcar todo</button>' : ''}
    <section class="butcher">
      ${heading('info', BUTCHER, 'Aparte del súper')}
      <ul>${meat.map((item) => `<li><span>${item}</span><b class="qty">${total[item] ? quantity(total[item], 'g') : '—'}</b></li>`).join('')}</ul>
    </section>`;
}

// ---------------- PROGRESO ----------------
// Gráfica de líneas en SVG. points: [{label, value}]
function chart(points, format, emptyText) {
  if (!points.length) return empty('chart', emptyText);
  const values = points.map((p) => p.value);
  let min = Math.min(...values), max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const W = 320, H = 130, pad = 10;
  const x = (i) => (points.length === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (points.length - 1));
  const y = (v) => H - pad - ((v - min) / (max - min)) * (H - 2 * pad);
  const line = points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ');
  const first = points[0], last = points.at(-1);
  return `
    <p class="big">${format(last.value)}</p>
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="De ${format(first.value)} a ${format(last.value)}">
      <path class="gridline" d="M0 ${pad}H${W}M0 ${H / 2}H${W}M0 ${H - pad}H${W}"/>
      ${points.length > 1 ? `<polygon points="${x(0)},${H} ${line} ${x(points.length - 1)},${H}"/>` : ''}
      <polyline points="${line}"/>
      ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5"><title>${p.label}: ${format(p.value)}</title></circle>`).join('')}
    </svg>
    <p class="axis"><span>${first.label}</span><span>${points.length > 1 ? last.label : ''}</span></p>`;
}

// ---- Pruebas (físicas y de piscina): se comparan la primera, la anterior y la última
const TEST_KINDS = {
  test: { title: 'Pruebas', fields: TEST_FIELDS, every: TEST_EVERY_DAYS,
    before: 'Calienta antes y ten el inhalador a mano.', empty: 'Apunta tu primera prueba para compararte contigo dentro de unas semanas.' },
  swimtest: { title: 'Día de prueba', fields: SWIM_FIELDS,
    before: 'Antes, 4 largos suaves. Inhalador en el borde y avisa al socorrista.', empty: 'Haz un día de prueba y apúntalo para ver cómo mejoras.' },
};
const testsOf = (kind) => store.list(kind).sort((a, b) => a.date.localeCompare(b.date));

function testsCard(kind) {
  const { title: name, fields, every, before, empty: emptyText } = TEST_KINDS[kind];
  const tests = testsOf(kind);
  const shown = [...new Set([tests[0], tests.at(-2), tests.at(-1)].filter(Boolean))];
  const next = every && tests.length && addDays(tests.at(-1).date, every);
  const cell = (v) => (v === undefined || v === '' ? '—' : typeof v === 'number' ? dec(v) : esc(v));
  const change = (key) => {
    const a = tests[0]?.[key], b = tests.at(-1)?.[key];
    if (tests.length < 2 || typeof a !== 'number' || typeof b !== 'number' || a === b) return '';
    return `<em>${b > a ? '+' : ''}${dec(b - a)}</em>`;
  };
  return `<section class="wide">
    ${heading('timer', name, every ? 'Cada 6 semanas' : '')}
    ${tests.length ? `<div class="tablewrap"><table>
      <thead><tr><th></th>${shown.map((t) => `<th><button class="link" data-test="${esc(t.id)}" data-kind="${kind}" aria-label="Editar la prueba del ${fmt(t.date)}">${fmt(t.date)}</button></th>`).join('')}</tr></thead>
      <tbody>${fields.map(([key, label, help]) => `<tr><th>${label}<small>${help}</small></th>${shown.map((t, i) =>
        `<td>${cell(t[key])}${i === shown.length - 1 ? change(key) : ''}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <p class="hint">${next ? (next <= iso() ? 'Ya toca repetirla, cuando te venga bien. ' : 'Próxima: hacia el ' + fmt(next, { day: 'numeric', month: 'long' }) + '. ') : ''}Toca una fecha para corregirla.</p>`
      : empty('timer', emptyText)}
    <p class="hint">${before}</p>
    <button class="secondary" data-test="" data-kind="${kind}">${icon('plus')} Registrar prueba</button>
  </section>`;
}

function editTest(kind, id) {
  const { fields, before } = TEST_KINDS[kind];
  const t = id ? store.get(id) : { date: iso(), pool: testsOf(kind).at(-1)?.pool ?? (kind === 'swimtest' ? 25 : '') };
  const field = ([key, name, help, options]) => `<label class="field">${name}${help ? ` <small>${help}</small>` : ''}
    ${options
      ? `<select name="${key}"><option value="">Sin apuntar</option>${options.map((o) => `<option ${t[key] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`
      : `<input name="${key}" maxlength="60" ${['flex', 'superman'].includes(key) ? '' : 'inputmode="decimal"'} value="${esc(t[key])}">`}</label>`;
  openSheet(id ? 'Editar prueba' : 'Nueva prueba', `
    <p class="muted">${before} Deja en blanco lo que no hagas.</p>
    <form id="testform">
      <input type="hidden" name="id" value="${esc(id)}">
      <input type="hidden" name="kind" value="${kind}">
      <label class="field">Fecha<input name="date" type="date" required value="${esc(t.date)}"></label>
      ${fields.map(field).join('')}
      <button class="primary">Guardar prueba</button>
      ${id ? `<button type="button" class="link danger" data-delete="${esc(id)}">Borrar prueba</button>` : ''}
    </form>`);
}

function saveTest({ id, kind, ...values }) {
  for (const [key, v] of Object.entries(values)) {
    // los números se guardan como números para poder compararlos
    if (key !== 'date') values[key] = /^\d+([.,]\d+)?$/.test(v.trim()) ? Number(v.trim().replace(',', '.')) : v.trim();
  }
  const newId = kind + ':' + values.date;
  if (id && id !== newId) store.put(id, { deleted: true });
  store.put(newId, { ...values, deleted: false });
}

// Valor actual de cada objetivo, sacado de lo que ya has apuntado.
function current(key, days) {
  if (key === 'weight') return days.filter((d) => d.weight).at(-1)?.weight;
  if (key === 'steps') {
    const from = addDays(iso(), -6);
    const xs = days.filter((d) => d.date >= from && d.steps != null).map((d) => d.steps);
    return xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : undefined;
  }
  if (key === 'swim') {
    const t = testsOf('swimtest').filter((x) => typeof x.crawl === 'number' && typeof x.pool === 'number').at(-1);
    return t && t.crawl * t.pool;
  }
  return testsOf('test').filter((t) => t[key] !== undefined && t[key] !== '').at(-1)?.[key];
}

function goalsCard(days) {
  const goal = store.get('goal:julio') || {};
  const rows = GOAL_FIELDS.filter(([key]) => goal[key]);
  const row = ([key, name]) => {
    const now = current(key, days);
    const target = Number(String(goal[key]).match(/\d+/)?.[0]);
    // el peso no lleva barra: se mira la tendencia, no un porcentaje
    const bar = key !== 'weight' && typeof now === 'number' && target ? progressBar(Math.min(100, (now / target) * 100)) : '';
    const shown = now === undefined ? 'Sin apuntar' : typeof now === 'number' ? (key === 'steps' ? num(now) : dec(now)) : esc(now);
    return `<li><div><span>${name}</span><small>Meta: ${esc(goal[key])}</small></div><b>${shown}</b>${bar}</li>`;
  };
  return `<section class="wide">
    ${heading('target', 'Objetivos', 'Julio 2027')}
    ${rows.length ? `<ul class="goals">${rows.map(row).join('')}</ul>
      <p class="hint">A la derecha, lo último apuntado (pasos: media de los últimos 7 días).</p>`
      : empty('target', 'Escribe tus objetivos o impórtalos desde Ajustes.')}
    <button class="secondary" data-act="goals">${icon('target')} ${rows.length ? 'Cambiar' : 'Escribir'} objetivos</button>
  </section>`;
}

function editGoals() {
  const goal = store.get('goal:julio') || {};
  openSheet('Objetivos de julio', `
    <p class="muted">Se guardan en tus datos. Deja en blanco los que no quieras.</p>
    <form id="goalform">
      ${GOAL_FIELDS.map(([key, name]) => `<label class="field">${name}<input name="${key}" maxlength="60" value="${esc(goal[key])}"></label>`).join('')}
      <button class="primary">Guardar objetivos</button>
    </form>`);
}

function renderProgress() {
  const today = iso();
  const days = store.list('day').filter((d) => d.date <= today).sort((a, b) => a.date.localeCompare(b.date));
  const weeks = {};
  for (const d of days) (weeks[monday(d.date)] ||= []).push(d);
  const weekly = (fn) =>
    Object.entries(weeks).map(([w, ds]) => ({ label: fmt(w), value: fn(ds) })).filter((p) => p.value != null).slice(-26);
  const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

  const weight = weekly((ds) => avg(ds.map((d) => d.weight).filter(Boolean)));
  const steps = weekly((ds) => avg(ds.map((d) => d.steps).filter((s) => s != null)));
  const workouts = store.list('workout').sort((a, b) => a.at.localeCompare(b.at));
  const reps = workouts.slice(-30).map((w) => ({ label: fmt(w.date), value: totalReps(w) }));

  const thisWeek = monday(today);
  const first = days.length ? monday(days[0].date) : thisWeek; // sin semanas vacías de antes de empezar
  const activeRows = Array.from({ length: 8 }, (_, i) => addDays(thisWeek, -7 * i)).filter((w) => w >= first).map((w) => {
    const n = (weeks[w] || []).filter(isActive).length;
    return `<li><span>${w === thisWeek ? 'Esta semana' : 'Semana del ' + fmt(w)}</span>${progressBar((n / 7) * 100)}<b>${n}/7</b></li>`;
  });
  const detail = (d) => [
    d.training && cap(esc(d.training)),
    d.steps != null && num(d.steps) + ' pasos',
    d.weight && dec(d.weight) + ' kg',
  ].filter(Boolean).join(' · ') || 'Apuntado';

  main.innerHTML = `
    ${title('Progreso', 'Poco a poco')}
    <section class="hero"><div class="stats">
      <div><b>${days.filter(isActive).length}</b><small>días activos</small></div>
      <div><b>${workouts.length}</b><small>rutinas</small></div>
      <div><b>${store.list('route').filter((r) => r.done).length}</b><small>rutas hechas</small></div>
    </div></section>
    <div class="grid">
      ${goalsCard(days)}
      <section>${heading('check', 'Días activos')}<ul class="weeks">${activeRows.join('')}</ul></section>
      <section>${heading('weight', 'Peso', 'media semanal')}${chart(weight, (v) => dec(v) + ' kg', 'Apunta tu peso un lunes y aquí verás la evolución.')}</section>
      <section>${heading('steps', 'Pasos', 'media semanal')}${chart(steps, num, 'Apunta tus pasos en «Hoy» para ver la media.')}</section>
      <section>${heading('dumbbell', 'Rutina', 'reps por sesión')}${chart(reps, (v) => v + ' reps', 'Cuando termines tu primera rutina aparecerá aquí.')}</section>
      ${testsCard('test')}
      <section class="wide">${heading('info', 'Historial')}
        <label class="field">Ir a cualquier día<input type="date" id="pick" max="${today}"></label>
        ${days.length ? `<ul class="rows">${days.slice(-30).reverse().map((d) => `<li><button class="row" data-open="${esc(d.date)}">
          <span class="grow"><small>${cap(fmt(d.date, { weekday: 'long', day: 'numeric', month: 'short' }))}</small><span>${detail(d)}</span></span>
          ${icon('right')}</button></li>`).join('')}</ul>` : empty('info', 'Todavía no hay días apuntados.')}
      </section>
    </div>`;
}

// ---------------- PLANES ----------------
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const routeInfo = (r) => ROUTES[r.id] || Object.values(ROUTES).find((x) => plain(r.name).includes(x.match));

function renderPlans() {
  const all = store.list('route');
  const own = all.filter((r) => !ROUTES[r.id]);
  const order = Object.keys(ROUTES);
  const rank = (r) => (order.includes(r.id) ? order.indexOf(r.id) : order.length);
  const routes = all
    // si ya la habías añadido tú, no se repite la que trae la app
    .filter((r) => !(ROUTES[r.id] && r.updatedAt === 1 && own.some((o) => plain(o.name).includes(ROUTES[r.id].match))))
    .sort((a, b) => (a.date || '9').localeCompare(b.date || '9') || rank(a) - rank(b) || a.name.localeCompare(b.name));
  const item = (r) => `<li class="route ${r.done ? 'done' : ''}">
    <input type="checkbox" data-done="${esc(r.id)}" ${r.done ? 'checked' : ''} aria-label="Marcar ${esc(r.name)} como hecha">
    <button class="row" data-edit="${esc(r.id)}">
      <span class="grow"><b>${esc(r.name)}</b><small>${[r.date ? fmt(r.date, { day: 'numeric', month: 'short', year: 'numeric' }) : '', esc(r.note)].filter(Boolean).join(' · ')}</small>
      <span class="chips">${(routeInfo(r)?.tags || []).map((t) => `<i>${t}</i>`).join('')}</span></span>
      ${icon('right')}</button>
  </li>`;
  const group = (name, items, emptyText) =>
    `<section>${heading('map', name, String(items.length))}${items.length ? `<ul class="rows">${items.map(item).join('')}</ul>` : empty('map', emptyText)}</section>`;

  main.innerHTML = `
    ${title('Planes', 'Rutas por Cádiz', `<button class="iconbtn accent" data-act="newroute" aria-label="Nueva ruta">${icon('plus')}</button>`)}
    <div class="grid">
      ${group('Pendientes', routes.filter((r) => !r.done), 'No hay rutas pendientes. Añade una con el botón de arriba.')}
      <div>
        <section>${heading('info', 'Antes de salir')}<ul class="bullets">${ROUTE_TIPS.map((x) => `<li>${x}</li>`).join('')}</ul></section>
        ${group('Hechas', routes.filter((r) => r.done), 'Cuando hagas una ruta, márcala y aparecerá aquí.')}
      </div>
    </div>`;
}

function renderTips() {
  main.innerHTML = `
    ${title('Consejos', 'Para consultar')}
    <div class="grid">${TIPS.map((t) => `<section>${heading(t.icon, t.title)}<ul class="bullets">${t.items.map((x) => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`;
}

function editRoute(id) {
  const r = id ? store.get(id) : {};
  openSheet(id ? 'Editar ruta' : 'Nueva ruta', `
    <form id="routeform">
      <input type="hidden" name="id" value="${esc(id)}">
      <label class="field">Nombre<input name="name" required maxlength="80" value="${esc(r.name)}"></label>
      <label class="field">Nota<input name="note" maxlength="200" value="${esc(r.note)}"></label>
      <label class="field">Fecha<input name="date" type="date" value="${esc(r.date)}"></label>
      <button class="primary">Guardar</button>
      ${id ? `<button type="button" class="link danger" data-delete="${esc(id)}">Borrar ruta</button>` : ''}
    </form>`);
}

// ---------------- AJUSTES ----------------
function renderSettings() {
  const has = !!store.getToken();
  main.innerHTML = `
    ${title('Ajustes', 'Tus datos')}
    <div class="grid">
      <section>${heading('refresh', 'Sincronización', has ? 'Activada' : 'Desactivada')}
        ${has ? `<p>Móvil y PC comparten los datos a través de tu Gist de GitHub.</p>
          <button class="primary" data-act="sync">${icon('refresh')} Sincronizar</button>
          <p class="hint" id="syncstate" role="status">${esc(syncText)}</p>
          <button class="link muted" data-act="forget">Quitar el token de este dispositivo</button>`
          : `<p>Sin token, los datos se quedan solo en este dispositivo.</p>
          <form id="tokenform">
            <label class="field">Token de GitHub<input name="token" type="password" autocomplete="off" required placeholder="Pégalo aquí"></label>
            <button class="primary">Guardar y sincronizar</button>
          </form>
          <p class="hint">Cómo crearlo: mira el README. Solo se guarda en este dispositivo.</p>`}
      </section>
      <section>${heading('download', 'Copia de seguridad')}
        <p>Guarda un archivo con todo, o recupera uno anterior.</p>
        <button class="secondary" data-act="export">${icon('download')} Exportar datos</button>
        <label class="secondary file">${icon('upload')} Importar datos<input type="file" id="import" accept=".json,application/json"></label>
      </section>
    </div>`;
}

const otherActions = {
  sync() { store.sync(); },
  forget() { store.setToken(''); syncText = ''; render(); },
  export() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([store.exportJSON()], { type: 'application/json' }));
    a.download = `marea-${iso()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  newroute() { editRoute(''); },
  goals() { editGoals(); },
  clearshop() {
    store.list('shop').filter((s) => s.checked).forEach((s) => store.put(s.id, { checked: false }));
    render();
  },
};

// ---------------- EVENTOS ----------------
document.addEventListener('click', (e) => {
  if (e.target === sheet) return sheet.close(); // toque fuera de la hoja
  const el = e.target.closest('button');
  if (!el) return;
  const data = el.dataset;
  if (data.view) show(data.view);
  else if ('close' in data) sheet.close();
  else if (data.water) {
    const water = Math.max(0, (dayData(day).water || 0) + Number(data.water) * WATER.glass);
    store.put('day:' + day, { date: day, water });
    render();
  }
  else if (data.nav) {
    const next = addDays(data.nav === 'hoy' ? day : foodDay, Number(data.step));
    if (data.nav === 'hoy') day = next > iso() ? iso() : next;
    else foodDay = next;
    render();
  } else if (data.set) {
    const value = JSON.parse(data.value);
    const current = dayData(day)[data.set];
    store.put('day:' + day, { date: day, [data.set]: current === value ? null : value }); // tocar otra vez lo desmarca
    render();
  } else if (data.meal) pickMeal(data.meal, data.date);
  else if ('pick' in data) {
    store.put('day:' + data.date, { date: data.date, [data.slot]: data.pick || null });
    sheet.close();
    render();
  } else if (data.tab) { foodTab = data.tab; render(); }
  else if (data.ex) showExercise(data.ex);
  else if (data.go) { routineTab = data.go; show('rutina'); }
  else if (data.rtab) { routineTab = data.rtab; render(); }
  else if (data.pool) { poolDay = data.pool; poolChecked = {}; timer = null; render(); }
  else if (data.act in routineActions) {
    routineActions[data.act](el);
    if (view === 'rutina') { render(); if (!['plank', 'poolrest', 'stoppool'].includes(data.act)) window.scrollTo(0, 0); }
  } else if (data.act in otherActions) otherActions[data.act]();
  else if (data.open) { day = data.open; show('hoy'); }
  else if ('edit' in data) editRoute(data.edit);
  else if ('test' in data) editTest(data.kind, data.test);
  else if (data.delete && confirm('¿Borrarlo?')) {
    store.put(data.delete, { deleted: true });
    sheet.close();
    render();
  }
});

document.addEventListener('change', async (e) => {
  const el = e.target;
  if (el.dataset.field) {
    const f = el.dataset.field;
    let value = el.value.trim();
    if (f !== 'note') value = value === '' || !(Number(value) >= 0) ? null : Number(value);
    store.put('day:' + day, { date: day, [f]: value });
    // sin repintar todo, para no cerrar el teclado al pasar al siguiente campo
    if (f === 'steps') document.getElementById('stepsring').outerHTML = stepsRing(value);
  } else if (el.dataset.block) {
    poolChecked[el.dataset.block] = el.checked;
  } else if (el.id === 'creatine') {
    store.put('day:' + day, { date: day, creatine: el.checked });
  } else if (el.id === 'inhaler' || el.id === 'space') {
    document.getElementById('gowarmup').disabled = !document.getElementById('inhaler').checked;
  } else if (el.dataset.shop) {
    store.put(el.dataset.shop, { checked: el.checked });
    render();
  } else if (el.dataset.done) {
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
  const form = e.target.getAttribute('id'); // form.id no vale: hay campos llamados "id"
  if (form === 'tokenform') {
    store.setToken(values.token.trim());
    render();
    store.sync();
  } else if (form === 'goalform') {
    store.put('goal:julio', values);
    sheet.close();
    render();
  } else if (form === 'testform') {
    saveTest(values);
    sheet.close();
    render();
  } else {
    const { id, ...route } = values;
    store.put(id || 'route:' + Date.now().toString(36), id ? route : { ...route, done: false });
    sheet.close();
    render();
  }
});

// Repinta cuando llegan datos nuevos, pero nunca mientras estás escribiendo ni en plena rutina.
function refresh() {
  const typing = document.activeElement?.matches('input:not([type=checkbox]), textarea');
  if (!typing && !session) render();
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
  if (document.visibilityState !== 'visible') return;
  if (session && session.phase !== 'check') keepAwake();
  if (iso() === lastToday) return;
  if (day === lastToday) day = iso();
  if (foodDay === lastToday) foodDay = iso();
  lastToday = iso();
  if (!session) render();
});

document.querySelectorAll('nav button').forEach((b) => b.insertAdjacentHTML('afterbegin', icon(b.dataset.icon)));
navigator.serviceWorker?.register('./sw.js');
navigator.storage?.persist?.();
show('hoy');
store.sync();
