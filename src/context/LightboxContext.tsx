import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export interface LightboxImageItem {
  id: string;
  src: string;
  title: string;
  dateLabel?: string;
  message: string;
  people?: string[];
}

interface LightboxContextValue {
  openLightbox: (items: LightboxImageItem[], startIndex?: number) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<LightboxImageItem[]>([]);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = useCallback((list: LightboxImageItem[], startIndex = 0) => {
    if (!list.length) return;
    setItems(list);
    setIndex(Math.max(0, Math.min(startIndex, list.length - 1)));
    setIsOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
  }, []);

  const step = useCallback(
    (delta: number) => {
      if (!items.length) return;
      setIndex((prev) => (prev + delta + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeLightbox, step]);

  const active = isOpen && items[index] ? items[index] : null;

  const sendHug = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 34,
        spread: 70,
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
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#4E2F18]/65 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 24, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (dx > 48) step(-1);
                if (dx < -48) step(1);
                touchStartX.current = null;
              }}
              className="campo-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] md:flex-row"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Cerrar fotografía"
                className="campo-btn absolute right-3.5 top-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE07D] text-[#43240D]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex flex-1 items-center justify-center bg-[#FFF5CC] p-3 sm:p-5">
                <img
                  src={assetUrl(active.src)}
                  alt={active.title}
                  className="max-h-[52vh] md:max-h-[80vh] w-auto rounded-2xl border-2 border-[#5C3415] object-contain shadow-lg"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Foto anterior"
                      className="campo-btn absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Foto siguiente"
                      className="campo-btn absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex w-full flex-col justify-between bg-[#FFFDF5] p-5 sm:p-6 md:w-80 border-t-[2.5px] md:border-t-0 md:border-l-[2.5px] border-[#5C3415]">
                <div className="overflow-y-auto pr-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {active.dateLabel && (
                      <span className="inline-block rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-3 py-0.5 text-xs font-bold text-[#43240D]">
                        {active.dateLabel}
                      </span>
                    )}
                    {items.length > 1 && (
                      <span className="rounded-full border border-[#5C3415]/40 bg-[#FFF3F6] px-2.5 py-0.5 text-xs font-semibold text-[#5C3A21]">
                        {index + 1} / {items.length}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#43240D]">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#5C3A21]">
                    {active.message}
                  </p>

                  {active.people && active.people.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {active.people.map((person) => (
                        <span
                          key={person}
                          className="rounded-full border border-[#5C3415]/40 bg-[#EDF9F1] px-2.5 py-0.5 text-xs font-bold text-[#2D6A4F]"
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={sendHug}
                  className="campo-btn mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FAD0D8] px-4 py-3 text-sm font-bold text-[#43240D]"
                >
                  <Heart className="h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
                  <span>Mandar un abrazo por esta foto</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
};

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox debe usarse dentro de LightboxProvider');
  return ctx;
}
