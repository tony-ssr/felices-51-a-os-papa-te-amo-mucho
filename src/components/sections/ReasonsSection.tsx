import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Search, Sparkles, Wand2 } from 'lucide-react';
import { REASON_CATEGORIES, REASONS_51 } from '../../data/reasons';
import type { ReasonItem } from '../../types';
import { assetUrl } from '../../utils/assets';

const CARD_PASTELS = [
  'bg-[#FFFDF5]',
  'bg-[#FFF5CC]',
  'bg-[#EDF9F1]',
  'bg-[#FFF0F3]',
  'bg-[#EFF8FF]',
  'bg-[#F5F0FF]',
];

export const ReasonsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const [randomReason, setRandomReason] = useState<ReasonItem | null>(REASONS_51[0]);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REASONS_51.filter((r) => {
      const catOk = selectedCategory === 'Todas' || r.category === selectedCategory;
      const qOk =
        !q || r.text.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  const visible = showAll || query.trim() !== '' || selectedCategory !== 'Todas'
    ? filtered
    : filtered.slice(0, 12);

  const pickRandomReason = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = REASONS_51[Math.floor(Math.random() * REASONS_51.length)];
    setRandomReason(next);
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 30,
        spread: 65,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#FFE07D', '#F28FA4', '#52B788', '#38BDF8'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="razones"
      className="bg-polka-flores relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 text-[#4E2F18]"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D] shadow-[0_3px_0_#5C3415]">
            <Heart className="h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
            <span>51 razones por tus 51 años</span>
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            51 razones por las que te amo, papá ✨
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg font-semibold text-[#5C3A21]">
            Cada una nace de lo que eres: tu trabajo en el campo, tu risa, tus valores, tu apoyo en mis estudios y el amor que le das a nuestra casa.
          </p>

          <button
            type="button"
            onClick={pickRandomReason}
            className="campo-btn mt-6 inline-flex items-center gap-2 rounded-full bg-[#FAD0D8] px-6 py-3 text-sm sm:text-base font-display font-bold text-[#43240D]"
          >
            <Wand2 className="h-4 w-4 text-[#E11D48]" />
            <span>Sacar una razón mágica al azar</span>
            <Sparkles className="h-4 w-4 text-[#D97706]" />
          </button>
        </div>

        {/* Tarjeta destacada de razón aleatoria */}
        <AnimatePresence mode="wait">
          {randomReason && (
            <motion.div
              key={randomReason.id}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
              className="campo-card mx-auto mt-7 flex max-w-2xl items-center gap-4 rounded-3xl bg-[#FFFDF5] p-5"
            >
              <img
                src={assetUrl('media/chibis/sticker-taza-cafe-sombrero.webp')}
                alt=""
                className="sticker-shadow hidden sm:block h-20 w-20 shrink-0 object-contain"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-3 py-0.5 text-xs font-display font-bold text-[#43240D]">
                  <span>Razón #{randomReason.id}</span>
                  <span>·</span>
                  <span>{randomReason.category}</span>
                  <span>{randomReason.emoji}</span>
                </span>
                <p className="mt-2.5 font-display text-base sm:text-lg font-semibold leading-relaxed text-[#43240D]">
                  {randomReason.text}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buscador y filtros */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B572A]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar (ej. Blue, Atacames, tinto, grado)..."
              aria-label="Buscar razón por palabra"
              className="w-full rounded-full border-[2.5px] border-[#5C3415] bg-[#FFFDF5] py-2.5 pl-11 pr-4 text-sm font-bold text-[#43240D] shadow-[0_3px_0_#5C3415] placeholder:text-[#8B572A]/70 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {REASON_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`campo-btn rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-display font-bold ${
                    active ? 'bg-[#FFE07D] text-[#43240D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuadrícula de razones */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((reason, idx) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25 }}
              className={`campo-card flex flex-col justify-between rounded-3xl p-4 sm:p-5 ${
                CARD_PASTELS[idx % CARD_PASTELS.length]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-2.5 py-0.5 font-display text-xs font-bold text-[#43240D]">
                    #{reason.id} · {reason.category}
                  </span>
                  <span className="text-lg">{reason.emoji}</span>
                </div>
                <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-[#4E2F18]">
                  {reason.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && query.trim() === '' && selectedCategory === 'Todas' && filtered.length > 12 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="campo-btn rounded-full bg-[#FFE07D] px-7 py-3 text-sm sm:text-base font-display font-bold text-[#43240D]"
            >
              Ver todas las 51 razones ({filtered.length - 12} más)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
