import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Music, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS, DAD_PROFILE } from '../../data/family';
import { assetUrl } from '../../utils/assets';
import { DraggableChibi } from '../effects/DraggableChibi';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';
import { FluffyClouds, NarinoHillsScenery } from '../effects/NatureScenery';

interface WelcomeScreenProps {
  onEnter: (withMusic: boolean) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  const [withMusic, setWithMusic] = useState(true);
  const [exiting, setExiting] = useState(false);

  const handleOpenGift = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (exiting) return;
    setExiting(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    try {
      confetti({
        particleCount: 95,
        spread: 100,
        startVelocity: 40,
        origin: { x: ox, y: oy },
        colors: ['#FFE07D', '#52B788', '#F28FA4', '#F97316', '#38BDF8'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 75,
          origin: { x: 0.1, y: 0.72 },
          colors: ['#FFE07D', '#52B788', '#F97316'],
        });
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 75,
          origin: { x: 0.9, y: 0.72 },
          colors: ['#FFE07D', '#F28FA4', '#38BDF8'],
        });
      }, 170);
    } catch {
      // Ignore
    }

    setTimeout(() => {
      onEnter(withMusic);
    }, 520);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={
        exiting
          ? { opacity: 0, scale: 1.05, filter: 'blur(6px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="bg-polka-amanecer relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-10 text-[#4E2F18]"
    >
      <FluffyClouds />
      <NarinoHillsScenery variant="green" />

      {/* Stickers flotantes en las esquinas */}
      <img
        src={assetUrl('media/chibis/sticker-sol-montanas-narino.webp')}
        alt=""
        aria-hidden="true"
        className="sticker-shadow animate-float-kawaii pointer-events-none absolute left-4 top-5 hidden w-28 sm:block md:w-36"
      />
      <img
        src={assetUrl('media/chibis/sticker-rama-cafe-colibri.webp')}
        alt=""
        aria-hidden="true"
        className="sticker-shadow animate-float-kawaii pointer-events-none absolute right-4 top-6 hidden w-28 sm:block md:w-36"
        style={{ animationDelay: '0.8s' }}
      />
      <img
        src={assetUrl('media/chibis/sticker-taza-cafe-sombrero.webp')}
        alt=""
        aria-hidden="true"
        className="sticker-shadow animate-float-kawaii pointer-events-none absolute bottom-10 left-5 hidden w-24 md:block lg:w-32"
        style={{ animationDelay: '1.2s' }}
      />
      <img
        src={assetUrl('media/chibis/sticker-torta-51-globos.webp')}
        alt=""
        aria-hidden="true"
        className="sticker-shadow animate-float-kawaii pointer-events-none absolute bottom-10 right-5 hidden w-28 md:block lg:w-36"
        style={{ animationDelay: '0.4s' }}
      />

      {/* Ventana estilo cuento ilustrado */}
      <motion.div
        initial={{ scale: 0.92, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 220 }}
        className="campo-card relative z-20 w-full max-w-2xl overflow-hidden rounded-[2rem]"
      >
        {/* Barra superior amarilla estilo ventana Sanrio */}
        <div className="flex items-center justify-between border-b-[2.5px] border-[#5C3415] bg-[#FFE07D] px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#5C3415] bg-[#F28FA4]" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#5C3415] bg-[#86EFAC]" />
          </div>
          <span className="font-display text-xs sm:text-sm font-bold tracking-wide text-[#43240D]">
            REGALO ESPECIAL · {DAD_PROFILE.birthdayDate.toUpperCase()}
          </span>
          <KawaiiAnimatedSticker kind="girasol" className="h-7 w-7" />
        </div>

        <div className="bg-[#FFFDF5] px-5 py-7 text-center sm:px-9 sm:py-9">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <DraggableChibi sticker={CHIBI_STICKERS.familia} sizeClass="w-44 sm:w-56" showCaption={false} />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#5C3415] bg-[#FAD0D8] px-4 py-1 text-xs sm:text-sm font-bold text-[#43240D]">
            <span>Para {DAD_PROFILE.fullName} · Mi Papá</span>
          </span>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            ¡Feliz cumpleaños, papá! 💛
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-sm sm:text-base font-semibold leading-relaxed text-[#5C3A21]">
            Feliz cumpleaños al mejor hombre del mundo, a mi padre maravilloso. Ese hombre luchador que siempre está dispuesto a darlo todo por nuestra familia. Hoy celebramos tus 51 años y espero que este detalle refleje un poco de todo lo que te amo.
          </p>

          {/* Caja punteada interior con el botón principal */}
          <div className="mt-6 rounded-3xl border-2 border-dashed border-[#C08552] bg-[#FFF9DF] p-5">
            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="campo-btn inline-flex items-center gap-2.5 rounded-full bg-[#FFE07D] px-7 sm:px-9 py-3.5 text-base sm:text-lg font-display font-bold text-[#43240D]"
            >
              <Gift className="h-5 w-5 text-[#E11D48]" />
              <span>Presiona aquí para ver tu regalo</span>
              <Sparkles className="h-5 w-5 text-[#D97706]" />
            </motion.button>

            <div className="mt-4 flex justify-center">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#5C3415]/40 bg-[#FFFDF5] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#5C3A21] transition hover:bg-[#FFF5CC]">
                <input
                  type="checkbox"
                  checked={withMusic}
                  onChange={(e) => setWithMusic(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#D97706]"
                />
                <Music className="h-3.5 w-3.5 text-[#15803D]" />
                <span>Entrar escuchando &ldquo;Mi Viejo&rdquo; de Piero</span>
              </label>
            </div>
          </div>

          <p className="mt-4 text-xs font-semibold text-[#8B572A]">
            Mueve el cursor por la pantalla para ver caer hojitas y cambia la estación arriba cuando entres.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
