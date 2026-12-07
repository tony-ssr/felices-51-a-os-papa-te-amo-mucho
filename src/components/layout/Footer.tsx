import React from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart, PartyPopper } from 'lucide-react';
import { DAD_PROFILE } from '../../data/family';
import { assetUrl } from '../../utils/assets';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';

interface FooterProps {
  onReplayWelcome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayWelcome }) => {
  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 110,
        spread: 110,
        origin: { y: 0.85 },
        colors: ['#FFE07D', '#52B788', '#F28FA4', '#F97316', '#38BDF8'],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <footer className="relative z-20 overflow-hidden border-t-[2.5px] border-[#5C3415] bg-[#FFE8A3] px-4 pb-28 pt-14 text-center text-[#4E2F18] sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center justify-center gap-4 sm:gap-7">
          <KawaiiAnimatedSticker kind="girasol" className="h-14 w-14 sm:h-16 sm:w-16" />
          <img
            src={assetUrl('media/chibis/chibi-familia-celebracion.webp')}
            alt="Nuestra familia celebrando tus 51 años"
            className="sticker-shadow h-24 sm:h-28 w-auto"
          />
          <KawaiiAnimatedSticker kind="florCafeto" className="h-14 w-14 sm:h-16 sm:w-16" />
        </div>

        <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#43240D]">
          ¡Felices 51 años, {DAD_PROFILE.fullName}!
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base font-semibold leading-relaxed text-[#5C3A21]">
          Hecho con todo mi cariño desde el Sur de Nariño para ti, papá, de parte de tu hijo {DAD_PROFILE.author}, junto a mi mamá Maricel, mi hermana Sara, mi abuela Elba, Blue, Rafa, Luna y Aurora.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={triggerCelebration}
            className="campo-btn inline-flex items-center gap-2 rounded-full bg-[#FFFDF5] px-5 py-2.5 text-sm font-display font-bold text-[#43240D]"
          >
            <PartyPopper className="h-4 w-4 text-[#D97706]" />
            <span>Lluvia de hojas y confeti 🌿</span>
          </button>
          <button
            type="button"
            onClick={onReplayWelcome}
            className="campo-btn inline-flex items-center gap-2 rounded-full bg-[#FAD0D8] px-5 py-2.5 text-sm font-display font-bold text-[#43240D]"
          >
            <Gift className="h-4 w-4 text-[#E11D48]" />
            <span>Volver a ver la portada inicial</span>
          </button>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415]/35 bg-[#FFFDF5]/80 px-4 py-1 text-xs font-bold text-[#5C3A21]">
          <span>11 de diciembre de 1975</span>
          <Heart className="h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" />
          <span>11 de diciembre de 2026</span>
        </p>
      </div>
    </footer>
  );
};
