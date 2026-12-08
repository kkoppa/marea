// El menú, las cantidades, cómo se prepara cada plato y la lista de la compra.
// El primer texto de cada opción es su código: no lo cambies (si lo cambias, los días ya apuntados
// dejan de reconocerlo). Cantidades: peso en crudo (las legumbres, secas), aproximado.

export const NOT_LISTED = 'Fuera de la lista'; // carne y suplementos: no salen en la compra

// ---- TEMPORAL: cuando se te acabe algo, cambia su true por false ----
// batido: la opción "Batido de crema de arroz" (crema de arroz y proteína HSN)
// creatina: la casilla diaria de "Hoy"
export const SUPPLEMENTS = { batido: true, creatina: true };

// Cada línea: [grupo, unidad, nombre en la lista de la compra]
// Unidad: 'g', 'ml', 'cdta' (cucharaditas), '' (por piezas) o '-' (sin cantidad).
// No cambies el nombre de la izquierda: con él se recuerda lo que tienes marcado.
export const PRODUCTS = {
  'Crema de arroz': [NOT_LISTED, 'g'],
  'Proteína': [NOT_LISTED, 'g'],
  'Pan (mejor integral)': ['Pan, pasta y cereales', 'g', 'Pan integral'],
  'Pan de molde': ['Pan, pasta y cereales', 'g', 'Pan de molde integral'],
  'Tortillas de wrap': ['Pan, pasta y cereales', '', 'Tortillas de trigo'],
  'Avena': ['Pan, pasta y cereales', 'g', 'Harina de avena'],
  'Arroz': ['Pan, pasta y cereales', 'g', 'Arroz'],
  'Macarrones': ['Pan, pasta y cereales', 'g', 'Macarrones'],
  'Ñoquis': ['Pan, pasta y cereales', 'g', 'Ñoquis'],
  'Galletas': ['Pan, pasta y cereales', 'g', 'Galletas María'],
  'Pan rallado': ['Pan, pasta y cereales', 'g', 'Pan rallado'],
  'Pollo': [NOT_LISTED, 'g'],
  'Lomo': [NOT_LISTED, 'g'],
  'Ternera picada': [NOT_LISTED, 'g'],
  'Jamón': ['Embutido y pescado', 'g', 'Jamón serrano en lonchas'],
  'Taquitos de jamón': ['Embutido y pescado', 'g', 'Taquitos de jamón'],
  'Bacon': ['Embutido y pescado', 'g', 'Bacon en taquitos'],
  'Pavo': ['Embutido y pescado', 'g', 'Pechuga de pavo en lonchas'],
  'Merluza (congelada sale barata)': ['Embutido y pescado', 'g', 'Merluza congelada'],
  'Salmón': ['Embutido y pescado', 'g', 'Medallones de salmón'],
  'Leche': ['Lácteos y huevos', 'ml', 'Leche'],
  'Yogur natural': ['Lácteos y huevos', 'g', 'Yogur griego natural'],
  'Queso': ['Lácteos y huevos', 'g', 'Queso en lonchas light'],
  'Queso rallado': ['Lácteos y huevos', 'g', 'Queso rallado'],
  'Mozzarella': ['Lácteos y huevos', 'g', 'Mozzarella rallada'],
  'Nata ligera': ['Lácteos y huevos', 'ml', 'Nata ligera para cocinar'],
  'Huevos': ['Lácteos y huevos', '', 'Huevos'],
  'Patatas': ['Patatas', 'g', 'Patatas'],
  'Lentejas': ['Despensa', 'g', 'Lentejas secas'],
  'Garbanzos': ['Despensa', 'g', 'Garbanzos secos'],
  'Tomate frito': ['Despensa', 'g', 'Tomate frito sin azúcar añadido'],
  'Aceite de oliva': ['Despensa', 'g', 'Aceite de oliva virgen extra'],
  'Curry': ['Despensa', 'cdta', 'Curry'],
  'Especias': ['Despensa', '-', 'Pimentón, comino, ajo en polvo y sal'],
  'Anacardos': ['Despensa', 'g', 'Anacardos tostados sin sal'],
  'Crema de cacahuete': ['Despensa', 'g', 'Crema de cacahuete 100%'],
  'Cacao puro': ['Despensa', 'g', 'Cacao puro La Chocolatera'],
  'Miel': ['Despensa', 'g', 'Miel'],
};

// Un ingrediente: línea de la compra, cantidad, cómo se escribe en el menú y medida a ojo (sin pesar).
const q = (product, amount, label, eye = '') => {
  const unit = PRODUCTS[product][1];
  const text = unit === '-' ? label
    : unit === 'cdta' ? `${label} ${amount} ${amount === 1 ? 'cucharadita' : 'cucharaditas'}`
    : unit ? `${label} ${amount} ${unit}`
    : `${amount === 0.5 ? 'medio' : amount} ${label}`;
  return { product, amount, eye, text };
};
const PAN = 'Pan (mejor integral)';
const pan = (g) => q(PAN, g, 'pan integral', { 60: 'tres cuartos de palmo', 80: 'un trozo de un palmo' }[g]);
const aceite = (g = 10) => q('Aceite de oliva', g, 'aceite', { 5: '1 cucharadita', 10: '1 cucharada' }[g]);
const queso = (g) => q('Queso', g, 'queso', { 20: '1 loncha', 30: '1-2 lonchas' }[g]);
const huevos = (n) => q('Huevos', n, n > 1 ? 'huevos' : 'huevo');
const leche = (ml) => q('Leche', ml, 'leche', { 250: '1 vaso', 300: '1 vaso grande' }[ml]);
const avena = (g) => q('Avena', g, 'avena', `${g / 10} cucharadas soperas colmadas`);
const crema = (g) => q('Crema de cacahuete', g, 'crema de cacahuete', '1 cucharada colmada');
const miel = q('Miel', 10, 'miel', '1 cucharadita');
const yogur = q('Yogur natural', 200, 'yogur griego', '5 cucharadas soperas colmadas');
const anacardos = (g) => q('Anacardos', g, 'anacardos', { 25: '1 puñado', 30: '1 puñado generoso' }[g]);
const cacao = q('Cacao puro', 10, 'cacao', '2 cucharaditas colmadas');
const pollo = (g, label = 'pollo') => q('Pollo', g, label, { 150: 'una palma y cuarto', 180: 'una palma y media' }[g]);
const ternera = (g) => q('Ternera picada', g, 'ternera picada', { 150: 'una palma y cuarto', 180: 'una palma y media' }[g]);
const patata = (g) => q('Patatas', g, 'patata', { 150: '1 mediana grande', 250: '2 medianas', 300: '2 medianas y media' }[g]);
const jamon = (g) => q('Jamón', g, 'jamón serrano', { 40: 'un sexto del paquete', 60: 'un cuarto del paquete' }[g]);
const taquitos = (g) => q('Taquitos de jamón', g, 'taquitos de jamón', { 40: 'un puñado pequeño', 60: 'un puñado grande' }[g]);
const pavo = (g) => q('Pavo', g, 'pavo', { 40: 'un quinto del paquete', 60: 'un tercio del paquete' }[g]);
const tomate = (g) => q('Tomate frito', g, 'tomate frito', { 30: '1 cucharada sopera', 60: '2 cucharadas soperas', 80: '3 cucharadas soperas' }[g]);
const arroz = (g = 80) => q('Arroz', g, 'arroz', { 40: 'un cuarto de vaso', 80: 'medio vaso' }[g]);
const nata = (ml) => q('Nata ligera', ml, 'nata ligera', { 60: '4 cucharadas soperas', 80: '5 cucharadas soperas' }[ml]);
const panRallado = (g) => q('Pan rallado', g, 'pan rallado', { 15: '2 cucharadas soperas', 30: '4 cucharadas soperas' }[g]);
const tortillas = q('Tortillas de wrap', 2, 'tortillas de trigo');

// Batido temporal (desayuno con 40 g de crema de arroz, merienda con 30 g)
const batido = (code, g) => [code, 'Batido de crema de arroz', [
  leche(300),
  q('Crema de arroz', g, 'crema de arroz', `${g / 10} cucharadas soperas`),
  cacao,
  q('Proteína', 30, 'proteína', '1 cacito'),
], 'temporal'];

// Las opciones que se pueden elegir ahora. 'retirado' solo sirve para reconocer días antiguos.
export const available = (meal) =>
  meal.options.filter((o) => o[3] !== 'retirado' && (o[3] !== 'temporal' || SUPPLEMENTS.batido));

// Opción: [código, nombre, ingredientes, etiqueta]
export const MEALS = [
  { id: 'desayuno', name: 'Desayuno', icon: 'coffee', hint: 'A media mañana vale.', options: [
    ['d-jamon', 'Bocadillo de jamón serrano y aceite', [pan(80), jamon(60), aceite()]],
    ['d-pavo', 'Bocadillo de pavo y queso', [pan(80), pavo(60), queso(30)]],
    ['d-tortilla', 'Bocadillo de tortilla francesa', [pan(80), huevos(2)]],
    ['d-yogur', 'Yogur griego con anacardos (solo en casa)', [yogur, anacardos(25)]],
    ['d-batido', 'Batido de avena, cacao y crema de cacahuete', [leche(300), avena(50), cacao, crema(20)]],
    batido('d-arroz', 40),
  ] },
  { id: 'comida', name: 'Comida', icon: 'utensils', hint: '2 puños de hidratos y 1 palma y media de proteína.', options: [
    ['c-pollo', 'Arroz con pollo', [arroz(), pollo(180), aceite()]],
    ['c-lomo', 'Lomo con arroz', [arroz(), q('Lomo', 180, 'lomo', 'una palma y media'), aceite()]],
    ['c-macarrones', 'Macarrones con ternera', [q('Macarrones', 80, 'macarrones', '1 vaso'), ternera(180), tomate(80), aceite()]],
    ['c-salmon', 'Salmón con patatas', [q('Salmón', 150, 'salmón', 'algo más de medio paquete'), patata(300), aceite()], 'pescado'],
    ['c-curry', 'Pollo al curry con arroz', [arroz(), pollo(180), nata(60), q('Curry', 1, 'curry'), aceite(5)]],
    ['c-lentejas', 'Lentejas guisadas y filete de pollo', [q('Lentejas', 80, 'lentejas secas', 'medio vaso'), patata(150), pollo(150), aceite()], 'legumbre'],
    ['c-garbanzos', 'Garbanzos con arroz y pollo', [q('Garbanzos', 60, 'garbanzos secos', 'un tercio de vaso'), arroz(40), pollo(150), aceite()], 'legumbre'],
    ['c-cubana', 'Arroz a la cubana', [arroz(), huevos(2), tomate(80), aceite()]],
    ['c-delicias', 'Arroz tres delicias', [arroz(), huevos(2), taquitos(60), aceite()]],
    ['c-patatas', 'Tortilla de patatas grande', [huevos(3), patata(250), aceite()]],
    ['c-noquis', 'Ñoquis con nata y bacon', [q('Ñoquis', 200, 'ñoquis', 'un bol'), nata(80), q('Bacon', 50, 'bacon en taquitos', 'un puñado'), queso(20)]],
    ['c-albondigas', 'Albóndigas con patatas', [ternera(180), huevos(0.5), panRallado(15), tomate(80), patata(250), aceite(5)]],
    ['c-nuggets', 'Nuggets caseros con patatas', [pollo(180, 'pechuga de pollo'), huevos(1), panRallado(30), q('Queso rallado', 20, 'queso rallado', 'un puñado pequeño'), patata(250), aceite(5)]],
    ['c-libre', 'Comida libre en familia', []],
  ] },
  { id: 'merienda', name: 'Merienda', icon: 'apple', hint: 'Algo pequeño hasta la cena.', options: [
    ['m-galletas', 'Leche con cacao y galletas', [leche(250), cacao, q('Galletas', 30, 'galletas', '4-5 galletas')]],
    ['m-yogur', 'Yogur griego con miel', [yogur, miel]],
    ['m-sandwich', 'Sándwich de pavo y queso', [pan(60), pavo(40), queso(20)]],
    ['m-frutos', 'Anacardos y un vaso de leche', [anacardos(30), leche(250)]],
    ['m-crema', 'Sándwich de crema de cacahuete y miel', [pan(60), crema(20), miel]],
    batido('m-arroz', 30),
    ['m-manzana', 'Manzana con crema de cacahuete', [], 'retirado'],
  ] },
  { id: 'cena', name: 'Cena', icon: 'moon', hint: 'Algo con proteína.', options: [
    ['n-tortilla', 'Tortilla francesa con jamón y pan', [huevos(3), taquitos(40), pan(60)]],
    ['n-patatas', 'Tortilla de patatas pequeña', [huevos(2), patata(150), aceite(5)]],
    ['n-mixto', 'Sándwich mixto con huevo', [q('Pan de molde', 80, 'pan de molde integral', '3 rebanadas'), jamon(40), queso(30), huevos(1)]],
    ['n-wrap', 'Wrap de pollo', [tortillas, pollo(150), queso(30), tomate(30)]],
    ['n-hamburguesa', 'Hamburguesa casera', [ternera(150), pan(80), queso(20),
      { ...huevos(1), text: '1 huevo (o bacon, no los dos)' }]],
    ['n-merluza', 'Merluza con patatas', [q('Merluza (congelada sale barata)', 200, 'merluza', 'un tercio de bolsa'), patata(250), aceite()], 'pescado'],
    ['n-fajitas', 'Fajitas de pollo', [tortillas, pollo(150, 'pollo en tiras'), aceite(), q('Especias', 0, 'pimentón, ajo en polvo, comino y sal'), queso(30), tomate(30)]],
    ['n-pizza', 'Pizza en tortita', [tortillas, tomate(60), q('Mozzarella', 60, 'mozzarella', 'un puñado grande'), taquitos(40)]],
  ] },
];

// Preparación en una línea. Los platos que solo se montan no la necesitan.
export const PREP = {
  'd-batido': 'Todo a la batidora.',
  'd-arroz': 'Todo a la batidora o a la coctelera.',
  'c-curry': 'Pollo en la sartén y añadir la nata y el curry.',
  'c-lentejas': 'Lentejas guisadas con la patata, unos 40 min; el pollo aparte.',
  'c-garbanzos': 'Garbanzos en remojo la noche antes; el pollo aparte.',
  'c-salmon': 'Salmón a la plancha.',
  'c-delicias': 'Los huevos en tortilla troceada, todo salteado con el arroz.',
  'c-patatas': 'Patata en la air fryer (180 °C, 15-18 min) y cuajar en la sartén.',
  'c-noquis': 'Dorar el bacon, añadir nata y queso, y mezclar con los ñoquis. 1 vez por semana como mucho.',
  'c-albondigas': 'Bolas con la carne, el huevo y el pan rallado; hacer en la sartén con el tomate.',
  'c-nuggets': 'Rebozar y a la air fryer (200 °C, 10-12 min), sin nada rosa dentro.',
  'm-arroz': 'Todo a la batidora o a la coctelera.',
  'n-patatas': 'Patata en la air fryer (180 °C, 15-18 min) y cuajar en la sartén.',
  'n-merluza': 'A la plancha o en la air fryer; puede ser empanada.',
  'n-fajitas': 'Pollo con las especias y un golpe de air fryer (180 °C, 3-4 min).',
  'n-pizza': 'En la air fryer (180 °C, 5-7 min).',
};

export const amounts = (ingredients) => ingredients.map((i) => i.text).join(' · ');

export const RULES = [
  'Legumbres al menos 2 veces por semana: aportan fibra.',
  'Pescado 2 veces por semana.',
  'Ñoquis, como mucho 1 vez por semana.',
  'Agua como bebida. El pan, integral.',
  'Un capricho el fin de semana no estropea nada.',
];

export const MEASURES = [
  ['Un puño', 'hidratos: arroz, pasta, patata'],
  ['Una palma', 'carne o pescado'],
  ['Un puñado', 'frutos secos'],
];
