export type PhotoCategory =
  | 'cumpleanos-50'
  | 'vacaciones-atacames'
  | 'graduacion-y-logros'
  | 'campo-y-naturaleza'
  | 'celebraciones-especiales'
  | 'familia-y-hogar'
  | 'retratos-de-papa';

export type SeasonMode = 'primavera' | 'verano' | 'otono' | 'invierno';

export interface PhotoItem {
  id: string;
  slug: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
  title: string;
  dateLabel: string;
  year: number;
  category: PhotoCategory;
  people: string[];
  featured: boolean;
  message: string;
}

export interface VideoItem {
  id: string;
  title: string;
  dateLabel: string;
  durationLabel: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
  people: string[];
  description: string;
  dedication: string;
}

export interface SongItem {
  id: string;
  trackNumber: number;
  title: string;
  artist: string;
  album: string;
  year: string;
  durationSec: number;
  src: string;
  cover: string;
  accentColor: string;
  genreTag: string;
  dedication: string;
}

export interface ChibiStickerData {
  id: string;
  src: string;
  alt: string;
  label: string;
  phrases: string[];
}

export interface ReasonItem {
  id: number;
  category: string;
  text: string;
  emoji: string;
}
