import type { VideoItem } from '../types';

export const VIDEOS: VideoItem[] = [
  {
    id: 'video-cumple-50',
    title: 'Cuando partiste la torta de tus 50 años',
    dateLabel: '11 de diciembre de 2025',
    durationLabel: '0:13',
    src: 'media/videos/01-cumpleanos-50-papa-partiendo-torta.mp4',
    poster: 'media/videos/01-cumpleanos-50-papa-partiendo-torta-poster.webp',
    width: 720,
    height: 1280,
    orientation: 'portrait',
    people: ['Tú, papá', 'Nuestra familia en casa'],
    description:
      'Aquí te grabé inclinado sobre la mesa con tu chaqueta verde oliva, concentrado partiendo tu torta blanca de fresas mientras todos te aplaudíamos detrás entre risas y globos.',
    dedication:
      'Hace apenas un año festejábamos tu medio siglo de vida. Hoy vuelvo a verte igual de firme, sano y querido, listo para celebrar tus 51 a nuestro lado.',
  },
  {
    id: 'video-dia-padre-2020',
    title: 'El video del Día del Padre que te hice en 2020',
    dateLabel: 'Junio de 2020',
    durationLabel: '2:14',
    src: 'media/videos/02-homenaje-dia-del-padre-2020.mp4',
    poster: 'media/videos/02-homenaje-dia-del-padre-2020-poster.webp',
    width: 1280,
    height: 720,
    orientation: 'landscape',
    people: ['Tú, papá', 'Mi mamá Maricel', 'Mi hermana Sara', 'Yo (Antony Jr.)'],
    description:
      'El video que te edité hace más de seis años con tanto cariño para el Día del Padre, juntando tus fotos en moto por las trochas del campo, nuestros paseos al río y mis mensajes para ti.',
    dedication:
      'Lo vuelvo a mirar hoy y confirmo que todo lo que te escribí aquel año sigue intacto en mi pecho, multiplicado por todo lo que hemos vivido después.',
  },
  {
    id: 'video-rafa-y-gary-2022',
    title: 'Tú y mi mamá grabando a Rafa con el recuerdo de Gary',
    dateLabel: '12 de noviembre de 2022',
    durationLabel: '1:20',
    src: 'media/videos/03-recuerdo-rafa-y-gary-en-casa-2022.mp4',
    poster: 'media/videos/03-recuerdo-rafa-y-gary-en-casa-2022-poster.webp',
    width: 540,
    height: 960,
    orientation: 'portrait',
    people: ['Tú, papá', 'Mi mamá Maricel', 'Rafa', 'Gary'],
    description:
      'Este video lo grabaron tú y mi mamá en el patio de la casa entre las matas de plátano y café: nuestro perro Rafa jugando sin descanso con nuestro gato naranja Gary, sentándosele encima mientras tú te reías.',
    dedication:
      'Me da mucha ternura guardar para siempre a Gary jugando con Rafa y escuchar tu risa tranquila detrás de la cámara junto a mi mamá.',
  },
];
