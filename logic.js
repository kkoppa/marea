// Reglas de la app (sin pantalla): fechas, objetivo de pasos, progresión y fusión de datos.

// ---- Fechas: siempre texto "AAAA-MM-DD" en hora local ----
export const iso = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const toDate = (s) => new Date(s + 'T12:00:00');
export const addDays = (s, n) => {
  const d = toDate(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
export const isMonday = (s) => toDate(s).getDay() === 1;
export const monday = (s) => addDays(s, -((toDate(s).getDay() + 6) % 7));

// ---- Objetivo de pasos ----
export const STEPS = { start: '2026-12-08', first: 6000, extra: 500, everyDays: 14, max: 9000 };
export function stepGoal(date) {
  const days = Math.round((toDate(date) - toDate(STEPS.start)) / 86400000);
  const jumps = Math.max(0, Math.floor(days / STEPS.everyDays));
  return Math.min(STEPS.max, STEPS.first + jumps * STEPS.extra);
}

// ---- Agua (en ml): 2,5 L al día y 0,5 L más si hubo entreno o piscina ----
export const WATER = { glass: 250, base: 2500, training: 500 };
export const waterGoal = (training) =>
  WATER.base + (['casa', 'piscina', 'ruta'].includes(training) ? WATER.training : 0);

// ---- Progresión de la rutina: se calcula a partir del historial de sesiones ----
// Nivel 1 de la rutina actual (repeticiones; plancha en segundos).
export const START = { push: 6, squat: 15, bridge: 18, row: 10, lunge: 6, birddog: 8 };
const PLANK = 25;
// Por nivel: vueltas, repeticiones que se suman al nivel 1 y tandas del bloque de resistencia.
const LEVELS = [[2, 0, 4], [2, 2, 4], [2, 4, 6], [2, 6, 6], [3, 2, 8], [3, 4, 8], [3, 6, 8], [3, 7, 8]];
export function routinePlan(workouts) {
  let level = 0, seguidas = 0;
  // solo cuentan las sesiones de esta versión de la rutina (v: 2)
  const sorted = workouts.filter((w) => w.v === 2).sort((a, b) => a.at.localeCompare(b.at));
  for (const w of sorted) {
    seguidas = w.complete ? seguidas + 1 : 0;
    if (seguidas < 2) continue;
    seguidas = 0;
    level++;
  }
  const [rounds, extra, cardio] = LEVELS[Math.min(level, LEVELS.length - 1)];
  const reps = Object.fromEntries(Object.entries(START).map(([k, n]) => [k, n + extra]));
  // kg orientativos de la mochila del remo: empieza en 5 y sube 1 por nivel
  return {
    ...reps, rounds, cardio,
    plank: Math.min(60, PLANK + 5 * level),
    level: Math.min(level, LEVELS.length - 1) + 1,
    kg: Math.min(12, 5 + level),
  };
}

// Repeticiones totales de una sesión (las antiguas tenían las mismas en 5 ejercicios).
export const totalReps = (w) =>
  w.rounds * (w.v === 2 ? Object.keys(START).reduce((sum, k) => sum + w[k], 0) : w.reps * 5);

// ---- Piscina: cada 2 veces seguidas sin ahogo, 5 s menos de descanso; al llegar a 15 s, series de 2 largos ----
export function swimPlan(sessions, day) {
  let step = 0, seguidas = 0;
  for (const s of sessions.filter((x) => x.day === day).sort((a, b) => a.at.localeCompare(b.at))) {
    seguidas = s.complete ? seguidas + 1 : 0;
    if (seguidas < 2) continue;
    seguidas = 0;
    step = Math.min(3, step + 1);
  }
  return { rest: 30 - 5 * step, lengths: step === 3 ? 2 : 1 };
}

// ---- Fusión: cada registro tiene updatedAt y gana el cambio más reciente ----
export function merge(a, b) {
  const out = { ...a };
  for (const [id, rec] of Object.entries(b)) {
    if (!out[id] || rec.updatedAt > out[id].updatedAt) out[id] = rec;
  }
  return out;
}

// Descarta lo que no tenga forma de registro (archivo importado o Gist estropeado).
export function clean(records) {
  const out = {};
  if (!records || typeof records !== 'object') return out;
  for (const [id, r] of Object.entries(records)) {
    if (/^[a-z]+:/.test(id) && r && Number.isFinite(r.updatedAt)) out[id] = r;
  }
  return out;
}
