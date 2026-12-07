import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS } from '../../data/family';
import { LETTER_CONTENT } from '../../data/letter';
import { assetUrl } from '../../utils/assets';
import { DraggableChibi } from '../effects/DraggableChibi';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';

export const LetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen(true);
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 55,
        spread: 85,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#FFE07D', '#F28FA4', '#52B788', '#F97316'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="carta"
      className="bg-polka-amanecer relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 text-[#4E2F18]"
    >
      <div className="relative z-20 mx-auto max-w-4xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D] shadow-[0_3px_0_#5C3415]">
            <Mail className="h-4 w-4 text-[#E11D48]" />
            <span>{LETTER_CONTENT.eyebrow}</span>
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            {LETTER_CONTENT.headline} 💌
          </h2>
        </div>

        <div className="mt-8 flex justify-center">
          <DraggableChibi sticker={CHIBI_STICKERS.abrazo} sizeClass="w-32 sm:w-40" />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope-closed"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ type: 'spring', damping: 22, stiffness: 240 }}
                className="mx-auto max-w-lg"
              >
                <div className="campo-card rounded-[2rem] bg-[#FFF5CC] p-5 sm:p-8 text-center">
                  {/* Recuadro interior punteado estilo postal */}
                  <div className="relative rounded-3xl border-2 border-dashed border-[#8B572A] bg-[#FFFDF5] px-5 py-8 sm:px-8">
                    <div className="absolute right-4 top-4 hidden sm:block">
                      <KawaiiAnimatedSticker kind="sobreAmor" className="h-12 w-12" />
                    </div>

                    <button
                      type="button"
                      onClick={handleOpen}
                      aria-label="Abrir carta para papá"
                      className="group inline-flex flex-col items-center focus:outline-none"
                    >
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-[#5C3415] bg-[#FFE07D] shadow-[0_5px_0_#5C3415] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <img
                          src={assetUrl('media/chibis/sticker-torta-51-globos.webp')}
                          alt="Sello 51"
                          className="h-16 w-16 object-contain"
                        />
                      </div>

                      <p className="mt-5 font-hand text-3xl sm:text-4xl font-bold text-[#43240D]">
                        Para: Papá Antony Nativel
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-[#8B572A]">
                        De: Tu hijo Antony Stiven · {LETTER_CONTENT.dateLine}
                      </p>

                      <span className="campo-btn mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFE07D] px-6 py-3 text-sm sm:text-base font-display font-bold text-[#43240D]">
                        <Sparkles className="h-4 w-4 text-[#E11D48]" />
                        <span>Toca aquí para abrir tu carta 💛</span>
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="letter-opened"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ type: 'spring', damping: 22, stiffness: 220 }}
                className="campo-card bg-paper-letter relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] p-6 sm:p-11"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[#C08552]/50 pb-4">
                  <span className="inline-flex items-center gap-2 font-hand text-2xl font-bold text-[#8B572A]">
                    <MailOpen className="h-5 w-5 text-[#E11D48]" />
                    <span>{LETTER_CONTENT.dateLine}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="campo-btn rounded-full bg-[#FFF5CC] px-4 py-1.5 text-xs font-display font-bold text-[#43240D]"
                  >
                    Guardar en el sobre
                  </button>
                </div>

                <h3 className="font-hand text-3xl sm:text-4xl font-bold text-[#B45309]">
                  {LETTER_CONTENT.salutation}
                </h3>

                <div className="mt-5 space-y-5 text-base sm:text-lg font-semibold leading-[34px] text-[#4E2F18]">
                  {LETTER_CONTENT.paragraphs.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.06 * i }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 border-t-2 border-dashed border-[#C08552]/50 pt-6">
                  <p className="inline-flex items-center gap-2 text-base sm:text-lg font-display font-bold text-[#43240D]">
                    <span>{LETTER_CONTENT.closing}</span>
                    <Heart className="h-5 w-5 fill-[#E11D48] text-[#E11D48]" />
                  </p>
                  <p className="mt-3 font-hand text-3xl sm:text-4xl font-bold text-[#43240D]">
                    {LETTER_CONTENT.signatureName}
                  </p>
                  <p className="text-sm font-bold text-[#8B572A]">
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
