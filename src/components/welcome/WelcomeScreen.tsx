import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Coffee, Gift, Music, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS, DAD_PROFILE } from '../../data/family';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';
import { DraggableChibi } from '../effects/DraggableChibi';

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
        particleCount: 90,
        spread: 95,
        startVelocity: 38,
        origin: { x: ox, y: oy },
        colors: ['#fbbf24', '#f59e0b', '#52b788', '#fb7185', '#fef08a'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 70,
          origin: { x: 0.1, y: 0.7 },
          colors: ['#fbbf24', '#52b788', '#f97316'],
        });
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 70,
          origin: { x: 0.9, y: 0.7 },
          colors: ['#fbbf24', '#fb7185', '#38bdf8'],
        });
      }, 180);
    } catch {
      // Ignore confetti errors when reduced motion is preferred
    }

    setTimeout(() => {
      onEnter(withMusic);
    }, 520);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={exiting ? { opacity: 0, scale: 1.06, filter: 'blur(8px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#3c5a37_0%,#1c3322_48%,#101c13_100%)] text-amber-50 flex flex-col items-center justify-center px-4 py-10"
    >
      <CoffeeFieldCanvas theme="dawn" density={42} />

      {/* Sol naciente y montañas del Sur de Nariño */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56 sm:h-72 overflow-hidden">
        <div className="absolute left-1/2 bottom-16 -translate-x-1/2 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl" />
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute bottom-0 h-full w-full">
          <path
            d="M0,224 C180,140 320,170 480,210 C640,250 820,120 1020,165 C1200,205 1340,145 1440,180 L1440,320 L0,320 Z"
            fill="#162a1b"
            opacity="0.82"
          />
          <path
            d="M0,255 C210,190 420,275 660,220 C880,170 1120,255 1440,205 L1440,320 L0,320 Z"
            fill="#0e1b11"
          />
        </svg>
      </div>

      {/* Contenido principal de bienvenida */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-black/30 px-4 py-1.5 text-xs sm:text-sm font-medium text-amber-200 backdrop-blur-md"
        >
          <Coffee className="h-4 w-4 text-amber-300" />
          <span>{DAD_PROFILE.birthdayDate} · {DAD_PROFILE.origin}</span>
          <Sparkles className="h-4 w-4 text-amber-300" />
        </motion.div>

        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200, delay: 0.1 }}
          className="relative w-full rounded-[2rem] border border-amber-200/25 bg-stone-950/55 p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          {/* Chibis interactivos en esquina de tarjeta */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <DraggableChibi sticker={CHIBI_STICKERS.familia} sizeClass="w-40 sm:w-52" />
            <DraggableChibi sticker={CHIBI_STICKERS.papaCafetero} sizeClass="w-24 sm:w-32" />
          </div>

          <p className="font-hand text-2xl sm:text-3xl text-amber-300">
            Para {DAD_PROFILE.fullName}
          </p>

          <h1
            className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            ¡Feliz cumpleaños, papá!
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-amber-50/90">
            Feliz cumpleaños al mejor hombre del mundo, a mi padre maravilloso. Ese hombre increíble y luchador que siempre está dispuesto a darlo todo por nuestra familia. Hoy celebramos tus 51 años y espero que este detalle refleje un poco de todo el amor y el orgullo que siento por ti.
          </p>

          <div className="mt-7 flex flex-col items-center gap-4">
            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(251, 191, 36, 0.45)',
                  '0 0 0 16px rgba(251, 191, 36, 0)',
                ],
              }}
              transition={{
                boxShadow: { repeat: Infinity, duration: 2 },
                scale: { type: 'spring', damping: 16, stiffness: 320 },
              }}
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-7 sm:px-9 py-4 text-base sm:text-lg font-bold text-stone-950 shadow-2xl transition-colors hover:from-amber-300 hover:to-orange-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
            >
              <Gift className="h-5 w-5 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
              <span>Presiona aquí para ver tu regalo</span>
              <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
            </motion.button>

            <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs sm:text-sm text-amber-100/90 transition hover:bg-white/10">
              <input
                type="checkbox"
                checked={withMusic}
                onChange={(e) => setWithMusic(e.target.checked)}
                className="h-4 w-4 rounded accent-amber-400"
              />
              <Music className="h-3.5 w-3.5 text-amber-300" />
              <span>Entrar escuchando &ldquo;Mi Viejo&rdquo; de Piero</span>
            </label>
          </div>

          <p className="mt-5 text-xs text-amber-200/70">
            Consejo: toca o arrastra a nuestros muñequitos chibi por toda la página para leer sus mensajes.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
