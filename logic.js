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
export function routinePlan(workouts) {
  let rounds = 2, reps = 8, plank = 20, level = 0, seguidas = 0;
  const sorted = [...workouts].sort((a, b) => a.at.localeCompare(b.at));
  for (const w of sorted) {
    seguidas = w.complete ? seguidas + 1 : 0;
    if (seguidas < 2) continue;
    seguidas = 0;
    level++;
    reps += 2;
    plank = Math.min(60, plank + 5);
    if (reps >= 15) {
      if (rounds === 2) { rounds = 3; reps = 10; }
      else reps = 15;
    }
  }
  // kg orientativos de la mochila del remo: empieza en 5 y sube 1 por nivel
  return { rounds, reps, plank, level: Math.min(level, 7) + 1, kg: Math.min(12, 5 + level) };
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
    if (/^(day|workout|route|shop):/.test(id) && r && Number.isFinite(r.updatedAt)) out[id] = r;
  }
  return out;
}
