// El menú, las cantidades y la lista de la compra. El primer texto de cada opción es su código: no lo
// cambies (si lo cambias, los días ya apuntados dejan de reconocerlo).
// Cantidades: peso en crudo, aproximado.

export const PRICES_DATE = '8 de diciembre de 2026';
const M = 'Mercadona';

// Cada línea de la compra: [grupo, unidad ('g', 'ml' o '' por piezas), producto exacto, tienda, precio]
// No cambies el nombre de la izquierda: con él se recuerda lo que tienes marcado.
export const PRODUCTS = {
  'Pan (mejor integral)': ['Pan y cereales', 'g', 'Pan integral de trigo 100% 650 g', M, '1,85 €'],
  'Pan de molde': ['Pan y cereales', 'g', 'Pan de molde 100% integral familiar Hacendado 820 g', M, '1,15 €'],
  'Tortillas de wrap': ['Pan y cereales', '', 'Tortillas de trigo integrales Hacendado 360 g', M, '1,55 €'],
  'Avena': ['Pan y cereales', 'g', 'Copos de avena Brüggen 800 g', M, '1,30 €'],
  'Arroz': ['Pan y cereales', 'g', 'Arroz redondo Hacendado 1 kg', M, '1,15 €'],
  'Macarrones': ['Pan y cereales', 'g', 'Macarrón rayado integral Hacendado 500 g', M, '1,20 €'],
  'Galletas': ['Pan y cereales', 'g', 'Galletas María integral Hacendado 800 g', M, '1,35 €'],
  'Pollo': ['Carne y pescado', 'g', 'Filetes de pechuga de pollo, bandeja de unos 560 g', M, '4,31 €'],
  'Lomo': ['Carne y pescado', 'g', 'Filetes de lomo de cerdo familiar, unos 900 g', M, '5,67 €'],
  'Ternera picada': ['Carne y pescado', 'g', 'Preparado de carne picada de vacuno 500 g', M, '5,50 €'],
  'Jamón': ['Carne y pescado', 'g', 'Jamón serrano Incarlopsa en lonchas 240 g', M, '3,95 €'],
  'Pavo': ['Carne y pescado', 'g', 'Pechuga de pavo 92% Hacendado en lonchas 200 g', M, '2,85 €'],
  'Merluza (congelada sale barata)': ['Carne y pescado', 'g', 'Filetes de merluza del Cabo sin piel Hacendado, unos 600 g', M, '5,15 €'],
  'Salmón': ['Carne y pescado', 'g', 'Medallones de salmón Hacendado 250 g', M, '3,95 €'],
  'Leche': ['Lácteos y huevos', 'ml', 'Leche semidesnatada Hacendado 1 L', M, '0,83 €'],
  'Yogur natural': ['Lácteos y huevos', 'g', 'Yogur natural Hacendado 0% 6 × 125 g', M, '1,05 €'],
  'Queso': ['Lácteos y huevos', 'g', 'Queso en lonchas (producto sin verificar)'],
  'Huevos': ['Lácteos y huevos', '', 'Huevos medianos M, 12 unidades', M, '2,85 €'],
  'Patatas': ['Fruta y verdura', 'g', 'Patatas 3 kg', M, '4,20 €'],
  'Manzanas': ['Fruta y verdura', '', 'Manzanas Golden, unos 1,5 kg', M, '2,70 €'],
  'Lentejas': ['Despensa', 'g', 'Lenteja cocida Hacendado 570 g', M, '0,90 €'],
  'Tomate frito': ['Despensa', 'g', 'Tomate frito sin azúcares añadidos Hacendado 560 g', M, '1,10 €'],
  'Aceite de oliva': ['Despensa', 'g', 'Aceite de oliva virgen extra Hacendado 1 L', M, '4,00 €'],
  'Nueces o cacahuetes': ['Despensa', 'g', 'Nuez natural Hacendado pelada 200 g', M, '2,40 €'],
  'Crema de cacahuete': ['Despensa', 'g', 'Crema de cacahuete 100% Hacendado 500 g', M, '2,65 €'],
  'Cacao puro': ['Despensa', 'g', 'Cacao puro Bellarom 250 g (disponibilidad sin verificar)', 'Lidl'],
  'Miel': ['Despensa', 'g', 'Miel de flores Hacendado 500 g', M, '3,20 €'],
};

// Un ingrediente: línea de la compra, cantidad, cómo se escribe en el menú y medida a ojo (sin pesar).
const q = (product, amount, label, eye = '') => {
  const unit = PRODUCTS[product][1];
  return { product, amount, eye, text: unit ? `${label} ${amount} ${unit}` : `${amount} ${label}` };
};
const PAN = 'Pan (mejor integral)';
const pan = (g) => q(PAN, g, 'pan', { 60: 'tres cuartos de palmo', 80: 'un trozo de un palmo' }[g]);
const aceite = q('Aceite de oliva', 10, 'aceite', '1 cucharada');
const queso = (g) => q('Queso', g, 'queso', { 20: '1 loncha', 30: '1-2 lonchas' }[g]);
const huevos = (n) => q('Huevos', n, n === 1 ? 'huevo' : 'huevos');
const leche = (ml) => q('Leche', ml, 'leche', { 250: '1 vaso', 300: '1 vaso grande' }[ml]);
const avena = (g) => q('Avena', g, 'avena', `${g / 10} cucharadas soperas colmadas`);
const crema = (g) => q('Crema de cacahuete', g, 'crema de cacahuete', { 20: '1 cucharada colmada', 25: '1 cucharada muy colmada' }[g]);
const cacao = q('Cacao puro', 10, 'cacao', '2 cucharaditas colmadas');
const pollo = (g) => q('Pollo', g, 'pollo', { 120: 'un quinto largo de bandeja', 150: 'un cuarto largo de bandeja', 180: 'un tercio de bandeja' }[g]);
const patata = (g) => q('Patatas', g, 'patata', { 150: '1 mediana grande', 200: '1 mediana y media', 250: '2 medianas', 300: '2 medianas y media' }[g]);
const jamon = (g) => q('Jamón', g, 'jamón', { 40: 'un sexto del paquete', 60: 'un cuarto del paquete' }[g]);
const pavo = (g) => q('Pavo', g, 'pavo', { 40: 'un quinto del paquete', 60: 'un tercio del paquete' }[g]);
const tomate = (g, label = 'tomate frito') => q('Tomate frito', g, label, { 30: '1 cucharada sopera', 80: '3 cucharadas soperas' }[g]);
const arroz = q('Arroz', 80, 'arroz', 'medio vaso');

// Opción: [código, nombre, ingredientes, etiqueta]
export const MEALS = [
  { id: 'desayuno', name: 'Desayuno', icon: 'coffee', hint: 'A media mañana vale.', options: [
    ['d-jamon', 'Bocadillo de jamón serrano con tomate frito y aceite', [pan(80), jamon(60), tomate(30, 'tomate'), aceite]],
    ['d-pavo', 'Bocadillo de pavo y queso', [pan(80), pavo(60), queso(30)]],
    ['d-tortilla', 'Bocadillo de tortilla francesa (2 huevos)', [pan(80), huevos(2)]],
    ['d-yogur', 'Yogur natural con avena y un puñado de nueces', [q('Yogur natural', 250, 'yogur', '2 yogures'), avena(40), q('Nueces o cacahuetes', 20, 'nueces', '1 puñado pequeño')]],
    ['d-batido', 'Batido de leche, avena, cacao puro y crema de cacahuete', [leche(300), avena(50), cacao, crema(20)]],
  ] },
  { id: 'comida', name: 'Comida', icon: 'utensils', hint: '2 puños de hidratos y 1 palma y media de proteína.', options: [
    ['c-pollo', 'Arroz con pollo', [arroz, pollo(180), aceite]],
    ['c-macarrones', 'Macarrones con ternera picada y tomate frito', [q('Macarrones', 80, 'macarrones', '1 vaso'), q('Ternera picada', 180, 'ternera', 'un tercio largo de bandeja'), tomate(80), aceite]],
    ['c-lentejas', 'Lentejas con patata y pollo o chorizo (poco)', [q('Lentejas', 250, 'lentejas cocidas', 'medio bote largo'), patata(150), pollo(120), aceite], 'legumbre'],
    ['c-salmon', 'Salmón a la plancha con patatas cocidas o al horno', [q('Salmón', 150, 'salmón', 'algo más de medio paquete'), patata(300), aceite], 'pescado'],
    ['c-lomo', 'Cerdo (lomo) a la plancha con arroz', [arroz, q('Lomo', 180, 'lomo', 'un quinto de bandeja'), aceite]],
  ] },
  { id: 'merienda', name: 'Merienda', icon: 'apple', hint: 'Algo pequeño hasta la cena.', options: [
    ['m-galletas', 'Vaso de leche con cacao y 4 galletas (la opción dulce)', [leche(250), cacao, q('Galletas', 30, 'galletas', '4-5 galletas')]],
    ['m-yogur', 'Yogur con avena y miel', [q('Yogur natural', 250, 'yogur', '2 yogures'), avena(30), q('Miel', 10, 'miel', '1 cucharadita')]],
    ['m-manzana', 'Manzana con crema de cacahuete', [q('Manzanas', 1, 'manzana'), crema(25)]],
    ['m-sandwich', 'Sándwich pequeño de pavo y queso', [pan(60), pavo(40), queso(20)]],
    ['m-frutos', 'Puñado de frutos secos y un vaso de leche', [q('Nueces o cacahuetes', 30, 'frutos secos', '1 puñado generoso'), leche(250)]],
  ] },
  { id: 'cena', name: 'Cena', icon: 'moon', hint: 'Algo con proteína.', options: [
    ['n-tortilla', 'Tortilla francesa con queso y pan', [huevos(3), queso(30), pan(60)]],
    ['n-mixto', 'Sándwich mixto con huevo', [q('Pan de molde', 80, 'pan de molde', '3 rebanadas'), jamon(40), queso(30), huevos(1)]],
    ['n-hamburguesa', 'Hamburguesa casera con pan (patatas al horno si hubo entreno)', [q('Ternera picada', 150, 'ternera', 'algo menos de un tercio de bandeja'), pan(80),
      { ...patata(200), training: true }]],
    ['n-merluza', 'Merluza a la plancha o al horno con patata', [q('Merluza (congelada sale barata)', 200, 'merluza', 'un tercio de bolsa'), patata(250), aceite], 'pescado'],
    ['n-wrap', 'Wrap de pollo, queso y tomate frito', [q('Tortillas de wrap', 2, 'tortillas'), pollo(150), queso(30), tomate(30)]],
  ] },
];

export const amounts = (ingredients) => {
  const fixed = ingredients.filter((i) => !i.training).map((i) => i.text).join(' · ');
  const extra = ingredients.filter((i) => i.training).map((i) => i.text).join(' · ');
  return extra ? `${fixed} (+ ${extra} si hubo entreno)` : fixed;
};

export const RULES = [
  'Legumbres al menos 2 veces por semana: aportan fibra.',
  'Pescado 2 veces por semana.',
  'Agua como bebida. Pan integral si te vale.',
  'Un capricho el fin de semana no estropea nada.',
];

export const MEASURES = [
  ['Un puño', 'hidratos: arroz, pasta, patata'],
  ['Una palma', 'carne o pescado'],
  ['Un puñado', 'frutos secos'],
];
