import type { VideoItem } from '../types';

export const VIDEOS: VideoItem[] = [
  {
    id: 'video-cumple-50',
    title: 'Los 50 años de papá partiendo la torta',
    dateLabel: '11 de diciembre de 2025',
    durationLabel: '0:13',
    src: 'media/videos/01-cumpleanos-50-papa-partiendo-torta.mp4',
    poster: 'media/videos/01-cumpleanos-50-papa-partiendo-torta-poster.webp',
    width: 720,
    height: 1280,
    orientation: 'portrait',
    people: ['Papá Antony', 'Familia en casa'],
    description:
      'Papá inclinado sobre la mesa en su chaqueta verde oliva, concentrado partiendo su torta blanca de fresas mientras toda la familia le aplaude detrás entre risas y globos.',
    dedication:
      'Hace apenas un año celebrábamos tu medio siglo de vida. Hoy vuelves a estar frente a nosotros igual de firme, sano y querido, listo para festejar tus 51.',
  },
  {
    id: 'video-dia-padre-2020',
    title: 'Homenaje del Día del Padre (Recuerdo 2020)',
    dateLabel: 'Junio de 2020',
    durationLabel: '2:14',
    src: 'media/videos/02-homenaje-dia-del-padre-2020.mp4',
    poster: 'media/videos/02-homenaje-dia-del-padre-2020-poster.webp',
    width: 1280,
    height: 720,
    orientation: 'landscape',
    people: ['Papá Antony', 'Mamá Maricel', 'Sara Sofía', 'Antony Jr.'],
    description:
      'El video que te armé hace varios años para el Día del Padre, reuniendo fotos en moto por las trochas del campo, paseos al río, asados familiares y mensajes llenos de cariño.',
    dedication:
      'Han pasado más de seis años desde que edité este detalle con toda la ilusión. Lo miro de nuevo y confirmo que cada palabra de gratitud sigue intacta.',
  },
  {
    id: 'video-rafa-y-gary-2022',
    title: 'Tarde en el patio con Rafa y el recuerdo de Gary',
    dateLabel: '12 de noviembre de 2022',
    durationLabel: '1:20',
    src: 'media/videos/03-recuerdo-rafa-y-gary-en-casa-2022.mp4',
    poster: 'media/videos/03-recuerdo-rafa-y-gary-en-casa-2022-poster.webp',
    width: 540,
    height: 960,
    orientation: 'portrait',
    people: ['Papá Antony', 'Mamá Maricel', 'Rafa', 'Gary'],
    description:
      'Grabado por papá y mamá en el patio de nuestra casa entre matas de café y plátano: el perro Rafa jugando sin parar con el gato naranja Gary, sentándosele encima entre risas tranquilas.',
    dedication:
      'Un tesoro sencillo de la vida diaria. Qué bonito guardar para siempre la alegría de Gary jugando con Rafa y la calma de escucharte reír detrás de la cámara junto a mamá.',
  },
];
