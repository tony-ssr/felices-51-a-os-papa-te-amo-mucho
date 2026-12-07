import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Menu, Music, Pause, Play, X } from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'raices', label: 'Raíces y Familia' },
  { id: 'galeria', label: 'Fotos' },
  { id: 'videos', label: 'Videos' },
  { id: 'carta', label: 'Carta' },
  { id: 'musica', label: 'Música' },
];

export const Navbar: React.FC = () => {
  const { isPlaying, togglePlay, currentSong } = useAudioPlayer();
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
          if (rect.top <= 140) current = item.id;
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
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3">
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/15 bg-stone-950/70 px-3.5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('inicio');
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 font-display text-base font-extrabold text-stone-950 shadow-md">
            51
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-base font-bold text-amber-50">
              Papá Antony
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-300/90">
              <Coffee className="h-3 w-3" />
              <span>1975 · 2026</span>
            </span>
          </div>
        </a>

        {/* Enlaces escritorio */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                  active ? 'text-stone-950' : 'text-amber-100/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300/35 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/25 active:scale-95"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-amber-300" /> : <Play className="h-3.5 w-3.5 text-amber-300" />}
            <span className="hidden sm:inline max-w-[125px] truncate">{currentSong.title}</span>
            <Music className={`h-3.5 w-3.5 text-emerald-300 ${isPlaying ? 'animate-pulse' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-amber-50 md:hidden active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Barra de progreso de lectura */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full bg-gradient-to-r from-amber-300 via-emerald-400 to-rose-400 transition-[width] duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </nav>

      {/* Menú móvil translúcido */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 bg-stone-950/90 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                      active
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-white/5 text-amber-100 hover:bg-white/15'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
