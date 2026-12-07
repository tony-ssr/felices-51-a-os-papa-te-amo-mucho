import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS } from '../../data/family';
import { LETTER_CONTENT } from '../../data/letter';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';
import { DraggableChibi } from '../effects/DraggableChibi';

export const LetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen(true);
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 45,
        spread: 75,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#fbbf24', '#fb7185', '#f59e0b', '#fef08a'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="carta"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fdf5e6_0%,#f7e7cd_55%,#f0d9b5_100%)] px-4 py-20 sm:px-6 sm:py-24 text-stone-900"
    >
      <CoffeeFieldCanvas theme="parchment" density={24} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-800/25 bg-rose-900/10 px-4 py-1 text-xs sm:text-sm font-semibold text-rose-900">
            <Mail className="h-4 w-4 text-rose-700" />
            <span>{LETTER_CONTENT.eyebrow}</span>
          </span>
          <h2
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-stone-900"
            style={{ letterSpacing: '-0.02em' }}
          >
            {LETTER_CONTENT.headline}
          </h2>
        </div>

        <div className="mt-10 flex justify-center">
          <DraggableChibi sticker={CHIBI_STICKERS.abrazo} sizeClass="w-32 sm:w-40" />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope-closed"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ type: 'spring', damping: 22, stiffness: 240 }}
                className="mx-auto max-w-xl"
              >
                <div className="perspective-1200 relative">
                  <button
                    type="button"
                    onClick={handleOpen}
                    aria-label="Abrir sobre con carta para papá"
                    className="group relative block w-full overflow-hidden rounded-3xl border-2 border-amber-900/25 bg-gradient-to-br from-[#fffaf0] via-[#f6e4c6] to-[#ebd0a4] p-8 sm:p-12 text-center shadow-[0_24px_60px_rgba(92,51,23,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(92,51,23,0.3)] active:scale-[0.98]"
                  >
                    {/* Triángulo decorativo simulando solapa superior del sobre */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-amber-900/10 to-transparent transition-transform duration-500 group-hover:scale-y-110"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                    />

                    {/* Sello de lacre */}
                    <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-rose-200/60 bg-gradient-to-br from-rose-700 to-rose-900 text-amber-200 shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <span className="font-display text-2xl font-extrabold">51</span>
                    </div>

                    <p className="mt-6 font-hand text-3xl sm:text-4xl font-bold text-stone-900">
                      Para: Papá Antony Nativel
                    </p>
                    <p className="mt-1 text-sm font-medium text-stone-600">
                      De: Tu hijo Antony Stiven · {LETTER_CONTENT.dateLine}
                    </p>

                    <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-rose-800 px-6 py-3 text-sm sm:text-base font-bold text-amber-50 shadow-lg transition group-hover:bg-rose-700">
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      <span>Toca aquí para abrir tu carta</span>
                    </span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="letter-opened"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ type: 'spring', damping: 22, stiffness: 220 }}
                className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-amber-900/20 bg-[#fffdf8] p-6 sm:p-12 shadow-[0_28px_70px_rgba(92,51,23,0.22)]"
              >
                {/* Franja superior decorativa de papel artesanal */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-amber-900/15 pb-4">
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-800">
                    <MailOpen className="h-4 w-4" />
                    <span>{LETTER_CONTENT.dateLine}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full border border-stone-300 bg-stone-100 px-3.5 py-1 text-xs font-semibold text-stone-700 transition hover:bg-stone-200 active:scale-95"
                  >
                    Guardar en el sobre
                  </button>
                </div>

                <h3 className="font-hand text-3xl sm:text-4xl font-bold text-rose-900">
                  {LETTER_CONTENT.salutation}
                </h3>

                <div className="mt-5 space-y-5 text-base sm:text-lg leading-relaxed text-stone-800">
                  {LETTER_CONTENT.paragraphs.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.08 * i }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 border-t border-amber-900/15 pt-6">
                  <p className="inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-stone-900">
                    <span>{LETTER_CONTENT.closing}</span>
                    <Heart className="h-5 w-5 fill-rose-600 text-rose-600" />
                  </p>
                  <p className="mt-4 font-hand text-3xl sm:text-4xl font-bold text-stone-900">
                    {LETTER_CONTENT.signatureName}
                  </p>
                  <p className="text-sm font-medium text-stone-600">
                    {LETTER_CONTENT.signatureRole}
                  </p>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
