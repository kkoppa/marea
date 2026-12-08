// El menú, las cantidades, cómo se prepara cada plato y la lista de la compra.
// El primer texto de cada opción es su código: no lo cambies (si lo cambias, los días ya apuntados
// dejan de reconocerlo). Cantidades: peso en crudo (las legumbres, secas), aproximado.

export const PRICES_DATE = '8 de diciembre de 2026';
const M = 'Mercadona';
export const BUTCHER = 'Carnicería';
export const AT_HOME = 'Ya en casa'; // lo que no se compra

// ---- TEMPORAL: cuando se te acabe algo, cambia su true por false ----
// batido: la opción "Batido de crema de arroz" (crema de arroz y proteína HSN)
// creatina: la casilla diaria de "Hoy"
export const SUPPLEMENTS = { batido: true, creatina: true };

// Cada línea de la compra: [grupo, unidad, producto, tienda, precio]
// Unidad: 'g', 'ml', 'cdta' (cucharaditas), '' (por piezas) o '-' (sin cantidad).
// Sin tienda: producto genérico, aún sin verificar.
// No cambies el nombre de la izquierda: con él se recuerda lo que tienes marcado.
export const PRODUCTS = {
  'Crema de arroz': [AT_HOME, 'g', 'Crema de arroz HSN (temporal)'],
  'Proteína': [AT_HOME, 'g', 'Proteína HSN (temporal)'],
  'Pan (mejor integral)': ['Pan, pasta y cereales', 'g', 'Pan integral de trigo 100% 650 g', M, '1,85 €'],
  'Pan de molde': ['Pan, pasta y cereales', 'g', 'Pan de molde 100% integral familiar Hacendado 820 g', M, '1,15 €'],
  'Tortillas de wrap': ['Pan, pasta y cereales', '', 'Tortillas de trigo Hacendado 360 g', M, '1,15 €'],
  'Avena': ['Pan, pasta y cereales', 'g', 'Avena molida (harina) Hacendado 500 g', M, '1,15 €'],
  'Arroz': ['Pan, pasta y cereales', 'g', 'Arroz redondo Hacendado 1 kg', M, '1,15 €'],
  'Macarrones': ['Pan, pasta y cereales', 'g', 'Macarrón Hacendado 1 kg', M, '1,20 €'],
  'Ñoquis': ['Pan, pasta y cereales', 'g', 'Ñoquis'],
  'Galletas': ['Pan, pasta y cereales', 'g', 'Galletas María Hacendado 800 g', M, '1,35 €'],
  'Pan rallado': ['Pan, pasta y cereales', 'g', 'Pan rallado'],
  'Pollo': [BUTCHER, 'g'],
  'Lomo': [BUTCHER, 'g'],
  'Ternera picada': [BUTCHER, 'g'],
  'Jamón': ['Carne y pescado', 'g', 'Jamón serrano Incarlopsa en lonchas 240 g', M, '3,95 €'],
  'Taquitos de jamón': ['Carne y pescado', 'g', 'Taquitos de jamón', M],
  'Bacon': ['Carne y pescado', 'g', 'Bacon en taquitos'],
  'Pavo': ['Carne y pescado', 'g', 'Pechuga de pavo 92% Hacendado en lonchas 200 g', M, '2,85 €'],
  'Merluza (congelada sale barata)': ['Carne y pescado', 'g', 'Filetes de merluza del Cabo sin piel Hacendado, unos 600 g', M, '5,15 €'],
  'Salmón': ['Carne y pescado', 'g', 'Medallones de salmón Hacendado 250 g', M, '3,95 €'],
  'Leche': ['Lácteos y huevos', 'ml', 'Leche Hacendado entera o semidesnatada 1 L (la que haya en casa)', M, '0,96 € o 0,83 €'],
  'Yogur natural': ['Lácteos y huevos', 'g', 'Yogur griego natural Hacendado 750 g', M, '1,45 €'],
  'Queso': ['Lácteos y huevos', 'g', 'Queso en lonchas cremoso light Hacendado 300 g', M, '2,90 €'],
  'Queso rallado': ['Lácteos y huevos', 'g', 'Queso rallado'],
  'Mozzarella': ['Lácteos y huevos', 'g', 'Mozzarella rallada'],
  'Nata ligera': ['Lácteos y huevos', 'ml', 'Nata ligera para cocinar'],
  'Huevos': ['Lácteos y huevos', '', 'Huevos medianos M, 12 unidades', M, '2,85 €'],
  'Patatas': ['Fruta y verdura', 'g', 'Patatas 3 kg', M, '4,20 €'],
  'Lentejas': ['Despensa', 'g', 'Lentejas secas'],
  'Garbanzos': ['Despensa', 'g', 'Garbanzos secos'],
  'Tomate frito': ['Despensa', 'g', 'Tomate frito sin azúcares añadidos Hacendado 560 g', M, '1,10 €'],
  'Aceite de oliva': ['Despensa', 'g', 'Aceite de oliva virgen extra Hacendado 1 L', M, '4,00 €'],
  'Curry': ['Despensa', 'cdta', 'Curry en polvo'],
  'Especias': ['Despensa', '-', 'Especias: pimentón, ajo en polvo, comino y sal'],
  'Anacardos': ['Despensa', 'g', 'Anacardo tostado 0% sal Hacendado 200 g', M, '2,70 €'],
  'Crema de cacahuete': ['Despensa', 'g', 'Crema de cacahuete 100% Hacendado 500 g', M, '2,65 €'],
  'Cacao puro': ['Despensa', 'g', 'Cacao puro en polvo La Chocolatera 265 g', M, '4,40 €'],
  'Miel': ['Despensa', 'g', 'Miel de flores Hacendado 500 g', M, '3,20 €'],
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
const pan = (g) => q(PAN, g, 'pan', { 60: 'tres cuartos de palmo', 80: 'un trozo de un palmo' }[g]);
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
    ['c-noquis', 'Ñoquis con nata y bacon (1 vez por semana como mucho)', [q('Ñoquis', 200, 'ñoquis', 'un bol'), nata(80), q('Bacon', 50, 'bacon en taquitos', 'un puñado'), queso(20)]],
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
    ['n-mixto', 'Sándwich mixto con huevo', [q('Pan de molde', 80, 'pan de molde', '3 rebanadas'), jamon(40), queso(30), huevos(1)]],
    ['n-wrap', 'Wrap de pollo', [tortillas, pollo(150), queso(30), tomate(30)]],
    ['n-hamburguesa', 'Hamburguesa casera', [ternera(150), pan(80), queso(20),
      { ...huevos(1), text: '1 huevo (o bacon, no los dos)' }]],
    ['n-merluza', 'Merluza con patatas', [q('Merluza (congelada sale barata)', 200, 'merluza', 'un tercio de bolsa'), patata(250), aceite()], 'pescado'],
    ['n-fajitas', 'Fajitas de pollo', [tortillas, pollo(150, 'pollo en tiras'), aceite(), q('Especias', 0, 'pimentón, ajo en polvo, comino y sal'), queso(30), tomate(30)]],
    ['n-pizza', 'Pizza en tortita', [tortillas, tomate(60), q('Mozzarella', 60, 'mozzarella', 'un puñado grande'), taquitos(40)]],
  ] },
];

// Cómo se prepara cada plato.
const PATATAS = 'Patatas: en dados, con 1 cucharadita de aceite, en la air fryer a 200 °C 18-20 minutos, agitando a mitad.';
export const PREP = {
  'd-jamon': 'Abre el pan, pon el aceite y el jamón.',
  'd-pavo': 'Abre el pan y pon el pavo y el queso. Caliente, si te apetece.',
  'd-tortilla': 'Bate los huevos con una pizca de sal, cuaja la tortilla en la sartén y métela en el pan.',
  'd-yogur': 'Yogur en un bol y los anacardos por encima.',
  'd-batido': 'Todo a la batidora hasta que no queden grumos.',
  'd-arroz': 'Todo a la batidora o a la coctelera.',
  'c-pollo': 'Cuece el arroz en agua con sal (unos 18 minutos). Haz el pollo a la plancha con el aceite, sin nada rosa por dentro.',
  'c-lomo': 'Cuece el arroz (unos 18 minutos). Haz el lomo a la plancha con el aceite.',
  'c-macarrones': 'Cuece los macarrones lo que diga el paquete. Dora la ternera con el aceite hasta que no quede rosa, añade el tomate y mezcla.',
  'c-salmon': `Salmón a la plancha con la mitad del aceite, unos 3-4 minutos por lado. ${PATATAS}`,
  'c-curry': 'Dora el pollo en trozos con el aceite hasta que no quede rosa. Añade la nata y el curry y deja 5 minutos a fuego suave. Sirve con el arroz cocido.',
  'c-lentejas': 'Lentejas secas lavadas, con la patata en trozos, agua que las cubra de sobra, pimentón, ajo en polvo y sal. Guisa unos 40 minutos a fuego suave. El pollo, en filete a la plancha aparte.',
  'c-garbanzos': 'La noche antes, pon los garbanzos en remojo. Cuécelos hasta que estén tiernos (1 h 30 min a 2 h, o unos 30 min en olla rápida). Añade el arroz los últimos 18 minutos. El pollo, a la plancha aparte.',
  'c-cubana': 'Cuece el arroz. Fríe los huevos y sirve con el tomate caliente por encima.',
  'c-delicias': 'Cuece el arroz. Haz una tortilla con los huevos y trocéala. Saltea los taquitos con el aceite y mezcla todo.',
  'c-patatas': 'Patatas en dados con la mitad del aceite, air fryer a 180 °C 15-18 minutos. Mézclalas con los huevos batidos y sal, y cuaja en la sartén por los dos lados con el resto del aceite.',
  'c-noquis': 'Cuece los ñoquis. Dora el bacon en la sartén, añade la nata y el queso, y mezcla con los ñoquis cocidos.',
  'c-albondigas': `Mezcla la ternera con el huevo, el pan rallado y sal, y forma bolas. Dóralas en la sartén, añade el tomate y deja 10-15 minutos tapadas, sin nada rosa dentro. ${PATATAS}`,
  'c-nuggets': 'Trocea la pechuga, pásala por huevo batido y después por el pan rallado mezclado con el queso. Air fryer a 200 °C 10-12 minutos, girando a mitad, sin nada rosa dentro. Las patatas: 250 g en dados con el aceite, air fryer a 200 °C 18-20 minutos, agitando a mitad.',
  'c-libre': 'Lo que se coma en casa, sin pesar.',
  'm-galletas': 'Leche con el cacao y las galletas aparte.',
  'm-yogur': 'Yogur en un bol con la miel.',
  'm-sandwich': 'Pan con el pavo y el queso.',
  'm-frutos': 'Sin preparación.',
  'm-crema': 'Unta la crema de cacahuete en el pan y añade la miel.',
  'm-arroz': 'Todo a la batidora o a la coctelera.',
  'n-tortilla': 'Bate los huevos, añade los taquitos y cuaja en la sartén con unas gotas de aceite. Con el pan.',
  'n-patatas': 'Patatas en dados con el aceite, air fryer a 180 °C 15-18 minutos. Mézclalas con los huevos batidos y sal, y cuaja en la sartén por los dos lados.',
  'n-mixto': 'Monta el sándwich con el jamón y el queso y tuéstalo. El huevo, a la plancha encima o dentro.',
  'n-wrap': 'Haz el pollo en tiras a la plancha. Rellena las tortillas con el pollo, el queso y el tomate, y enrolla.',
  'n-hamburguesa': 'Forma la hamburguesa y hazla a la plancha hasta que no quede rosa. Pon el queso encima y añade huevo o bacon. Al pan.',
  'n-merluza': `Merluza a la plancha o en la air fryer (puede ser empanada). ${PATATAS}`,
  'n-fajitas': 'Mezcla el pollo en tiras con el aceite y las especias y hazlo hasta que no quede rosa. Rellena las tortitas con el pollo, el queso y el tomate, y pásalas por la air fryer a 180 °C 3-4 minutos.',
  'n-pizza': 'Sobre cada tortilla: tomate, mozzarella y taquitos. Air fryer a 180 °C 5-7 minutos, de una en una.',
};

// Semana tipo: [día, comida, cena]
export const WEEK = [
  ['Lunes', 'c-lentejas', 'n-tortilla'],
  ['Martes', 'c-pollo', 'n-merluza'],
  ['Miércoles', 'c-macarrones', 'n-mixto'],
  ['Jueves', 'c-garbanzos', 'n-fajitas'],
  ['Viernes', 'c-salmon', 'n-hamburguesa'],
  ['Sábado', 'c-cubana', 'n-pizza'],
  ['Domingo', 'c-libre', 'n-patatas'],
];

export const amounts = (ingredients) => ingredients.map((i) => i.text).join(' · ');

export const RULES = [
  'Legumbres al menos 2 veces por semana: aportan fibra.',
  'Pescado 2 veces por semana.',
  'Ñoquis, como mucho 1 vez por semana.',
  'Agua como bebida. Pan integral si te vale.',
  'Un capricho el fin de semana no estropea nada.',
];

export const MEASURES = [
  ['Un puño', 'hidratos: arroz, pasta, patata'],
  ['Una palma', 'carne o pescado'],
  ['Un puñado', 'frutos secos'],
];
