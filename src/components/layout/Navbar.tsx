import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Menu, Sparkles, X } from 'lucide-react';
import type { SeasonMode } from '../../types';
import { assetUrl } from '../../utils/assets';
import { SEASON_THEMES } from '../effects/SeasonalLeafCursor';

interface NavbarProps {
  season: SeasonMode;
  onCycleSeason: () => void;
  showCompanions: boolean;
  onToggleCompanions: () => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'raices', label: 'Historia' },
  { id: 'galeria', label: 'Fotos' },
  { id: 'videos', label: 'Videos' },
  { id: 'razones', label: '51 Razones' },
  { id: 'carta', label: 'Carta' },
  { id: 'musica', label: 'Música' },
];

export const Navbar: React.FC<NavbarProps> = ({
  season,
  onCycleSeason,
  showCompanions,
  onToggleCompanions,
}) => {
  const [activeId, setActiveId] = useState('inicio');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);

      let current = 'inicio';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const celebrate = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 95,
        origin: { y: 0.2 },
        colors: ['#FFE07D', '#52B788', '#F28FA4', '#F97316', '#38BDF8'],
      });
    } catch {
      // Ignore
    }
  };

  const seasonTheme = SEASON_THEMES[season];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-5 sm:pt-3">
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-hidden rounded-full border-[2.5px] border-[#5C3415] bg-[#FFFDF5]/95 px-3 py-1.5 shadow-[0_5px_0_#5C3415] backdrop-blur-md"
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('inicio');
          }}
          className="flex shrink-0 items-center gap-2 rounded-full bg-[#FFF5CC] px-2.5 py-1 border-2 border-[#5C3415]/30"
        >
          <img
            src={assetUrl('media/chibis/sticker-taza-cafe-sombrero.webp')}
            alt=""
            className="h-7 w-7 object-contain"
          />
          <span className="font-display text-sm font-bold text-[#43240D]">
            51 Años ☕
          </span>
        </a>

        {/* Enlaces en escritorio */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative rounded-full px-3 py-1 text-sm font-display font-semibold transition ${
                  active
                    ? 'bg-[#FFE07D] text-[#43240D] border-2 border-[#5C3415]'
                    : 'text-[#5C3A21] hover:bg-[#FFF5CC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Selector interactivo de estación del cursor */}
          <button
            type="button"
            onClick={onCycleSeason}
            title="Cambiar la estación de las hojas del cursor"
            className="campo-btn inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-1 text-xs font-display font-bold text-[#43240D]"
            style={{ backgroundColor: seasonTheme.pillBg }}
          >
            <span>{seasonTheme.emoji}</span>
            <span className="hidden sm:inline">{seasonTheme.label}</span>
          </button>

          {/* Mostrar/Ocultar chibis flotantes */}
          <button
            type="button"
            onClick={onToggleCompanions}
            title="Mostrar u ocultar compañeritos flotantes"
            className={`campo-btn hidden sm:inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-display font-bold text-[#43240D] ${
              showCompanions ? 'bg-[#EDF9F1]' : 'bg-[#FFFDF5]'
            }`}
          >
            <span>🐾</span>
            <span className="hidden xl:inline">Chibis</span>
          </button>

          <button
            type="button"
            onClick={celebrate}
            className="campo-btn inline-flex items-center gap-1 rounded-full bg-[#FFE07D] px-3 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
            <span className="hidden sm:inline">¡Celebrar!</span>
            <span>🌿</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="campo-btn inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAD0D8] text-[#43240D] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Barra multicolor de progreso de lectura en el borde inferior */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 bottom-0 h-[3px] rounded-full bg-[#F4C95D]/25">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#52B788] via-[#F59E0B] to-[#F28FA4] transition-[width] duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </nav>

      {/* Menú móvil estilo cuento */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="campo-card mx-auto mt-2 max-w-md rounded-3xl p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-2xl border-2 px-3 py-2 text-left text-sm font-display font-bold transition ${
                      active
                        ? 'border-[#5C3415] bg-[#FFE07D] text-[#43240D]'
                        : 'border-[#5C3415]/20 bg-[#FFF9DF] text-[#5C3A21]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onToggleCompanions();
                  setMobileOpen(false);
                }}
                className="col-span-2 rounded-2xl border-2 border-[#5C3415]/30 bg-[#EDF9F1] px-3 py-2 text-center text-sm font-display font-bold text-[#2D6A4F]"
              >
                {showCompanions ? '🐾 Ocultar chibis flotantes' : '🐾 Mostrar chibis flotantes'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
