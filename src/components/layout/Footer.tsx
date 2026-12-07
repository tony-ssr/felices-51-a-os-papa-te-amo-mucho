import React from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart, PartyPopper } from 'lucide-react';
import { DAD_PROFILE } from '../../data/family';

interface FooterProps {
  onReplayWelcome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayWelcome }) => {
  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.85 },
        colors: ['#fbbf24', '#52b788', '#fb7185', '#fef08a'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0d160f] px-4 pb-28 pt-14 text-center text-amber-100/90 sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-hand text-3xl text-amber-300">
          ¡Felices 51 años, {DAD_PROFILE.fullName}!
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-amber-100/75">
          Hecho a mano con orgullo desde el Sur de Nariño por tu hijo {DAD_PROFILE.author}, junto a mamá Maricel, Sara Sofía, la abuela Elba, Blue, Rafa, Luna y Aurora.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={triggerCelebration}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-stone-950 shadow-lg transition hover:brightness-105 active:scale-95"
          >
            <PartyPopper className="h-4 w-4" />
            <span>Lanzar confeti por papá</span>
          </button>
          <button
            type="button"
            onClick={onReplayWelcome}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-amber-100 transition hover:bg-white/15 active:scale-95"
          >
            <Gift className="h-4 w-4 text-amber-300" />
            <span>Ver portada de regalo otra vez</span>
          </button>
        </div>

        <p className="mt-8 inline-flex items-center gap-1.5 text-xs text-amber-200/55">
          <span>11 de diciembre de 1975</span>
          <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
          <span>11 de diciembre de 2026</span>
        </p>
      </div>
    </footer>
  );
};
