import React from 'react';
import { DIVIDER_PHRASES } from '../../data/family';
import { assetUrl } from '../../utils/assets';

interface SectionDividerProps {
  variant: 0 | 1 | 2 | 3 | 4;
}

const RIBBON_COLORS = [
  'bg-[#FFE8A3]',
  'bg-[#D8F3DC]',
  'bg-[#E0F2FE]',
  'bg-[#FAD0D8]',
  'bg-[#EDE9FE]',
];

export const SectionDivider: React.FC<SectionDividerProps> = ({ variant }) => {
  const items = DIVIDER_PHRASES[variant];
  const doubled = [...items, ...items];

  return (
    <div
      className={`relative z-20 overflow-hidden border-y-[2.5px] border-[#5C3415] py-3 ${RIBBON_COLORS[variant]}`}
    >
      <div className="animate-marquee items-center gap-4 px-2">
        {doubled.map((item, idx) => (
          <div
            key={`${variant}-${idx}`}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[#5C3415] bg-[#FFFDF5] px-4 py-1.5 shadow-[0_3px_0_#5C3415]"
          >
            <img
              src={assetUrl(item.sticker)}
              alt=""
              loading="lazy"
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-xs sm:text-sm font-bold text-[#43240D]">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
