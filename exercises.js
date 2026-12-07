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
    id: 'squat', name: 'Sentadilla a la silla', muscles: 'Piernas y glúteos',
    target: (p) => `${p.reps} reps`, load: () => 'Peso corporal',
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
    id: 'pushup', name: 'Flexiones en la mesa', muscles: 'Pecho, hombros y tríceps',
    target: (p) => `${p.reps} reps`, load: () => 'Peso corporal',
    steps: [
      'Usa una mesa pesada que no se mueva (mejor apoyada en la pared) o la encimera.',
      'Manos en el borde, algo más abiertas que los hombros. Camina hacia atrás hasta quedar en línea recta de la cabeza a los talones.',
      'Dobla los codos y acerca el pecho al borde, con los codos a unos 45 grados del cuerpo.',
      'Empuja hasta estirar los brazos sin perder la línea recta.',
    ],
    mistakes: ['Hundir la zona lumbar o dejar el culo arriba.', 'Abrir los codos en cruz.', 'Hacer solo medio recorrido o adelantar la cabeza.'],
    breath: 'Coge aire al bajar y suéltalo al empujar.',
    easier: 'Haz las flexiones contra la pared.',
    harder: 'Apoya las manos en una silla firme (más baja) o en un escalón.',
    art: draw({
      label: 'Flexión con las manos apoyadas en una mesa',
      props: '<path d="M124 64H184M132 64V118M176 64V118"/>',
      ghost: head(122, 40) + line('40,118 112,52 104,70 126,63'),
      pose: head(126, 21) + line('40,118 116,34 126,63'),
    }),
  },
  {
    id: 'bridge', name: 'Puente de glúteo', muscles: 'Glúteos, parte de atrás del muslo y zona lumbar',
    target: (p) => `${p.reps} reps`, load: () => 'Peso corporal',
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
    target: (p) => `${p.reps} reps`, load: (p) => `Mochila de unos ${p.kg} kg`,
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
    target: (p) => `${p.reps} por pierna`, load: () => 'Peso corporal',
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
