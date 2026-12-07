import React from 'react';
import { Coffee, Heart, Music, Sparkles } from 'lucide-react';
import { CHIBI_STICKERS, DIVIDER_PHRASES } from '../../data/family';
import { assetUrl } from '../../utils/assets';

interface SectionDividerProps {
  variant: 0 | 1 | 2 | 3 | 4;
}

const STYLES = [
  {
    bg: 'bg-gradient-to-r from-[#2c1a0e] via-[#1b3a24] to-[#2c1a0e] border-amber-400/25 text-amber-200',
    chibi: CHIBI_STICKERS.papaCafetero,
    icon: Coffee,
  },
  {
    bg: 'bg-gradient-to-r from-[#183322] via-[#5c2c16] to-[#183322] border-orange-300/25 text-orange-100',
    chibi: CHIBI_STICKERS.mamaSara,
    icon: Heart,
  },
  {
    bg: 'bg-gradient-to-r from-[#4b2314] via-[#1c1917] to-[#4b2314] border-amber-300/25 text-amber-100',
    chibi: CHIBI_STICKERS.mascotas,
    icon: Sparkles,
  },
  {
    bg: 'bg-gradient-to-r from-[#1c1917] via-[#4a1d28] to-[#1c1917] border-rose-300/25 text-rose-100',
    chibi: CHIBI_STICKERS.abrazo,
    icon: Heart,
  },
  {
    bg: 'bg-gradient-to-r from-[#3f1d28] via-[#1e1b4b] to-[#3f1d28] border-violet-300/25 text-violet-100',
    chibi: CHIBI_STICKERS.papaMusica,
    icon: Music,
  },
];

export const SectionDivider: React.FC<SectionDividerProps> = ({ variant }) => {
  const cfg = STYLES[variant];
  const phrases = DIVIDER_PHRASES[variant];
  const Icon = cfg.icon;
  const doubled = [...phrases, ...phrases];

  return (
    <div className={`relative z-10 overflow-hidden border-y py-3.5 ${cfg.bg}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-3">
        <div className="hidden sm:flex shrink-0 items-center gap-2 rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
          <img
            src={assetUrl(cfg.chibi.src)}
            alt={cfg.chibi.alt}
            className="h-9 w-9 object-contain"
            loading="lazy"
          />
          <span className="text-xs font-semibold tracking-wide">{cfg.chibi.label}</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee items-center gap-8">
            {doubled.map((phrase, idx) => (
              <span
                key={`${variant}-${idx}`}
                className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm sm:text-base font-medium tracking-wide"
              >
                <Icon className="h-4 w-4 shrink-0 text-amber-300" />
                <span>{phrase}</span>
                <span aria-hidden="true" className="ml-4 text-amber-400/50">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
