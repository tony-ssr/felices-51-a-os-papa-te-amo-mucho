import type { ChibiStickerData } from '../types';

export const DAD_PROFILE = {
  fullName: 'Antony Nativel Salcedo Chávez',
  birthDate: '11 de diciembre de 1975',
  birthdayDate: '11 de diciembre de 2026',
  age: 51,
  birthYear: 1975,
  targetYear: 2026,
  origin: 'Sur de Nariño, Colombia',
  author: 'Antony Stiven Salcedo Rodríguez',
};

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  tag: string;
  note: string;
  cardBg: string;
  tapeColor: string;
  kind: 'human' | 'pet';
  photoThumb: string;
  photoFull: string;
}

export const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: 'papa',
    name: 'Tú, mi papá Antony',
    role: 'Mi viejo, mi amigo y mi héroe',
    tag: 'El rey de la casa · 51 años',
    note: 'Naciste en el campo en 1975 y aprendiste a trabajar desde niño con las manos limpias. Solo pudiste estudiar hasta la primaria, pero tienes una mente tan despierta y recta que nos has dado ejemplo de vida todos los días.',
    cardBg: 'bg-[#FFF5CC]',
    tapeColor: 'bg-[#FFE07D]/85',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/64-cumpleanos-50-papa-partiendo-torta-mirando.webp',
    photoFull: 'media/fotos/full/64-cumpleanos-50-papa-partiendo-torta-mirando.webp',
  },
  {
    id: 'mama',
    name: 'Mi mamá Maricel',
    role: 'Tu compañera de camino',
    tag: 'El corazón de nuestro hogar',
    note: 'Siempre caminando contigo en la finca, en la cocina, en los paseos al río y en los días duros. Me llena de alegría verte abrazarla y reírte con ella como el primer día.',
    cardBg: 'bg-[#FFF0F3]',
    tapeColor: 'bg-[#FAD0D8]/85',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/59-cumpleanos-50-beso-maricel-a-papa.webp',
    photoFull: 'media/fotos/full/59-cumpleanos-50-beso-maricel-a-papa.webp',
  },
  {
    id: 'sara',
    name: 'Mi hermana Sara Sofía',
    role: 'Tu consentida y la alegría de la casa',
    tag: 'Hija menor',
    note: 'Desde su Primera Comunión y sus quince años hasta su grado en 2025, siempre has estado en primera fila viéndola crecer con el pecho hinchado de orgullo.',
    cardBg: 'bg-[#F5F0FF]',
    tapeColor: 'bg-[#DDD6FE]/85',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/56-cumpleanos-50-abrazo-papa-y-sara.webp',
    photoFull: 'media/fotos/full/56-cumpleanos-50-abrazo-papa-y-sara.webp',
  },
  {
    id: 'antony-jr',
    name: 'Yo, tu hijo Antony Stiven',
    role: 'Tu aprendiz y admirador número uno',
    tag: 'Autor de este regalo',
    note: 'Aunque a veces soy terco o de genio fuerte y me cuesta decir lo que siento, cada paso bueno que doy y hasta mi título universitario llevan tu sudor y tu ejemplo.',
    cardBg: 'bg-[#EFF8FF]',
    tapeColor: 'bg-[#BAE6FD]/85',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/57-cumpleanos-50-papa-y-antony-junior.webp',
    photoFull: 'media/fotos/full/57-cumpleanos-50-papa-y-antony-junior.webp',
  },
  {
    id: 'abuela-elba',
    name: 'Mi abuela Elba',
    role: 'Nuestra raíz mayor',
    tag: 'Sabiduría del campo',
    note: 'Ver cómo cuidas a mi abuela en su casa del campo, en la cocina de barro y en cada celebración nuestra me ha enseñado lo que significa querer de verdad a la familia.',
    cardBg: 'bg-[#EDF9F1]',
    tapeColor: 'bg-[#BBF7D0]/85',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp',
    photoFull: 'media/fotos/full/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp',
  },
  {
    id: 'blue',
    name: 'Nuestro viejo Blue',
    role: 'El gato amarillo veterano',
    tag: 'Dueño de tus siestas',
    note: 'Nuestro gato mayor de pelaje amarillo se acomoda en tu pecho como si supiera que ahí está seguro. Hasta los animales sienten la nobleza de tu corazón.',
    cardBg: 'bg-[#FFF5CC]',
    tapeColor: 'bg-[#FDE68A]/85',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/23-papa-descansando-con-gato-blue.webp',
    photoFull: 'media/fotos/full/23-papa-descansando-con-gato-blue.webp',
  },
  {
    id: 'rafa',
    name: 'Nuestro perro Rafa',
    role: 'El guardián más juguetón',
    tag: 'Siempre en las fiestas',
    note: 'Siempre moviendo la cola en el patio, sentado en su propia silla en los cumpleaños de Sara o dejándose cargar patas arriba cuando celebramos en casa.',
    cardBg: 'bg-[#FFF5EC]',
    tapeColor: 'bg-[#FED7AA]/85',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/38-cumpleanos-11-sara-familia-y-rafa-2020.webp',
    photoFull: 'media/fotos/full/38-cumpleanos-11-sara-familia-y-rafa-2020.webp',
  },
  {
    id: 'luna-aurora-gary',
    name: 'Luna, mi Aurora y el recuerdo de Gary',
    role: 'Nuestra manada completa',
    tag: 'Familia de cuatro patas',
    note: 'Nuestra perrita Luna cuidando la casa, mi gatita chiquita Aurora igual de amarilla que Blue (que seguro es el papá) y el recuerdo bonito de Gary jugando en nuestro patio.',
    cardBg: 'bg-[#EDF9F1]',
    tapeColor: 'bg-[#A7F3D0]/85',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/11-papa-en-el-pasto-con-perros.webp',
    photoFull: 'media/fotos/full/11-papa-en-el-pasto-con-perros.webp',
  },
];

export interface TimelineChapter {
  step: number;
  badge: string;
  title: string;
  body: string;
  quote: string;
  quoteAuthor: string;
  cardBg: string;
  sticker: string;
  stickerAlt: string;
}

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    step: 1,
    badge: '1975 · Sur de Nariño',
    title: 'Raíces firmes en el campo',
    body: 'Naciste en la tierra verde del Sur de Nariño y desde niño te tocó trabajar duro. Solo pudiste estudiar hasta la primaria, pero aprendiste a leer la vida con una claridad y una inteligencia que admiro todos los días.',
    quote: 'Conocerte desde tus raíces me hace sentir más afortunado que nunca de ser tu hijo.',
    quoteAuthor: 'Antony Stiven',
    cardBg: 'bg-[#EDF9F1]',
    sticker: 'media/chibis/sticker-sol-montanas-narino.webp',
    stickerAlt: 'Sol alegre sobre montañas verdes del Sur de Nariño',
  },
  {
    step: 2,
    badge: 'Tus valores intactos',
    title: 'Ni te dejas pisotear, ni miras por encima',
    body: 'Me has enseñado con el ejemplo que el respeto se gana obrando recto. Nunca has dejado que nadie pase por encima de tu dignidad y jamás te he visto creerte más que otra persona.',
    quote: 'Ojalá algún día yo alcance a ser siquiera la mitad del hombre que eres tú, viejo.',
    quoteAuthor: 'Tu hijo',
    cardBg: 'bg-[#FFF5CC]',
    sticker: 'media/chibis/sticker-taza-cafe-sombrero.webp',
    stickerAlt: 'Taza de café sonriente con sombrero vueltiao',
  },
  {
    step: 3,
    badge: 'Infancia y mimos',
    title: 'Un padre presente y cariñoso',
    body: 'Muchos crecen con papás fríos o lejanos. Yo tengo el orgullo de contar que me consentiste, me diste mimos, me llevaste en hombros y siempre tuviste tiempo para escucharme como un amigo.',
    quote: 'Fuiste mi héroe de niño y hoy que estoy grande lo sigues siendo todavía más.',
    quoteAuthor: 'Antony Jr.',
    cardBg: 'bg-[#FFF0F3]',
    sticker: 'media/chibis/chibi-papa-e-hijo-abrazo.webp',
    stickerAlt: 'Chibi de papá Antony abrazando a Antony Jr.',
  },
  {
    step: 4,
    badge: 'Nuestro hogar en pie',
    title: 'Mamá, Sara, la abuela y nuestros peluditos',
    body: 'Contigo aprendimos a cuidar lo sencillo: el almuerzo caliente, las risas en la cocina de mi abuela Elba, los juegos de Rafa, las siestas de Blue, la llegada de Aurora y el recuerdo de Gary.',
    quote: 'En nuestra casa hasta los animales saben que contigo siempre hay paz.',
    quoteAuthor: 'Familia Salcedo Rodríguez',
    cardBg: 'bg-[#F5F0FF]',
    sticker: 'media/chibis/chibi-mascotas-familia.webp',
    stickerAlt: 'Chibi de Blue, Rafa, Luna y Aurora',
  },
  {
    step: 5,
    badge: '2025 y 2026 · Grandes logros',
    title: 'De tus 50 años y Atacames hasta mi graduación',
    body: 'Celebramos tus 50 en casa, nos fuimos de vacaciones a Atacames en enero, vimos graduarse a Sara del colegio y en mayo me cargaste en brazos ya graduado como Ingeniero de Sistemas.',
    quote: 'Mi título universitario lleva tu nombre en cada página, papá.',
    quoteAuthor: 'Tu ingeniero graduado',
    cardBg: 'bg-[#EFF8FF]',
    sticker: 'media/chibis/sticker-rama-cafe-colibri.webp',
    stickerAlt: 'Colibrí tierno junto a rama de café con granos rojos',
  },
  {
    step: 6,
    badge: '11 de diciembre de 2026',
    title: '¡Felices 51 años, papá!',
    body: 'Hoy celebramos tu vida a lo grande. Le pido a Dios y al universo que me alcancen los años para devolverte con creces aunque sea una parte de todo lo que me has regalado.',
    quote: 'Feliz cumpleaños al mejor hombre del mundo. Te amo con toda el alma.',
    quoteAuthor: 'Antony Stiven',
    cardBg: 'bg-[#FFF5EC]',
    sticker: 'media/chibis/sticker-torta-51-globos.webp',
    stickerAlt: 'Torta festiva con vela 51 y globos de colores',
  },
];

export const DIVIDER_PHRASES: { sticker: string; text: string }[][] = [
  [
    { sticker: 'media/chibis/sticker-taza-cafe-sombrero.webp', text: 'Un buen tinto nariñense contigo al amanecer' },
    { sticker: 'media/chibis/sticker-sol-montanas-narino.webp', text: '51 años sembrando ejemplo desde 1975' },
    { sticker: 'media/chibis/chibi-papa-cafetero.webp', text: 'Orgullo de ser hijo de un hombre trabajador' },
    { sticker: 'media/chibis/sticker-rama-cafe-colibri.webp', text: 'Naturaleza viva del Sur de Nariño' },
  ],
  [
    { sticker: 'media/chibis/chibi-familia-celebracion.webp', text: 'Mi mamá, Sara y yo celebrando tu vida' },
    { sticker: 'media/chibis/chibi-mascotas-familia.webp', text: 'Blue, Rafa, Luna y mi pequeña Aurora' },
    { sticker: 'media/chibis/chibi-mama-y-sara-saludando.webp', text: 'Gracias por cuidar nuestra casa con amor' },
    { sticker: 'media/chibis/chibi-papa-e-hijo-abrazo.webp', text: 'Mi papá, mi amigo y mi héroe de verdad' },
  ],
  [
    { sticker: 'media/chibis/sticker-torta-51-globos.webp', text: '¡Felices 51 años, papá Antony!' },
    { sticker: 'media/chibis/sticker-rama-cafe-colibri.webp', text: '97 recuerdos reales guardados para ti' },
    { sticker: 'media/chibis/sticker-sol-montanas-narino.webp', text: 'De la finca en Nariño hasta Atacames' },
    { sticker: 'media/chibis/chibi-papa-musica.webp', text: 'Videos, fotos y risas en nuestra casa' },
  ],
  [
    { sticker: 'media/chibis/chibi-papa-e-hijo-abrazo.webp', text: '51 razones por las que te admiro tanto' },
    { sticker: 'media/chibis/sticker-taza-cafe-sombrero.webp', text: 'Ni te dejas pisotear ni te crees más que nadie' },
    { sticker: 'media/chibis/chibi-familia-celebracion.webp', text: 'Ojalá algún día sea la mitad de ti, viejo' },
    { sticker: 'media/chibis/sticker-rama-cafe-colibri.webp', text: 'Gracias por cada abrazo y cada mimo' },
  ],
  [
    { sticker: 'media/chibis/chibi-papa-musica.webp', text: '29 canciones dedicadas solo a ti' },
    { sticker: 'media/chibis/sticker-torta-51-globos.webp', text: 'Sube el volumen, hoy festejamos tus 51' },
    { sticker: 'media/chibis/chibi-papa-cafetero.webp', text: 'Con las portadas reales de cada disco' },
    { sticker: 'media/chibis/sticker-sol-montanas-narino.webp', text: 'Música del alma para el mejor papá' },
  ],
];

export const CHIBI_STICKERS: Record<string, ChibiStickerData> = {
  familia: {
    id: 'familia',
    src: 'media/chibis/chibi-familia-celebracion.webp',
    alt: 'Chibi de nuestra familia celebrando tus 51 años, papá',
    label: 'Nuestra Familia',
    phrases: [
      '¡Felices 51 años, papá Antony!',
      'Mi mamá, Sara y yo te amamos con toda el alma.',
      '¡Hoy partimos torta por el mejor papá del mundo!',
    ],
  },
  papaCafetero: {
    id: 'papaCafetero',
    src: 'media/chibis/chibi-papa-cafetero.webp',
    alt: 'Chibi tuyo con sombrero vueltiao y taza de café nariñense',
    label: 'Papá Cafetero',
    phrases: [
      '¡Un tinto caliente para arrancar este día bonito!',
      'Orgullo del campo sur nariñense y manos limpias.',
      '¡51 años de berraquera, sabiduría y humildad!',
    ],
  },
  abrazo: {
    id: 'abrazo',
    src: 'media/chibis/chibi-papa-e-hijo-abrazo.webp',
    alt: 'Chibi de ti y yo abrazándonos con cariño',
    label: 'Tú y Yo, Papá',
    phrases: [
      'Gracias por ser mi amigo y mi héroe, viejo.',
      'Todo lo bueno que tengo lo aprendí viéndote a ti.',
      '¡Este abrazo vale por todo lo que a veces callo!',
    ],
  },
  mamaSara: {
    id: 'mamaSara',
    src: 'media/chibis/chibi-mama-y-sara-saludando.webp',
    alt: 'Chibi de mi mamá Maricel y mi hermana Sara saludando',
    label: 'Mamá y Sara',
    phrases: [
      '¡Feliz cumple, papá! Hoy te consentimos en grande.',
      'Gracias por cuidarnos siempre con tanta dulzura.',
      'Somos el equipo más feliz contigo en la casa.',
    ],
  },
  mascotas: {
    id: 'mascotas',
    src: 'media/chibis/chibi-mascotas-familia.webp',
    alt: 'Chibi de Blue, Rafa, Luna y Aurora',
    label: 'Blue, Rafa, Luna y Aurora',
    phrases: [
      'Blue dice: ¡Miau, feliz cumple, dueño de mis siestas!',
      'Rafa y Luna baten la cola por el mejor papá.',
      'Mi gatita Aurora te manda un ronroneo chiquito.',
    ],
  },
  papaMusica: {
    id: 'papaMusica',
    src: 'media/chibis/chibi-papa-musica.webp',
    alt: 'Chibi tuyo tocando guitarra entre notas musicales',
    label: 'Serenata 51',
    phrases: [
      '¡Ponle play a Mi Viejo de Piero, papá!',
      'Todas estas 29 canciones tienen dedicatoria mía.',
      '¡Sube el volumen que hoy celebramos tu vida!',
    ],
  },
  solNarino: {
    id: 'solNarino',
    src: 'media/chibis/sticker-sol-montanas-narino.webp',
    alt: 'Sol alegre sobre las montañas verdes del Sur de Nariño',
    label: 'Sol de Nariño',
    phrases: [
      'El sol de las mañanas en nuestro campo.',
      '¡Qué bonito ver brillar tus 51 años!',
      'Cambia la estación arriba para ver caer nuevas hojitas.',
    ],
  },
  colibriCafe: {
    id: 'colibriCafe',
    src: 'media/chibis/sticker-rama-cafe-colibri.webp',
    alt: 'Colibrí junto a rama de cafeto con cerezas rojas',
    label: 'Cafetal Vivo',
    phrases: [
      'Aroma de café recién cogido y flores blancas.',
      'Tierra fértil que te vio crecer desde niño.',
      'Cada grano rojo recuerda tu esfuerzo limpio.',
    ],
  },
  tazaSombrero: {
    id: 'tazaSombrero',
    src: 'media/chibis/sticker-taza-cafe-sombrero.webp',
    alt: 'Taza de café sonriente con sombrero vueltiao',
    label: 'Tinto en Casa',
    phrases: [
      'Nada como sentarnos a tomarnos un tinto juntos.',
      'Sabiduría del campo en cada sorbo caliente.',
      '¡Salud por tus 51 años, papá!',
    ],
  },
  torta51: {
    id: 'torta51',
    src: 'media/chibis/sticker-torta-51-globos.webp',
    alt: 'Torta de cumpleaños con vela 51 y globos de colores',
    label: '¡Felices 51!',
    phrases: [
      '¡Pide un deseo grande antes de soplar el 51!',
      'Ojalá Dios te regale muchos cumpleaños más con nosotros.',
      '¡Que lluevan abrazos y confeti hoy!',
    ],
  },
};
