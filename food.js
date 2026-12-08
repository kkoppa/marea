// El menú, las cantidades y la lista de la compra. El primer texto de cada opción es su código: no lo
// cambies (si lo cambias, los días ya apuntados dejan de reconocerlo).
// Cantidades: peso en crudo, aproximado.

// Producto de la compra -> [grupo, unidad ('g', 'ml' o '' si se cuenta por piezas)]
export const PRODUCTS = {
  'Pan (mejor integral)': ['Pan y cereales', 'g'],
  'Tortillas de wrap': ['Pan y cereales', ''],
  'Avena': ['Pan y cereales', 'g'],
  'Arroz': ['Pan y cereales', 'g'],
  'Macarrones': ['Pan y cereales', 'g'],
  'Galletas': ['Pan y cereales', 'g'],
  'Pollo': ['Carne y pescado', 'g'],
  'Lomo': ['Carne y pescado', 'g'],
  'Ternera picada': ['Carne y pescado', 'g'],
  'Jamón': ['Carne y pescado', 'g'],
  'Pavo': ['Carne y pescado', 'g'],
  'Merluza (congelada sale barata)': ['Carne y pescado', 'g'],
  'Salmón': ['Carne y pescado', 'g'],
  'Leche': ['Lácteos y huevos', 'ml'],
  'Yogur natural': ['Lácteos y huevos', 'g'],
  'Queso': ['Lácteos y huevos', 'g'],
  'Huevos': ['Lácteos y huevos', ''],
  'Patatas': ['Fruta y verdura', 'g'],
  'Manzanas': ['Fruta y verdura', ''],
  'Lentejas': ['Despensa', 'g'],
  'Tomate frito': ['Despensa', 'g'],
  'Aceite de oliva': ['Despensa', 'g'],
  'Nueces o cacahuetes': ['Despensa', 'g'],
  'Crema de cacahuete': ['Despensa', 'g'],
  'Cacao puro': ['Despensa', 'g'],
  'Miel': ['Despensa', 'g'],
};

// Un ingrediente: producto de la compra, cantidad y cómo se escribe en el menú.
const q = (product, amount, label) => {
  const unit = PRODUCTS[product][1];
  return { product, amount, text: unit ? `${label} ${amount} ${unit}` : `${amount} ${label}` };
};
const PAN = 'Pan (mejor integral)';
const pan = (g) => q(PAN, g, 'pan');
const aceite = q('Aceite de oliva', 10, 'aceite');
const queso = (g) => q('Queso', g, 'queso');
const huevos = (n) => q('Huevos', n, n === 1 ? 'huevo' : 'huevos');
const leche = (ml) => q('Leche', ml, 'leche');
const avena = (g) => q('Avena', g, 'avena');
const crema = (g) => q('Crema de cacahuete', g, 'crema de cacahuete');
const cacao = q('Cacao puro', 10, 'cacao');

// Opción: [código, nombre, ingredientes, etiqueta]
export const MEALS = [
  { id: 'desayuno', name: 'Desayuno', icon: 'coffee', hint: 'A media mañana vale.', options: [
    ['d-jamon', 'Bocadillo de jamón serrano con tomate frito y aceite', [pan(100), q('Jamón', 60, 'jamón'), q('Tomate frito', 30, 'tomate'), aceite]],
    ['d-pavo', 'Bocadillo de pavo y queso', [pan(100), q('Pavo', 60, 'pavo'), queso(30)]],
    ['d-tortilla', 'Bocadillo de tortilla francesa (2 huevos)', [pan(100), huevos(2)]],
    ['d-yogur', 'Yogur natural con avena y un puñado de nueces', [q('Yogur natural', 250, '2 yogures,'), avena(40), q('Nueces o cacahuetes', 20, 'nueces')]],
    ['d-batido', 'Batido de leche, avena, cacao puro y crema de cacahuete', [leche(300), avena(50), cacao, crema(20)]],
  ] },
  { id: 'comida', name: 'Comida', icon: 'utensils', hint: '2 puños de hidratos y 1 palma y media de proteína.', options: [
    ['c-pollo', 'Arroz con pollo', [q('Arroz', 100, 'arroz'), q('Pollo', 200, 'pollo'), aceite]],
    ['c-macarrones', 'Macarrones con ternera picada y tomate frito', [q('Macarrones', 100, 'macarrones'), q('Ternera picada', 180, 'ternera'), q('Tomate frito', 80, 'tomate frito'), aceite]],
    ['c-lentejas', 'Lentejas con patata y pollo o chorizo (poco)', [q('Lentejas', 90, 'lentejas'), q('Patatas', 150, 'patata'), q('Pollo', 120, 'pollo'), aceite], 'legumbre'],
    ['c-salmon', 'Salmón a la plancha con patatas cocidas o al horno', [q('Salmón', 180, 'salmón'), q('Patatas', 350, 'patata'), aceite], 'pescado'],
    ['c-lomo', 'Cerdo (lomo) a la plancha con arroz', [q('Arroz', 100, 'arroz'), q('Lomo', 200, 'lomo'), aceite]],
  ] },
  { id: 'merienda', name: 'Merienda', icon: 'apple', hint: 'Algo pequeño hasta la cena.', options: [
    ['m-galletas', 'Vaso de leche con cacao y 4 galletas (la opción dulce)', [leche(250), cacao, q('Galletas', 30, '4 galletas,')]],
    ['m-yogur', 'Yogur con avena y miel', [q('Yogur natural', 250, 'yogur'), avena(30), q('Miel', 10, 'miel')]],
    ['m-manzana', 'Manzana con crema de cacahuete', [q('Manzanas', 1, 'manzana'), crema(25)]],
    ['m-sandwich', 'Sándwich pequeño de pavo y queso', [pan(60), q('Pavo', 40, 'pavo'), queso(20)]],
    ['m-frutos', 'Puñado de frutos secos y un vaso de leche', [q('Nueces o cacahuetes', 30, 'frutos secos'), leche(250)]],
  ] },
  { id: 'cena', name: 'Cena', icon: 'moon', hint: 'Algo con proteína.', options: [
    ['n-tortilla', 'Tortilla francesa con queso y pan', [huevos(3), queso(30), pan(60)]],
    ['n-mixto', 'Sándwich mixto con huevo', [q(PAN, 80, 'pan de molde'), q('Jamón', 40, 'jamón'), queso(30), huevos(1)]],
    ['n-hamburguesa', 'Hamburguesa casera con pan (patatas al horno si hubo entreno)', [q('Ternera picada', 150, 'ternera'), pan(80),
      { ...q('Patatas', 200, 'patata'), training: true }]],
    ['n-merluza', 'Merluza a la plancha o al horno con patata', [q('Merluza (congelada sale barata)', 200, 'merluza'), q('Patatas', 250, 'patata'), aceite], 'pescado'],
    ['n-wrap', 'Wrap de pollo, queso y tomate frito', [q('Tortillas de wrap', 2, 'tortillas'), q('Pollo', 150, 'pollo'), queso(30), q('Tomate frito', 30, 'tomate frito')]],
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
