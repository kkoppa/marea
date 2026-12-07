// Datos guardados en este dispositivo (localStorage) y sincronización con un Gist privado.
import { merge, clean } from './logic.js';

const DATA = 'marea.data';
const TOKEN = 'marea.token';
const GIST = 'marea.gist';
const FILE = 'marea-datos.json';

// Rutas de partida (updatedAt 1: cualquier cambio tuyo las pisa).
const SEED = {
  'route:torunos': { name: 'Parque de Los Toruños', note: 'Puerto Real / El Puerto', date: '', done: false, updatedAt: 1 },
  'route:majaceite': { name: 'Sendero del río Majaceite', note: 'El Bosque – Benamahoma', date: '', done: false, updatedAt: 1 },
};

function load() {
  try { return clean(JSON.parse(localStorage.getItem(DATA))); } catch { return {}; }
}
const write = (records) => localStorage.setItem(DATA, JSON.stringify(records));

export const all = () => merge(SEED, load());
export const get = (id) => all()[id];
export const list = (type) =>
  Object.entries(all())
    .filter(([id, r]) => id.startsWith(type + ':') && !r.deleted)
    .map(([id, r]) => ({ id, ...r }));

export function put(id, changes) {
  const records = all();
  const prev = records[id] || {};
  // updatedAt nunca retrocede, aunque el reloj de un dispositivo vaya atrasado
  records[id] = { ...prev, ...changes, updatedAt: Math.max(Date.now(), (prev.updatedAt || 0) + 1) };
  write(records);
  scheduleSync();
}

export const exportJSON = () => JSON.stringify({ app: 'marea', version: 1, records: all() }, null, 2);

export function importJSON(text) {
  const data = JSON.parse(text);
  if (data?.app !== 'marea') throw new Error('Este archivo no es una copia de Marea');
  write(merge(all(), clean(data.records)));
  scheduleSync();
}

// ---- Sincronización ----
export const getToken = () => localStorage.getItem(TOKEN) || '';
export function setToken(token) {
  if (token) localStorage.setItem(TOKEN, token);
  else localStorage.removeItem(TOKEN);
  localStorage.removeItem(GIST);
}

let onStatus = () => {};
export const onSync = (fn) => { onStatus = fn; };

async function api(path, options = {}) {
  const res = await fetch('https://api.github.com' + path, {
    ...options,
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + getToken() },
  });
  if (!res.ok) {
    const msg = res.status === 401 ? 'El token no es válido o ha caducado'
      : res.status === 403 || res.status === 404 ? 'El token no tiene permiso para Gists'
      : 'GitHub respondió con un error ' + res.status;
    throw Object.assign(new Error(msg), { status: res.status });
  }
  return res.json();
}

// Busca el Gist de Marea (si hay varios, el más antiguo, para que todos los dispositivos coincidan).
async function findGist() {
  const found = [];
  for (let page = 1; ; page++) {
    const gists = await api(`/gists?per_page=100&page=${page}`);
    found.push(...gists.filter((g) => g.files[FILE]));
    if (gists.length < 100) break;
  }
  found.sort((a, b) => a.created_at.localeCompare(b.created_at));
  return found[0]?.id;
}

async function doSync() {
  let id = localStorage.getItem(GIST) || (await findGist());
  let remote = {};
  if (id) {
    try {
      const file = (await api('/gists/' + id)).files[FILE];
      const text = file.truncated ? await (await fetch(file.raw_url, { cache: 'no-store' })).text() : file.content;
      remote = clean(JSON.parse(text).records);
    } catch (e) {
      if (e.status === 404) localStorage.removeItem(GIST); // borrado: se buscará otra vez
      throw e;
    }
  }
  const merged = merge(all(), remote); // all() se lee ahora, para no perder cambios hechos mientras tanto
  write(merged);
  const changed = Object.entries(merged).some(([k, r]) => remote[k]?.updatedAt !== r.updatedAt);
  if (!id || changed) {
    const files = { [FILE]: { content: JSON.stringify({ app: 'marea', version: 1, records: merged }) } };
    const saved = id
      ? await api('/gists/' + id, { method: 'PATCH', body: JSON.stringify({ files }) })
      : await api('/gists', { method: 'POST', body: JSON.stringify({ description: 'Datos de Marea', public: false, files }) });
    id = saved.id;
  }
  localStorage.setItem(GIST, id);
}

let running = null;
let again = false;
export function sync() {
  if (!getToken()) return Promise.resolve();
  if (running) { again = true; return running; }
  onStatus('Sincronizando…');
  running = (async () => {
    try {
      do { again = false; await doSync(); } while (again);
      onStatus('Sincronizado', true);
    } catch (e) {
      onStatus(e instanceof TypeError ? 'Sin conexión: se sincronizará después' : e.message);
    } finally {
      running = null;
    }
  })();
  return running;
}

let timer;
function scheduleSync() {
  clearTimeout(timer);
  timer = setTimeout(sync, 1500);
}
// Si sales de la app justo después de apuntar algo, se envía ya.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { clearTimeout(timer); sync(); }
  else sync();
});
window.addEventListener('online', sync);
