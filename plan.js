// Piscina, rutas y consejos. Puedes cambiar los textos sin tocar nada más.
// Este archivo es público: no escribas aquí pesos, resultados ni otros datos tuyos.

// ---------------- PISCINA ----------------
export const POOL_SAFETY = 'Inhalador en el borde y avisa al socorrista. Sal del agua si notas pitos u opresión; si no mejora, llama al 112.';
export const POOL_BAG = ['Inhalador', 'Bañador', 'Gorro (obligatorio)', 'Gafas', 'Chanclas', 'Toalla', 'Agua'];
export const POOL_TECHNIQUE = 'Piernas: el movimiento sale de la cadera, con las rodillas casi estiradas y los pies relajados.';

// Series de crol: al bajar el descanso a 15 s pasan a ser de 2 largos (misma distancia).
const crawl = (total, p) => `${total / p.lengths} × ${p.lengths} ${p.lengths === 1 ? 'largo' : 'largos'} de crol, ${p.rest} s de descanso`;

export const POOL_SESSIONS = {
  lunes: { name: 'Técnica y aire', blocks: (p) => [
    '4 largos suaves, a crol o espalda',
    '4 largos soltando el aire bajo el agua y respirando cada 2 brazadas',
    crawl(8, p),
    '2 largos con tabla',
    '2 largos suaves a espalda',
  ] },
  viernes: { name: 'Piernas y fondo', blocks: (p) => [
    '4 largos suaves',
    `4 largos de piernas con tabla, ${p.rest} s de descanso`,
    crawl(6, p),
    '2 largos a espalda',
    '4 largos con aletas, si hay',
    '2 largos suaves',
  ] },
};

// Día de prueba. [código, nombre, ayuda]
export const SWIM_FIELDS = [
  ['pool', 'Largo de la piscina', 'Metros'],
  ['crawl', 'Crol seguido', 'Máximo de largos sin parar'],
  ['recovery', 'Recuperar el aliento', 'Segundos'],
  ['kick', 'Piernas con tabla', '1 largo, en segundos'],
];

// ---------------- RUTAS ----------------
// match: palabra que identifica la ruta, para no duplicar una que ya hayas añadido tú.
export const ROUTES = {
  'route:torunos': { name: 'Los Toruños y playa de Levante', note: 'Puerto Real / El Puerto', match: 'torunos', tags: ['5–10 km', 'Fácil'] },
  'route:algaida': { name: 'Pinar de la Algaida', match: 'algaida', tags: ['3–5 km', 'Muy fácil'] },
  'route:brena': { name: 'La Breña y Torre del Tajo', match: 'torre del tajo', tags: ['Unos 7 km', 'Fácil-media'] },
  'route:majaceite': { name: 'Sendero del río Majaceite', note: 'El Bosque – Benamahoma', match: 'majaceite', tags: ['Unos 5 km por sentido', 'Sin permiso', 'Dic–feb'] },
  'route:endrinal': { name: 'Llanos del Endrinal', match: 'endrinal', tags: ['4–6 km', 'Permiso: confirmar', 'Mar–abr'] },
  'route:cabrero': { name: 'Salto del Cabrero', match: 'cabrero', tags: ['Unos 7 km', 'Permiso: confirmar', 'Mar–abr'] },
  'route:pinsapar': { name: 'El Pinsapar', match: 'pinsapar', tags: ['10–12 km', 'Con permiso', 'Desde mayo'] },
  'route:garganta': { name: 'Garganta Verde', match: 'garganta verde', tags: ['5–6 km', 'Fuerte', 'Con permiso'] },
  'route:torreon': { name: 'El Torreón', match: 'torreon', tags: ['Dura', 'Con permiso'] },
};

export const ROUTE_TIPS = [
  'Permisos: en la Ventana del Visitante de la Junta. En verano hay restricciones.',
  'Con frío, tápate boca y nariz. Mira el nivel de polen.',
  'Lleva el inhalador y no vayas solo.',
  'En la mochila: 1,5 L de agua, bocadillo, anacardos y una manzana.',
];

// ---------------- CONSEJOS ----------------
export const TIPS = [
  { title: 'Pasos', icon: 'steps', items: [
    'Camina 10 minutos después de comer.',
    'Aparca lejos.',
    'Da una vuelta entre clases.',
    'Si a las 20:00 te faltan pasos, sal 15 minutos.',
  ] },
  { title: 'Exámenes: modo mínimo', icon: 'timer', items: [
    '1 vuelta de la rutina, 2 días por semana.',
    'Paseo de 15 minutos.',
    'Desayuno de casa y agua.',
    'No le quites horas al sueño.',
  ] },
  { title: 'Navidad', icon: 'utensils', items: [
    'El 24, 25, 31 y 1 no hay dieta. El resto de días, menú normal.',
    'Empieza por la carne o el marisco.',
    'Los dulces, servidos en un plato.',
    'No te peses hasta una semana después de Reyes.',
  ] },
  { title: 'Seguimiento', icon: 'chart', items: [
    'Pésate los lunes en ayunas y fíjate en la tendencia de 3 semanas.',
    'Pruebas físicas cada 6 semanas (la fecha de la próxima sale en Progreso).',
    'Si bajas más de 0,7 kg por semana o estás sin energía, come más.',
  ] },
];

// ---------------- OBJETIVOS ----------------
// Solo los nombres: los valores se guardan en tus datos. [código, nombre]
export const GOAL_FIELDS = [
  ['weight', 'Peso (kg)'],
  ['pushups', 'Flexiones seguidas'],
  ['squats', 'Sentadillas en 1 minuto'],
  ['plank', 'Plancha (s)'],
  ['bridge', 'Puente en 1 minuto'],
  ['lunges', 'Zancadas por pierna'],
  ['superman', 'Superman (s)'],
  ['endurance', 'Resistencia 2 minutos'],
  ['flex', 'Flexibilidad'],
  ['swim', 'Nadar seguido (m)'],
  ['steps', 'Pasos al día'],
];
