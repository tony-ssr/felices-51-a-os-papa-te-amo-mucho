import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Expand, Images, Sparkles, Users } from 'lucide-react';
import { useLightbox, type LightboxImageItem } from '../../context/LightboxContext';
import { PEOPLE_FILTERS, PHOTO_CATEGORIES, PHOTOS } from '../../data/photos';
import type { PhotoCategory, PhotoItem } from '../../types';
import { assetUrl } from '../../utils/assets';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';
import { FluffyClouds } from '../effects/NatureScenery';

const INITIAL_BATCH = 12;
const WASHI_COLORS = [
  'bg-[#FAD0D8]/90',
  'bg-[#FFE07D]/90',
  'bg-[#BBF7D0]/90',
  'bg-[#BAE6FD]/90',
  'bg-[#DDD6FE]/90',
];

function toLightboxItems(list: PhotoItem[]): LightboxImageItem[] {
  return list.map((p) => ({
    id: p.id,
    src: p.full,
    title: p.title,
    dateLabel: p.dateLabel,
    message: p.message,
    people: p.people,
  }));
}

export const PhotoGallerySection: React.FC = () => {
  const { openLightbox } = useLightbox();
  const [selectedCategory, setSelectedCategory] = useState<'destacadas' | PhotoCategory | 'todas'>('destacadas');
  const [selectedPerson, setSelectedPerson] = useState<string>('Todos');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const featuredPhotos = useMemo(() => PHOTOS.filter((p) => p.featured).slice(0, 10), []);
  const spotlightPhoto = featuredPhotos[spotlightIndex] || featuredPhotos[0];

  const filteredPhotos = useMemo(() => {
    return PHOTOS.filter((photo) => {
      const catOk =
        selectedCategory === 'todas'
          ? true
          : selectedCategory === 'destacadas'
          ? photo.featured
          : photo.category === selectedCategory;
      const personOk =
        selectedPerson === 'Todos' ? true : photo.people.includes(selectedPerson);
      return catOk && personOk;
    });
  }, [selectedCategory, selectedPerson]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPhotos.length;

  const handleCategoryChange = (catId: 'destacadas' | PhotoCategory | 'todas') => {
    setSelectedCategory(catId);
    setVisibleCount(INITIAL_BATCH);
  };

  const handlePersonChange = (person: string) => {
    setSelectedPerson(person);
    if (person !== 'Todos' && selectedCategory === 'destacadas') {
      setSelectedCategory('todas');
    }
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <section
      id="galeria"
      className="bg-polka-cielo relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 text-[#4E2F18]"
    >
      <FluffyClouds />

      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <KawaiiAnimatedSticker kind="playaAtacames" className="h-12 w-12" />
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#FFF5CC] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D] shadow-[0_3px_0_#5C3415]">
              <Camera className="h-4 w-4 text-[#D97706]" />
              <span>97 fotos reales de nuestra historia</span>
            </span>
            <KawaiiAnimatedSticker kind="birrete" className="h-12 w-12" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            Álbum de recuerdos contigo 📸
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg font-semibold text-[#5C3A21]">
            Toca cualquier fotografía para verla grande y leer lo que significa para mí. Aquí guardamos desde tu juventud hasta mi graduación y nuestro viaje a Atacames.
          </p>
        </div>

        {/* Visor Interactivo de Postales Favoritas */}
        <div className="campo-card mt-10 rounded-[2rem] bg-[#FFFDF5] p-5 sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold text-[#43240D]">
              <Sparkles className="h-5 w-5 text-[#D97706]" />
              <span>Postales favoritas · Recuerdo #{spotlightIndex + 1} de {featuredPhotos.length}</span>
            </h3>
            <button
              type="button"
              onClick={() => openLightbox(toLightboxItems(featuredPhotos), spotlightIndex)}
              className="campo-btn inline-flex items-center gap-1.5 rounded-full bg-[#FFE07D] px-3.5 py-1.5 text-xs sm:text-sm font-display font-bold text-[#43240D]"
            >
              <Expand className="h-3.5 w-3.5" />
              <span>Ampliar</span>
            </button>
          </div>

          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <button
                type="button"
                onClick={() => openLightbox(toLightboxItems(featuredPhotos), spotlightIndex)}
                className="polaroid-card group relative block w-full overflow-hidden rounded-3xl p-2.5 text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#FFF5CC]">
                  <img
                    src={assetUrl(spotlightPhoto.full)}
                    alt={spotlightPhoto.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            </div>

            <div className="md:col-span-6 flex flex-col justify-between">
              <div className="rounded-3xl border-2 border-[#5C3415]/30 bg-[#FFF9DF] p-4 sm:p-5">
                <span className="inline-block rounded-full border-2 border-[#5C3415] bg-[#FAD0D8] px-3 py-0.5 text-xs font-display font-bold text-[#43240D]">
                  {spotlightPhoto.dateLabel}
                </span>
                <h4 className="mt-2 font-display text-2xl font-bold text-[#43240D]">
                  {spotlightPhoto.title}
                </h4>
                <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[#5C3A21]">
                  {spotlightPhoto.message}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {featuredPhotos.map((fp, idx) => {
                  const active = idx === spotlightIndex;
                  return (
                    <button
                      key={`spot-${fp.id}`}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      aria-label={`Ver recuerdo ${fp.title}`}
                      className={`overflow-hidden rounded-xl border-2 transition ${
                        active
                          ? 'border-[#5C3415] ring-4 ring-[#FFE07D] scale-105'
                          : 'border-[#5C3415]/40 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(fp.thumb)}
                        alt={fp.title}
                        loading="lazy"
                        className="aspect-square w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Filtros alegres por momento y persona */}
        <div className="campo-card mt-10 rounded-3xl bg-[#FFFDF5] p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-[#8B572A]">
              <Images className="h-4 w-4 text-[#D97706]" />
              Momentos:
            </span>
            {PHOTO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`campo-btn rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-display font-bold ${
                    active ? 'bg-[#FFE07D] text-[#43240D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[#C08552]/40 pt-3.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-[#15803D]">
              <Users className="h-4 w-4" />
              Quiénes salen:
            </span>
            {PEOPLE_FILTERS.map((person) => {
              const active = selectedPerson === person;
              return (
                <button
                  key={person}
                  type="button"
                  onClick={() => handlePersonChange(person)}
                  className={`rounded-full border-2 px-3 py-1 text-xs font-display font-bold transition active:scale-95 ${
                    active
                      ? 'border-[#5C3415] bg-[#86EFAC] text-[#14532D] shadow-[0_2px_0_#5C3415]'
                      : 'border-[#5C3415]/30 bg-[#FFF9DF] text-[#5C3A21] hover:bg-[#EDF9F1]'
                  }`}
                >
                  {person}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuadrícula Polaroid (toda la tarjeta abre el Lightbox global) */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedPhotos.map((photo, idx) => {
            const tiltClass = idx % 3 === 0 ? '-rotate-1' : idx % 3 === 1 ? 'rotate-1' : 'rotate-0';
            const tape = WASHI_COLORS[idx % WASHI_COLORS.length];
            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(toLightboxItems(filteredPhotos), idx)}
                whileHover={{ rotate: 0, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`polaroid-card group relative flex flex-col rounded-3xl p-3.5 pb-5 text-left transition ${tiltClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-sm border border-[#5C3415]/25 ${tape}`}
                />

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#FFF5CC]">
                  <img
                    src={assetUrl(photo.thumb)}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-[11px] font-display font-bold text-[#43240D]">
                    {photo.dateLabel}
                  </span>
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-2.5 py-0.5 text-[11px] font-bold text-[#43240D]">
                    <Expand className="h-3 w-3" />
                    Abrir
                  </span>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <h4 className="font-hand text-2xl font-bold leading-snug text-[#43240D]">
                      {photo.title}
                    </h4>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#5C3A21]">
                      {photo.message}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                    {photo.people.map((person) => (
                      <span
                        key={person}
                        className="rounded-full border border-[#5C3415]/30 bg-[#FFF5CC] px-2.5 py-0.5 text-[11px] font-bold text-[#5C3A21]"
                      >
                        {person}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="campo-card mt-8 rounded-3xl p-8 text-center">
            <p className="font-display text-lg font-bold text-[#43240D]">
              No hay fotos con esa combinación de filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todas');
                setSelectedPerson('Todos');
              }}
              className="campo-btn mt-4 rounded-full bg-[#FFE07D] px-5 py-2 text-sm font-display font-bold text-[#43240D]"
            >
              Ver las 97 fotos completas
            </button>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 15)}
              className="campo-btn inline-flex items-center gap-2 rounded-full bg-[#FFE07D] px-7 py-3 text-sm sm:text-base font-display font-bold text-[#43240D]"
            >
              <span>Ver más recuerdos ({filteredPhotos.length - visibleCount} restantes)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
