import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Camera, ChevronLeft, ChevronRight, Heart, Images, Sparkles, Users, X } from 'lucide-react';
import { PEOPLE_FILTERS, PHOTO_CATEGORIES, PHOTOS } from '../../data/photos';
import type { PhotoCategory, PhotoItem } from '../../types';
import { assetUrl } from '../../utils/assets';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';

const INITIAL_BATCH = 12;

export const PhotoGallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'destacadas' | PhotoCategory | 'todas'>('destacadas');
  const [selectedPerson, setSelectedPerson] = useState<string>('Todos');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const featuredPhotos = useMemo(() => PHOTOS.filter((p) => p.featured), []);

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

  const scrollCarousel = (dir: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const openNextInLightbox = useCallback(
    (delta: number) => {
      if (!activePhoto || filteredPhotos.length === 0) return;
      const idx = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
      const baseIdx = idx === -1 ? 0 : idx;
      const nextIdx = (baseIdx + delta + filteredPhotos.length) % filteredPhotos.length;
      setActivePhoto(filteredPhotos[nextIdx]);
    },
    [activePhoto, filteredPhotos]
  );

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight') openNextInLightbox(1);
      if (e.key === 'ArrowLeft') openNextInLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto, openNextInLightbox]);

  const sendPhotoHeart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 28,
        spread: 65,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#fb7185', '#f43f5e', '#fbbf24', '#fef08a'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="galeria"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f6ebd8_0%,#f1dfc4_50%,#ebd4b3_100%)] px-4 py-20 sm:px-6 sm:py-24 text-stone-900"
    >
      <CoffeeFieldCanvas theme="terracotta" density={26} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-800/25 bg-amber-900/10 px-4 py-1 text-xs sm:text-sm font-semibold text-amber-900">
            <Camera className="h-4 w-4 text-amber-700" />
            <span>97 recuerdos reales de nuestra historia</span>
          </span>
          <h2
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-stone-900"
            style={{ letterSpacing: '-0.02em' }}
          >
            Álbum vivo de momentos contigo
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-stone-700">
            Desde tus paseos por el campo y tus 50 años en casa hasta nuestras vacaciones en Atacames y las graduaciones de tus hijos. Toca cualquier fotografía para leer su historia.
          </p>
        </div>

        {/* Carrusel horizontal destacado */}
        <div className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-stone-800">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span>Postales favoritas de la familia</span>
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Desplazar carrusel a la izquierda"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-400/50 bg-white/75 text-stone-800 shadow-sm transition hover:bg-white active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Desplazar carrusel a la derecha"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-400/50 bg-white/75 text-stone-800 shadow-sm transition hover:bg-white active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {featuredPhotos.slice(0, 12).map((photo) => (
              <button
                key={`featured-${photo.id}`}
                type="button"
                onClick={() => setActivePhoto(photo)}
                className="group relative w-64 sm:w-72 shrink-0 snap-start overflow-hidden rounded-3xl border border-amber-900/15 bg-white text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-48 w-full overflow-hidden bg-stone-200">
                  <img
                    src={assetUrl(photo.thumb)}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-amber-700">
                    {photo.dateLabel}
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold text-stone-900 line-clamp-1">
                    {photo.title}
                  </h4>
                  <p className="mt-1 text-xs text-stone-600 line-clamp-2">{photo.message}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Filtros por capítulo */}
        <div className="mt-10 rounded-3xl border border-amber-900/15 bg-white/60 p-4 sm:p-5 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-stone-600">
              <Images className="h-3.5 w-3.5 text-amber-700" />
              Momentos:
            </span>
            {PHOTO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition active:scale-95 ${
                    active
                      ? 'bg-stone-900 text-amber-200 shadow-md'
                      : 'bg-white/80 text-stone-700 hover:bg-amber-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-amber-900/10 pt-3">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-stone-600">
              <Users className="h-3.5 w-3.5 text-emerald-700" />
              En la foto:
            </span>
            {PEOPLE_FILTERS.map((person) => {
              const active = selectedPerson === person;
              return (
                <button
                  key={person}
                  type="button"
                  onClick={() => handlePersonChange(person)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition active:scale-95 ${
                    active
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'bg-white/70 text-stone-700 hover:bg-emerald-100'
                  }`}
                >
                  {person}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuadrícula principal */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedPhotos.map((photo) => (
            <motion.article
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-amber-900/15 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(photo)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 text-left focus:outline-none"
              >
                <img
                  src={assetUrl(photo.thumb)}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-sm">
                  {photo.dateLabel}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-stone-900">
                    {photo.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {photo.message}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                  {photo.people.map((person) => (
                    <span
                      key={person}
                      className="rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900"
                    >
                      {person}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="mt-8 rounded-3xl border border-stone-300 bg-white/70 p-8 text-center">
            <p className="font-display text-lg font-bold text-stone-800">
              No encontramos fotos con esa combinación de filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todas');
                setSelectedPerson('Todos');
              }}
              className="mt-3 rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-amber-200"
            >
              Mostrar las 97 fotos
            </button>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 15)}
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3 text-sm font-bold text-amber-200 shadow-lg transition hover:bg-stone-800 active:scale-95"
            >
              <span>
                Ver más recuerdos ({filteredPhotos.length - visibleCount} restantes)
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              initial={{ scale: 0.92, opacity: 0, filter: 'blur(6px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 24, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (dx > 50) openNextInLightbox(-1);
                if (dx < -50) openNextInLightbox(1);
                touchStartX.current = null;
              }}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-stone-950 text-amber-50 shadow-2xl md:flex-row"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Cerrar fotografía"
                className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition hover:bg-black active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex flex-1 items-center justify-center bg-black p-2 sm:p-4">
                <img
                  src={assetUrl(activePhoto.full)}
                  alt={activePhoto.title}
                  className="max-h-[55vh] md:max-h-[82vh] w-auto rounded-2xl object-contain"
                />

                <button
                  type="button"
                  onClick={() => openNextInLightbox(-1)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/85 active:scale-95"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => openNextInLightbox(1)}
                  aria-label="Foto siguiente"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/85 active:scale-95"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>

              <div className="flex w-full flex-col justify-between p-5 sm:p-6 md:w-80 bg-stone-900/95">
                <div>
                  <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-300">
                    {activePhoto.dateLabel}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-amber-100/90">
                    {activePhoto.message}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activePhoto.people.map((person) => (
                      <span
                        key={person}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-emerald-200"
                      >
                        {person}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={sendPhotoHeart}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95"
                >
                  <Heart className="h-4 w-4 fill-white" />
                  <span>Enviar un abrazo a este recuerdo</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
