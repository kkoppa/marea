// Los ejercicios de la rutina y el calentamiento. Puedes cambiar los textos sin tocar nada más.

// ---- Dibujos: "ghost" es la posición de partida (tenue) y "pose" la final ----
const line = (points) => `<polyline points="${points}"/>`;
const head = (x, y) => `<circle cx="${x}" cy="${y}" r="9"/>`;
const draw = ({ props = '', ghost = '', pose, floor = 118, label }) =>
  `<svg class="figure" viewBox="0 0 200 128" role="img" aria-label="${label}">
    <g class="prop"><path d="M14 ${floor}H186"/>${props}</g>
    <g class="ghost">${ghost}</g>
    <g class="body">${pose}</g>
  </svg>`;

export const EXERCISES = [
  {
    id: 'pushup', name: 'Flexiones', muscles: 'Pecho, hombros y tríceps',
    target: (p) => `${p.push} reps`, load: () => 'Peso corporal',
    steps: [
      'Boca abajo, apoya las manos a la altura del pecho, algo más abiertas que los hombros.',
      'Estira las piernas y apóyate en las puntas. Cuerpo recto de la cabeza a los talones.',
      'Baja hasta que el pecho quede a un puño del suelo, con los codos a unos 45 grados del cuerpo.',
      'Empuja hasta estirar los brazos sin perder la línea recta.',
    ],
    mistakes: ['Hundir la zona lumbar o dejar el culo arriba.', 'Abrir los codos en cruz.', 'Hacer solo medio recorrido o adelantar la cabeza.'],
    breath: 'Coge aire al bajar y suéltalo al empujar.',
    easier: 'Apoya las rodillas, o pon las manos en una mesa firme.',
    harder: 'Baja contando 3 y haz una pausa de 1 segundo abajo.',
    art: draw({
      label: 'Flexión en el suelo',
      ghost: head(144, 98) + line('40,114 128,102 110,94 128,116'),
      pose: head(143, 76) + line('40,114 126,84 128,116'),
    }),
  },
  {
    id: 'squat', name: 'Sentadilla a la silla', muscles: 'Piernas y glúteos',
    target: (p) => `${p.squat} reps`, load: () => 'Peso corporal',
    steps: [
      'Pon una silla firme (sin ruedas) contra la pared y colócate de espaldas, a un paso corto.',
      'Pies separados a la anchura de los hombros, puntas un poco hacia fuera.',
      'Lleva la cadera hacia atrás y baja despacio (cuenta 3) hasta rozar el asiento, con los brazos al frente.',
      'Sin dejarte caer, empuja el suelo con todo el pie y sube hasta estirar la cadera.',
    ],
    mistakes: ['Sentarte de golpe o coger impulso.', 'Que las rodillas se metan hacia dentro.', 'Levantar los talones o encorvar la espalda.'],
    breath: 'Coge aire al bajar y suéltalo al subir.',
    easier: 'Pon un cojín en el asiento para bajar menos, o ayúdate apoyando las manos en los muslos.',
    harder: 'Haz una pausa de 2 segundos justo antes de tocar la silla, o abraza la mochila contra el pecho.',
    art: draw({
      label: 'Persona bajando hacia una silla',
      props: '<path d="M48 42V118M48 84H88V118"/>',
      ghost: head(122, 22) + line('118,118 118,90 118,66 120,36 146,44'),
      pose: head(110, 38) + line('118,118 126,90 90,80 104,52 140,56'),
    }),
  },
  {
    id: 'bridge', name: 'Puente de glúteo', muscles: 'Glúteos, parte de atrás del muslo y zona lumbar',
    target: (p) => `${p.bridge} reps`, load: () => 'Peso corporal',
    steps: [
      'Túmbate boca arriba en la esterilla con las rodillas dobladas y los pies apoyados, cerca del culo.',
      'Brazos a los lados, palmas hacia abajo.',
      'Aprieta los glúteos y sube la cadera hasta que hombros, cadera y rodillas formen una línea.',
      'Aguanta 2 segundos arriba y baja despacio.',
    ],
    mistakes: ['Arquear la espalda para subir más.', 'Empujar con las puntas en vez de con los talones.', 'Dejar que las rodillas se abran o se junten.'],
    breath: 'Suelta el aire al subir y cógelo al bajar.',
    easier: 'Sube solo hasta la mitad y sin pausa.',
    harder: 'Apoya la mochila sobre la cadera, o hazlo con una sola pierna.',
    art: draw({
      label: 'Persona tumbada subiendo la cadera',
      floor: 114,
      ghost: line('52,108 96,108 126,78 142,114'),
      pose: head(34, 104) + line('52,108 94,80 130,72 142,114') + line('52,108 86,112'),
    }),
  },
  {
    id: 'row', name: 'Remo con mochila', muscles: 'Espalda y bíceps',
    target: (p) => `${p.row} reps`, load: (p) => `Mochila de unos ${p.kg} kg`,
    steps: [
      'Mete botellas de agua en la mochila: cada litro pesa 1 kg. Cierra bien las cremalleras.',
      'Cógela por el asa de arriba (o por los tirantes) con las dos manos.',
      'Dobla un poco las rodillas e inclina el tronco hacia delante con la espalda recta.',
      'Lleva la mochila hacia el ombligo, juntando las escápulas, y bájala despacio.',
    ],
    mistakes: ['Redondear la espalda.', 'Dar tirones levantando el tronco.', 'Encoger los hombros hacia las orejas.'],
    breath: 'Suelta el aire al tirar y cógelo al bajar.',
    easier: 'Quita una o dos botellas, o hazlo con una mano apoyando la otra en la mesa.',
    harder: 'Aguanta 2 segundos arriba y baja contando 3, o añade una botella.',
    art: draw({
      label: 'Persona inclinada tirando de una mochila',
      ghost: line('112,52 122,86') + '<rect x="110" y="88" width="24" height="24" rx="7"/>',
      pose: head(130, 42) + line('76,118 86,92 66,70 112,52 92,42 114,68') + '<rect x="104" y="68" width="24" height="24" rx="7"/>',
    }),
  },
  {
    id: 'plank', name: 'Plancha', muscles: 'Abdomen y zona media',
    target: (p) => `${p.plank} s`, load: () => 'Peso corporal', timed: true,
    steps: [
      'En la esterilla, apoya los antebrazos con los codos justo debajo de los hombros.',
      'Estira las piernas y apóyate sobre las puntas de los pies.',
      'Aprieta abdomen y glúteos: cuerpo recto de la cabeza a los talones.',
      'Mira al suelo y aguanta el tiempo marcado.',
    ],
    mistakes: ['Dejar caer la cadera (carga la zona lumbar).', 'Subir demasiado el culo.', 'Aguantar la respiración.'],
    breath: 'Respira corto y continuo todo el tiempo, sin bloquear el aire.',
    easier: 'Apoya las rodillas en el suelo.',
    harder: 'Levanta un pie unos centímetros, alternando a mitad de tiempo.',
    art: draw({
      label: 'Plancha apoyada en los antebrazos',
      floor: 116,
      pose: head(148, 78) + line('36,114 44,106 132,86 132,112 156,112'),
    }),
  },
  {
    id: 'lunge', name: 'Zancadas estáticas', muscles: 'Piernas y glúteos, y equilibrio',
    target: (p) => `${p.lunge} por pierna`, load: () => 'Peso corporal',
    steps: [
      'Da un paso largo: un pie delante y el otro detrás, con el talón de atrás levantado.',
      'Mantén los pies a la anchura de la cadera, como sobre dos raíles.',
      'Baja en vertical hasta que la rodilla de atrás quede cerca del suelo.',
      'Sube sin mover los pies. Al acabar las repeticiones, cambia de pierna.',
    ],
    mistakes: ['Poner un pie justo detrás del otro (pierdes el equilibrio).', 'Que la rodilla de delante se vaya hacia dentro.', 'Echar el tronco muy hacia delante.'],
    breath: 'Coge aire al bajar y suéltalo al subir.',
    easier: 'Agárrate a una silla o a la pared y baja menos.',
    harder: 'Ponte la mochila a la espalda.',
    art: draw({
      label: 'Zancada con un pie delante y otro detrás',
      ghost: head(102, 20) + line('62,118 80,92 102,66 102,36') + line('102,66 120,92 136,118'),
      pose: head(106, 36) + line('60,118 88,110 106,86 106,52') + line('106,86 138,88 138,118'),
    }),
  },
  {
    id: 'birddog', name: 'Bird-dog (perro-pájaro)', muscles: 'Zona media, espalda baja y glúteos',
    target: (p) => `${p.birddog} por lado`, load: () => 'Peso corporal',
    steps: [
      'Ponte a cuatro patas en la esterilla: manos bajo los hombros y rodillas bajo las caderas.',
      'Aprieta suavemente el abdomen y deja la espalda plana, mirando al suelo.',
      'Estira a la vez el brazo derecho hacia delante y la pierna izquierda hacia atrás, hasta la altura del tronco.',
      'Aguanta 2 segundos, vuelve despacio y cambia de lado. Una vez con cada lado es una repetición por lado.',
    ],
    mistakes: ['Arquear la zona lumbar por subir demasiado la pierna.', 'Girar la cadera hacia un lado.', 'Ir con prisa o balancearte.'],
    breath: 'Suelta el aire al estirar y cógelo al volver.',
    easier: 'Estira solo la pierna, o solo el brazo.',
    harder: 'Aguanta 5 segundos, o junta codo y rodilla bajo el cuerpo antes de volver a estirar.',
    art: draw({
      label: 'A cuatro patas estirando un brazo y la pierna contraria',
      ghost: line('124,80 128,115') + line('78,86 80,115 56,115'),
      pose: head(140, 72) + line('34,76 78,86 124,80 170,70') + line('78,86 88,115 66,115') + line('124,80 118,115'),
    }),
  },
];

export const WARMUP = [
  { name: 'Marcha en el sitio', seconds: 90, text: 'Empieza muy suave, moviendo los brazos. Respira por la nariz si puedes.' },
  { name: 'Círculos de hombros y brazos', seconds: 45, text: 'Círculos pequeños que van creciendo, hacia delante y hacia atrás.' },
  { name: 'Círculos de cadera', seconds: 45, text: 'Manos en la cintura, cinco o seis vueltas hacia cada lado.' },
  { name: 'Talones al glúteo', seconds: 60, text: 'Caminando en el sitio, lleva el talón hacia atrás. Ritmo cómodo.' },
  { name: 'Rodillas arriba', seconds: 60, text: 'Sube las rodillas sin saltar. Deberías poder hablar en frases enteras.' },
  { name: 'Medias sentadillas', seconds: 45, text: 'Baja solo hasta la mitad, despacio.' },
  { name: 'Flexiones en la pared', seconds: 45, text: 'Suaves, para despertar hombros y pecho.' },
];

// Bloque de resistencia: tandas de 30 s rápidos y 30 s suaves.
export const cardioSteps = (times) => Array.from({ length: times }, (_, i) => [
  { name: `Rápido (${i + 1} de ${times})`, seconds: 30, text: 'Marcha rápida en el sitio, subiendo rodillas y moviendo los brazos.' },
  { name: `Suave (${i + 1} de ${times})`, seconds: 30, text: 'Camina despacio en el sitio y recupera el aire.' },
]).flat();

const bothSides = (name, text) => ['derecha', 'izquierda'].map((side) => ({ name: `${name}: ${side}`, seconds: 30, text }));
export const STRETCHES = [
  ...bothSides('Isquios sentado', 'Sentado, estira una pierna y dobla la otra. Inclínate desde la cadera con la espalda larga, sin rebotes.'),
  ...bothSides('Flexor de cadera', 'Una rodilla en la esterilla y el otro pie delante. Mete la pelvis y avanza un poco.'),
  ...bothSides('Gemelo', 'Manos en la pared, una pierna atrás y estirada, con el talón pegado al suelo.'),
  ...bothSides('Pecho', 'Apoya el antebrazo en el marco de una puerta y gira el cuerpo hacia el otro lado.'),
  // sin lados: se repite 2 veces
  ...[1, 2].map((n) => ({ name: `Postura del niño: ${n} de 2`, seconds: 30, text: 'De rodillas, siéntate sobre los talones y estira los brazos hacia delante en el suelo. Se nota en la espalda baja.' })),
];

// Prueba física (cada 6 semanas). Los resultados se guardan en tus datos, nunca aquí.
// [código, nombre, ayuda, opciones]
export const TEST_FIELDS = [
  ['pushups', 'Flexiones', 'Seguidas, con buena técnica'],
  ['squats', 'Sentadillas', 'En 1 minuto'],
  ['plank', 'Plancha', 'Segundos aguantando'],
  ['bridge', 'Puente de glúteo', 'En 1 minuto'],
  ['lunges', 'Zancadas', 'Por pierna'],
  ['superman', 'Superman', 'Segundos aguantando'],
  ['endurance', 'Resistencia 2 minutos', '', ['Completada', 'No completada']],
  ['flex', 'Flexibilidad', 'De pie, hasta dónde llegan las manos'],
];
export const TEST_EVERY_DAYS = 42;
