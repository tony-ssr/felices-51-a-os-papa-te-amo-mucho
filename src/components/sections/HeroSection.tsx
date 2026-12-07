import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Calendar, Coffee, Heart, RotateCw, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS, DAD_PROFILE } from '../../data/family';
import { assetUrl } from '../../utils/assets';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';
import { DraggableChibi } from '../effects/DraggableChibi';
import { Tilt3DCard } from '../effects/Tilt3DCard';

export const HeroSection: React.FC = () => {
  const [ageCount, setAgeCount] = useState(0);
  const [yearCount, setYearCount] = useState(DAD_PROFILE.birthYear);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2000;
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
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const launchBirthdayConfetti = () => {
    try {
      confetti({
        particleCount: 85,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#fbbf24', '#f59e0b', '#52b788', '#fb7185', '#fef08a'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_18%,#4b361a_0%,#1c3522_48%,#101d13_100%)] px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32"
    >
      <CoffeeFieldCanvas theme="dawn" density={38} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Columna de texto y contadores */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-amber-300/35 bg-black/30 px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-200 backdrop-blur-md">
            <Calendar className="h-4 w-4 text-amber-300" />
            <span>{DAD_PROFILE.birthDate} · {DAD_PROFILE.birthdayDate}</span>
          </div>

          <h1
            className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white"
            style={{ lineHeight: 1.06, letterSpacing: '-0.02em' }}
          >
            ¡Felices{' '}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">
              {ageCount} años
            </span>
            , papá!
          </h1>

          <p className="mt-2 font-hand text-2xl sm:text-3xl text-emerald-300">
            {DAD_PROFILE.fullName}
          </p>

          {/* Tarjeta de contadores animados 0->51 y 1975->2026 */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md mx-auto lg:mx-0">
            <div className="rounded-2xl border border-amber-300/30 bg-black/35 p-4 backdrop-blur-md">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs uppercase tracking-wider text-amber-200/80">
                <Cake className="h-4 w-4 text-amber-300" />
                <span>Edad celebrada</span>
              </div>
              <p className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-amber-300 tabular-nums">
                {ageCount} <span className="text-base font-medium text-amber-100">años</span>
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-300/30 bg-black/35 p-4 backdrop-blur-md">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs uppercase tracking-wider text-emerald-200/80">
                <Coffee className="h-4 w-4 text-emerald-300" />
                <span>Línea de vida</span>
              </div>
              <p className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-emerald-300 tabular-nums">
                1975 <span className="text-amber-300">→</span> {yearCount}
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-amber-50/90">
            Te deseo un feliz cumpleaños, papá. Te amo con todo mi corazón. Gracias por cada amanecer en el campo, por tu nobleza intacta y por habernos enseñado a caminar con la frente en alto.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <motion.button
              type="button"
              onClick={launchBirthdayConfetti}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm sm:text-base font-bold text-stone-950 shadow-xl transition hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>¡Celebrar tus 51 años!</span>
              <Heart className="h-4 w-4 fill-rose-600 text-rose-700" />
            </motion.button>

            <a
              href="#carta"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-amber-50 backdrop-blur-md transition hover:bg-white/20 active:scale-95"
            >
              <span>Abrir tu carta</span>
            </a>
          </div>

          <div className="mt-7 flex justify-center lg:justify-start">
            <DraggableChibi sticker={CHIBI_STICKERS.papaCafetero} sizeClass="w-28 sm:w-32" />
          </div>
        </motion.div>

        {/* Columna derecha: Tarjeta 3D giratoria con foto actual y foto joven */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <Tilt3DCard className="w-full max-w-sm" maxTilt={8}>
            <div className="perspective-1200 relative h-[430px] sm:h-[470px] w-full">
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-out ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Cara frontal: Cumpleaños 50 partiendo torta */}
                <div className="backface-hidden absolute inset-0 overflow-hidden rounded-3xl border-2 border-amber-300/45 bg-stone-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                  <img
                    src={assetUrl('media/fotos/full/64-cumpleanos-50-papa-partiendo-torta-mirando.webp')}
                    alt="Papá Antony sonriendo mientras parte su torta de cumpleaños"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-left">
                    <span className="inline-block rounded-full bg-amber-400 px-3 py-0.5 text-xs font-bold text-stone-950">
                      Hoy · 51 años
                    </span>
                    <p className="mt-2 font-display text-lg font-bold text-white">
                      Nuestro ejemplo, nuestro amigo y nuestro héroe
                    </p>
                  </div>
                </div>

                {/* Cara trasera: Papá joven en chaqueta de cuero */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-3xl border-2 border-emerald-300/50 bg-stone-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                  <img
                    src={assetUrl('media/fotos/full/01-papa-joven-chaqueta-cuero.webp')}
                    alt="Papá Antony en su juventud con chaqueta de cuero"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-left">
                    <span className="inline-block rounded-full bg-emerald-400 px-3 py-0.5 text-xs font-bold text-stone-950">
                      El mismo corazón desde joven
                    </span>
                    <p className="mt-2 font-display text-lg font-bold text-white">
                      De muchacho soñador a padre ejemplar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/40 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-100 backdrop-blur-md transition hover:bg-amber-400/20 active:scale-95"
          >
            <RotateCw className={`h-4 w-4 text-amber-300 transition-transform duration-500 ${flipped ? 'rotate-180' : ''}`} />
            <span>{flipped ? 'Ver foto actual en casa' : 'Girar tarjeta 3D (ver foto joven)'}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
