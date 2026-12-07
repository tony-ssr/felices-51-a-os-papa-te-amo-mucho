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
  accent: string;
  kind: 'human' | 'pet';
  photoThumb: string;
}

export const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: 'papa',
    name: 'Antony Nativel Salcedo Chávez',
    role: 'Papá, amigo y ejemplo de vida',
    tag: 'El cumpleañero · 51 años',
    note: 'Nació en el campo en 1975 y aprendió a trabajar desde niño con las manos limpias. Solo cursó hasta la primaria, aunque tiene más sabiduría, criterio y lectura de la vida que muchos con títulos.',
    accent: 'from-amber-400/25 to-emerald-500/20 border-amber-300/40',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/64-cumpleanos-50-papa-partiendo-torta-mirando.webp',
  },
  {
    id: 'mama',
    name: 'Maricel Rodríguez Gómez',
    role: 'Mamá y compañera de camino',
    tag: 'El corazón de la casa',
    note: 'Siempre al lado de papá en el campo, en la cocina, en los paseos al río y en los días duros. La sonrisa tranquila que sostiene nuestro hogar.',
    accent: 'from-rose-400/25 to-amber-300/20 border-rose-300/40',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/59-cumpleanos-50-beso-maricel-a-papa.webp',
  },
  {
    id: 'sara',
    name: 'Sara Sofía Salcedo Rodríguez',
    role: 'Hija · La alegría de la casa',
    tag: 'Hermana menor',
    note: 'De su Primera Comunión y sus quince años al grado de bachiller en 2025, papá siempre ha estado ahí, firme en la primera fila, con el pecho lleno de orgullo.',
    accent: 'from-pink-400/25 to-orange-300/20 border-pink-300/40',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/56-cumpleanos-50-abrazo-papa-y-sara.webp',
  },
  {
    id: 'antony-jr',
    name: 'Antony Stiven Salcedo Rodríguez',
    role: 'Hijo · Autor de este regalo',
    tag: 'Ingeniero y eterno aprendiz',
    note: 'Aunque a veces sea terco o me cueste decir las cosas de frente, todo lo bueno que he logrado, incluido mi título universitario, lleva el sudor y el ejemplo de mi papá.',
    accent: 'from-sky-400/25 to-emerald-400/20 border-sky-300/40',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/57-cumpleanos-50-papa-y-antony-junior.webp',
  },
  {
    id: 'abuela-elba',
    name: 'Abuela Elba',
    role: 'Abuela querida · Raíz mayor',
    tag: 'Sabiduría del campo',
    note: 'Presente en las visitas a la finca, en la cocina tradicional de barro y en cada fecha grande de nuestra familia, desde los quince años hasta las graduaciones.',
    accent: 'from-emerald-400/25 to-lime-400/20 border-emerald-300/40',
    kind: 'human',
    photoThumb: 'media/fotos/thumbs/85-graduacion-antony-jr-con-papa-y-abuela-elba.webp',
  },
  {
    id: 'blue',
    name: 'Blue',
    role: 'El gato amarillo veterano',
    tag: 'Compañero de siestas',
    note: 'El gato mayor de la casa, amarillo dorado y tranquilo, que se acomoda en el pecho de papá como si fuera su lugar favorito del mundo.',
    accent: 'from-amber-400/30 to-yellow-500/20 border-amber-300/50',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/23-papa-descansando-con-gato-blue.webp',
  },
  {
    id: 'rafa',
    name: 'Rafa',
    role: 'Nuestro perro dorado',
    tag: 'Guardián juguetón',
    note: 'Siempre moviendo la cola en el patio, sentado en su propia silla durante los cumpleaños o dejándose cargar patas arriba en las fotos.',
    accent: 'from-orange-400/25 to-amber-400/20 border-orange-300/40',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/38-cumpleanos-11-sara-familia-y-rafa-2020.webp',
  },
  {
    id: 'luna-aurora-gary',
    name: 'Luna, Aurora y el recuerdo de Gary',
    role: 'La manada completa de la casa',
    tag: 'Familia de cuatro patas',
    note: 'Luna cuidando el corredor, la pequeña Aurora con su pelaje naranja igual al de Blue (que seguro es su papá) y el recuerdo querido de Gary en nuestros videos.',
    accent: 'from-teal-400/25 to-amber-300/20 border-teal-300/40',
    kind: 'pet',
    photoThumb: 'media/fotos/thumbs/11-papa-en-el-pasto-con-perros.webp',
  },
];

export const RURAL_PILLARS = [
  {
    title: 'Manos que no le temen al trabajo',
    detail:
      'Desde niño aprendiste a ganarte el pan bajo el sol y la lluvia de Nariño. Cada callo en tus manos compró nuestra tranquilidad y nuestra educación.',
    badge: 'Campo Sur Nariñense',
  },
  {
    title: 'Sabiduría sin títulos en la pared',
    detail:
      'Llegaste hasta la primaria y aun así tienes una mente despierta, una palabra justa para cada problema y una cultura que nace del respeto y de escuchar la vida.',
    badge: 'Hombre recto y culto',
  },
  {
    title: 'Dignidad intacta, cero arrogancia',
    detail:
      'Nunca te has dejado pisotear por nadie y jamás te has creído más que otra persona. Tratas igual al vecino del campo que al profesional de la ciudad.',
    badge: 'Valores firmes',
  },
  {
    title: 'Amor expresado con hechos y mimos',
    detail:
      'No fuiste un padre frío ni distante. Me consentiste, me cuidaste y me diste abrazos que hoy presumo con orgullo porque sé lo valiosos que son.',
    badge: 'Padre, amigo y héroe',
  },
];

export const DIVIDER_PHRASES: string[][] = [
  [
    '51 años sembrando ejemplo en el Sur de Nariño',
    'De 1975 a 2026 con la frente en alto',
    'Un tinto caliente y una charla con mi viejo',
    'Tu nobleza vale más que cualquier tesoro',
    'Gracias por enseñarme a no rendirme nunca',
  ],
  [
    'Cada foto guarda una risa que nos regalaste',
    'De la finca en Nariño hasta el mar de Atacames',
    'Tres generaciones celebrando tu vida',
    'Contigo hasta los días simples se vuelven fiesta',
  ],
  [
    'Videos reales de tardes felices en casa',
    'Blue, Rafa, Luna, Aurora y el recuerdo de Gary',
    'Momentos sencillos que no se olvidan jamás',
    'Aquí suena la alegría de nuestra familia',
  ],
  [
    'Una carta escrita sin adornos, directo del pecho',
    'Ojalá algún día sea la mitad del hombre que eres',
    'Gracias por tanto cariño y paciencia, papá',
    'Dios te guarde muchos años más a nuestro lado',
  ],
  [
    '29 canciones que hablan por mí cuando me quedo callado',
    'Sube el volumen, viejo, hoy celebramos tu vida',
    'De Piero a Roberto Carlos y Vicente Fernández',
    'Música para el hombre que me dio la vida',
  ],
];

export const CHIBI_STICKERS: Record<string, ChibiStickerData> = {
  familia: {
    id: 'familia',
    src: 'media/chibis/chibi-familia-celebracion.webp',
    alt: 'Chibi de la familia Salcedo Rodríguez celebrando los 51 años de papá',
    label: 'Familia Salcedo',
    phrases: [
      '¡Felices 51 años, papá Antony!',
      'Maricel, Sara y Antony Jr. te amamos un mundo.',
      '¡Que nunca falten la torta ni las risas en la mesa!',
    ],
  },
  papaCafetero: {
    id: 'papaCafetero',
    src: 'media/chibis/chibi-papa-cafetero.webp',
    alt: 'Chibi de papá Antony con sombrero vueltiao y taza de café del sur de Nariño',
    label: 'Papá Cafetero',
    phrases: [
      'Un buen tinto nariñense para arrancar el día.',
      'Orgullo del campo: trabajo honesto y corazón tranquilo.',
      '¡51 años de pura berraquera y humildad!',
    ],
  },
  abrazo: {
    id: 'abrazo',
    src: 'media/chibis/chibi-papa-e-hijo-abrazo.webp',
    alt: 'Chibi de papá Antony abrazando a su hijo Antony Stiven',
    label: 'Padre e Hijo',
    phrases: [
      'Gracias por ser mi amigo y mi héroe, viejo.',
      'Todo lo que sé de ser un hombre lo aprendí viéndote.',
      '¡Este abrazo vale por mil palabras!',
    ],
  },
  mamaSara: {
    id: 'mamaSara',
    src: 'media/chibis/chibi-mama-y-sara-saludando.webp',
    alt: 'Chibi de mamá Maricel y Sara Sofía saludando con cariño',
    label: 'Maricel y Sara',
    phrases: [
      '¡Hola papá! ¡Hoy consentimos al rey de la casa!',
      'Gracias por cuidarnos siempre con tanta dulzura.',
      'Eres el mejor esposo y el mejor papá del planeta.',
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
      'Aurora manda un ronroneo chiquito desde el sofá.',
    ],
  },
  papaMusica: {
    id: 'papaMusica',
    src: 'media/chibis/chibi-papa-musica.webp',
    alt: 'Chibi de papá Antony escuchando música con guitarra y notas',
    label: 'Serenata 51',
    phrases: [
      '¡Ponle play a Mi Viejo de Piero!',
      '29 dedicatorias guardadas solo para ti.',
      '¡Sube el volumen que hoy se celebra en grande!',
    ],
  },
};
