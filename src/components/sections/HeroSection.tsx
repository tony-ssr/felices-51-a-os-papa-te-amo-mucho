import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Calendar, Expand, Heart, RotateCw, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS, DAD_PROFILE } from '../../data/family';
import { useLightbox, type LightboxImageItem } from '../../context/LightboxContext';
import { assetUrl } from '../../utils/assets';
import { DraggableChibi } from '../effects/DraggableChibi';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';
import { FluffyClouds, NarinoHillsScenery } from '../effects/NatureScenery';

const HERO_LIGHTBOX_ITEMS: LightboxImageItem[] = [
  {
    id: 'hero-50',
    src: 'media/fotos/full/64-cumpleanos-50-papa-partiendo-torta-mirando.webp',
    title: 'Partiendo tu torta de los 50 años',
    dateLabel: '11 de diciembre de 2025',
    message:
      'Aquí te veo mirándome justo antes de partir la primera tajada de tus 50 años. Hoy celebramos los 51 con las mismas ganas y todo nuestro amor.',
    people: ['Tú, papá'],
  },
  {
    id: 'hero-joven',
    src: 'media/fotos/full/01-papa-joven-chaqueta-cuero.webp',
    title: 'Cuando eras joven con tu chaqueta de cuero',
    dateLabel: 'Años 90',
    message:
      'Miro esta foto tuya de muchacho y ya se te notaba la mirada firme y noble. Desde joven empezaste a labrar con tus manos todo lo que hoy somos.',
    people: ['Tú, papá'],
  },
  {
    id: 'hero-moto',
    src: 'media/fotos/full/26-papa-en-moto-honda-camino-rural-2019.webp',
    title: 'En tu moto Honda por las trochas del campo',
    dateLabel: '1 de enero de 2019',
    message:
      'Entre maizales y lomas verdes sobre tu moto Honda. Esta foto resume lo libre, trabajador y echado para adelante que eres.',
    people: ['Tú, papá'],
  },
];

export const HeroSection: React.FC = () => {
  const { openLightbox } = useLightbox();
  const [ageCount, setAgeCount] = useState(0);
  const [yearCount, setYearCount] = useState(DAD_PROFILE.birthYear);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAgeCount(Math.round(eased * DAD_PROFILE.age));
      setYearCount(
        Math.round(
          DAD_PROFILE.birthYear + eased * (DAD_PROFILE.targetYear - DAD_PROFILE.birthYear)
        )
      );
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const launchBirthdayConfetti = () => {
    try {
      confetti({
        particleCount: 95,
        spread: 95,
        origin: { y: 0.55 },
        colors: ['#FFE07D', '#52B788', '#F28FA4', '#F97316', '#38BDF8'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="inicio"
      className="bg-polka-amanecer relative overflow-hidden px-4 pb-32 pt-24 sm:px-6 sm:pb-40 sm:pt-28 text-[#4E2F18]"
    >
      <FluffyClouds />
      <NarinoHillsScenery variant="green" />

      {/* Stickers flotantes en las esquinas */}
      <div className="pointer-events-none absolute left-4 top-20 hidden lg:block">
        <KawaiiAnimatedSticker kind="girasol" className="h-20 w-20" />
      </div>
      <div className="pointer-events-none absolute right-5 top-20 hidden lg:block">
        <KawaiiAnimatedSticker kind="mariposa" className="h-16 w-16" />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#FAD0D8] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D] shadow-[0_3px_0_#5C3415]"
        >
          <Calendar className="h-4 w-4 text-[#E11D48]" />
          <span>{DAD_PROFILE.birthDate} · {DAD_PROFILE.birthdayDate}</span>
        </motion.div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#43240D] leading-tight">
          ¡Felices{' '}
          <span className="inline-block rounded-2xl border-[2.5px] border-[#5C3415] bg-[#FFE07D] px-3.5 py-0.5 text-[#43240D] shadow-[0_4px_0_#5C3415] tabular-nums">
            {ageCount} Años
          </span>
          , Papá!
        </h1>

        <p className="mt-3 text-base sm:text-lg font-bold text-[#5C3A21]">
          Para <span className="text-[#15803D]">{DAD_PROFILE.fullName}</span>, con todo el amor de tu hijo{' '}
          <span className="text-[#B45309]">{DAD_PROFILE.author}</span>.
        </p>

        {/* Composición Scrapbook de 3 columnas */}
        <div className="mt-10 grid items-center gap-7 lg:grid-cols-12">
          {/* Polaroid Izquierda (inclinada con cinta washi menta) */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.button
              type="button"
              onClick={() => openLightbox(HERO_LIGHTBOX_ITEMS, 0)}
              whileHover={{ rotate: 0, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="polaroid-card group relative w-full max-w-[290px] -rotate-2 rounded-3xl p-3 pb-5 text-left transition"
            >
              {/* Washi tape superior */}
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-1 rounded-sm border border-[#5C3415]/30 bg-[#BBF7D0]/90 shadow-sm"
              />
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#FFF5CC]">
                <img
                  src={assetUrl('media/fotos/full/64-cumpleanos-50-papa-partiendo-torta-mirando.webp')}
                  alt="Tú partiendo tu torta de los 50 años"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#43240D]">
                  <Expand className="h-3 w-3" />
                  Abrir
                </span>
              </div>
              <p className="mt-3 text-center font-hand text-2xl font-bold text-[#43240D]">
                Mi papá, mi héroe 🎂
              </p>
              <p className="text-center text-xs font-bold text-[#8B572A]">
                Tus 50 años en casa · Hoy vamos por 51
              </p>
            </motion.button>
          </div>

          {/* Tarjeta Central de Celebración */}
          <div className="lg:col-span-4">
            <div className="campo-card rounded-[2rem] bg-[#FFFDF5] p-5 sm:p-6 text-center">
              <div className="flex justify-center">
                <DraggableChibi sticker={CHIBI_STICKERS.papaCafetero} sizeClass="w-32 sm:w-36" />
              </div>

              <div className="mt-4 rounded-2xl border-2 border-[#5C3415] bg-[#FFF5CC] p-4">
                <p className="text-xs font-display font-bold uppercase tracking-wider text-[#8B572A]">
                  Caminando desde 1975
                </p>
                <p className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#43240D] tabular-nums">
                  1975 <span className="text-[#15803D]">→</span> {yearCount}
                </p>
                {/* Barra de progreso dorada */}
                <div className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#FFE07D] via-[#52B788] to-[#F28FA4]" />
                </div>
                <div className="mt-3 grid grid-cols-4 gap-1.5 text-center">
                  {[
                    { val: '51', lbl: 'Años' },
                    { val: '612', lbl: 'Meses' },
                    { val: '18.6k', lbl: 'Días' },
                    { val: '∞', lbl: 'Amor' },
                  ].map((box) => (
                    <div
                      key={box.lbl}
                      className="rounded-xl border-2 border-[#5C3415]/40 bg-[#FFFDF5] py-1.5"
                    >
                      <span className="block font-display text-base font-bold text-[#43240D]">
                        {box.val}
                      </span>
                      <span className="block text-[10px] font-bold text-[#8B572A]">{box.lbl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 font-hand text-2xl font-bold text-[#B45309]">
                &ldquo;Te deseo un feliz cumpleaños, papá, te amo con todo mi corazón&rdquo;
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={launchBirthdayConfetti}
                  className="campo-btn inline-flex items-center gap-1.5 rounded-full bg-[#FFE07D] px-5 py-2.5 text-sm font-display font-bold text-[#43240D]"
                >
                  <Cake className="h-4 w-4 text-[#E11D48]" />
                  <span>¡Celebrar tus 51!</span>
                  <Sparkles className="h-4 w-4 text-[#D97706]" />
                </button>
              </div>
            </div>
          </div>

          {/* Polaroid Derecha Giratoria 3D (Joven <-> En moto Honda) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="perspective-1200 relative w-full max-w-[290px] rotate-2">
              <div
                className={`preserve-3d relative h-[358px] sm:h-[390px] w-full transition-transform duration-700 ease-out ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Cara Frontal: Joven con chaqueta de cuero */}
                <button
                  type="button"
                  onClick={() => openLightbox(HERO_LIGHTBOX_ITEMS, 1)}
                  className="backface-hidden polaroid-card group absolute inset-0 flex flex-col rounded-3xl p-3 pb-4 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm border border-[#5C3415]/30 bg-[#FAD0D8]/90 shadow-sm"
                  />
                  <div className="relative flex-1 w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#FFF5CC]">
                    <img
                      src={assetUrl('media/fotos/full/01-papa-joven-chaqueta-cuero.webp')}
                      alt="Papá cuando eras joven con tu chaqueta de cuero"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#43240D]">
                      <Expand className="h-3 w-3" />
                      Abrir
                    </span>
                  </div>
                  <p className="mt-3 text-center font-hand text-2xl font-bold text-[#43240D]">
                    El mismo corazón desde joven 💚
                  </p>
                  <p className="text-center text-xs font-bold text-[#8B572A]">
                    Recuerdo de tu juventud
                  </p>
                </button>

                {/* Cara Trasera: En moto Honda en el campo */}
                <button
                  type="button"
                  onClick={() => openLightbox(HERO_LIGHTBOX_ITEMS, 2)}
                  className="backface-hidden rotate-y-180 polaroid-card group absolute inset-0 flex flex-col rounded-3xl p-3 pb-4 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 rounded-sm border border-[#5C3415]/30 bg-[#BAE6FD]/90 shadow-sm"
                  />
                  <div className="relative flex-1 w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#EDF9F1]">
                    <img
                      src={assetUrl('media/fotos/full/26-papa-en-moto-honda-camino-rural-2019.webp')}
                      alt="Papá en tu moto Honda por el campo"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#43240D]">
                      <Expand className="h-3 w-3" />
                      Abrir
                    </span>
                  </div>
                  <p className="mt-3 text-center font-hand text-2xl font-bold text-[#43240D]">
                    Por las trochas en tu Honda 🏍️
                  </p>
                  <p className="text-center text-xs font-bold text-[#8B572A]">
                    Alma libre del campo nariñense
                  </p>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="campo-btn mt-4 inline-flex items-center gap-2 rounded-full bg-[#EDF9F1] px-4 py-2 text-xs sm:text-sm font-display font-bold text-[#14532D]"
            >
              <RotateCw className={`h-4 w-4 transition-transform duration-500 ${flipped ? 'rotate-180' : ''}`} />
              <span>{flipped ? 'Volver a foto joven' : 'Girar Polaroid 3D (ver en moto)'}</span>
              <Heart className="h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
