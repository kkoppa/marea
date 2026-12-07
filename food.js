// El menú y la lista de la compra. El primer texto de cada opción es su código: no lo cambies
// (si lo cambias, los días ya apuntados dejan de reconocerlo).

export const MEALS = [
  { id: 'desayuno', name: 'Desayuno', icon: 'coffee', hint: 'A media mañana vale.', options: [
    ['d-jamon', 'Bocadillo de jamón serrano con tomate frito y aceite'],
    ['d-pavo', 'Bocadillo de pavo y queso'],
    ['d-tortilla', 'Bocadillo de tortilla francesa (2 huevos)'],
    ['d-yogur', 'Yogur natural con avena y un puñado de nueces'],
    ['d-batido', 'Batido de leche, avena, cacao puro y crema de cacahuete'],
  ] },
  { id: 'comida', name: 'Comida', icon: 'utensils', hint: '2 puños de hidratos y 1 palma y media de proteína.', options: [
    ['c-pollo', 'Arroz con pollo'],
    ['c-macarrones', 'Macarrones con ternera picada y tomate frito'],
    ['c-lentejas', 'Lentejas con patata y pollo o chorizo (poco)', 'legumbre'],
    ['c-salmon', 'Salmón a la plancha con patatas cocidas o al horno', 'pescado'],
    ['c-lomo', 'Cerdo (lomo) a la plancha con arroz'],
  ] },
  { id: 'merienda', name: 'Merienda', icon: 'apple', hint: 'Algo pequeño hasta la cena.', options: [
    ['m-galletas', 'Vaso de leche con cacao y 4 galletas (la opción dulce)'],
    ['m-yogur', 'Yogur con avena y miel'],
    ['m-manzana', 'Manzana con crema de cacahuete'],
    ['m-sandwich', 'Sándwich pequeño de pavo y queso'],
    ['m-frutos', 'Puñado de frutos secos y un vaso de leche'],
  ] },
  { id: 'cena', name: 'Cena', icon: 'moon', hint: 'Algo con proteína.', options: [
    ['n-tortilla', 'Tortilla francesa con queso y pan'],
    ['n-mixto', 'Sándwich mixto con huevo'],
    ['n-hamburguesa', 'Hamburguesa casera con pan (patatas al horno si hubo entreno)'],
    ['n-merluza', 'Merluza a la plancha o al horno con patata', 'pescado'],
    ['n-wrap', 'Wrap de pollo, queso y tomate frito'],
  ] },
];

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

export const SHOPPING = [
  ['Pan y cereales', ['Pan (mejor integral)', 'Tortillas de wrap', 'Avena', 'Arroz', 'Macarrones', 'Galletas']],
  ['Carne y pescado', ['Pollo', 'Lomo', 'Ternera picada', 'Jamón', 'Pavo', 'Merluza (congelada sale barata)', 'Salmón']],
  ['Lácteos y huevos', ['Leche', 'Yogur natural', 'Queso', 'Huevos']],
  ['Fruta y verdura', ['Patatas', 'Manzanas']],
  ['Despensa', ['Lentejas', 'Tomate frito', 'Aceite de oliva', 'Nueces o cacahuetes', 'Crema de cacahuete', 'Cacao puro', 'Miel']],
];
