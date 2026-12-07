import React from 'react';
import { motion } from 'framer-motion';

export type KawaiiStickerKind =
  | 'girasol'
  | 'florCafeto'
  | 'mariposa'
  | 'motoCampo'
  | 'sobreAmor'
  | 'viniloNotas'
  | 'playaAtacames'
  | 'birrete';

interface KawaiiAnimatedStickerProps {
  kind: KawaiiStickerKind;
  className?: string;
}

export const KawaiiAnimatedSticker: React.FC<KawaiiAnimatedStickerProps> = ({
  kind,
  className = 'w-16 h-16',
}) => {
  if (kind === 'girasol') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`sticker-shadow ${className}`}
        animate={{ rotate: [-5, 5, -5], y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
      >
        <path d="M50 62 L50 94" stroke="#5C3415" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 82 Q34 72 30 82 Q38 92 50 84" fill="#6EE7B7" stroke="#5C3415" strokeWidth="3" />
        <path d="M50 76 Q66 66 70 76 Q62 86 50 78" fill="#4ADE80" stroke="#5C3415" strokeWidth="3" />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="19"
            rx="8"
            ry="15"
            fill="#FFE07D"
            stroke="#5C3415"
            strokeWidth="2.8"
            transform={`rotate(${i * 30} 50 42)`}
          />
        ))}
        <circle cx="50" cy="42" r="18" fill="#8B572A" stroke="#5C3415" strokeWidth="3.2" />
        <circle cx="43" cy="39" r="2.6" fill="#FFFDF5" />
        <circle cx="57" cy="39" r="2.6" fill="#FFFDF5" />
        <ellipse cx="38" cy="44" rx="3.2" ry="1.8" fill="#F28FA4" />
        <ellipse cx="62" cy="44" rx="3.2" ry="1.8" fill="#F28FA4" />
        <path d="M44 46 Q50 52 56 46" fill="none" stroke="#FFFDF5" strokeWidth="2.6" strokeLinecap="round" />
      </motion.svg>
    );
  }

  if (kind === 'florCafeto') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`sticker-shadow ${className}`}
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="50"
            cy="24"
            rx="12"
            ry="20"
            fill="#FFFDF5"
            stroke="#5C3415"
            strokeWidth="3.2"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="13" fill="#FFE07D" stroke="#5C3415" strokeWidth="3.2" />
        <circle cx="45" cy="48" r="2.2" fill="#5C3415" />
        <circle cx="55" cy="48" r="2.2" fill="#5C3415" />
        <path d="M46 53 Q50 57 54 53" fill="none" stroke="#5C3415" strokeWidth="2.4" strokeLinecap="round" />
      </motion.svg>
    );
  }

  if (kind === 'mariposa') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`sticker-shadow ${className}`}
        animate={{ y: [0, -7, 0], scaleX: [1, 0.84, 1] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
      >
        <ellipse cx="32" cy="38" rx="22" ry="18" fill="#FAD0D8" stroke="#5C3415" strokeWidth="3.2" />
        <ellipse cx="68" cy="38" rx="22" ry="18" fill="#FAD0D8" stroke="#5C3415" strokeWidth="3.2" />
        <ellipse cx="34" cy="64" rx="16" ry="14" fill="#FFE07D" stroke="#5C3415" strokeWidth="3.2" />
        <ellipse cx="66" cy="64" rx="16" ry="14" fill="#FFE07D" stroke="#5C3415" strokeWidth="3.2" />
        <rect x="45" y="30" width="10" height="44" rx="5" fill="#8B572A" stroke="#5C3415" strokeWidth="3" />
        <path d="M47 31 Q38 18 32 22" fill="none" stroke="#5C3415" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M53 31 Q62 18 68 22" fill="none" stroke="#5C3415" strokeWidth="2.8" strokeLinecap="round" />
      </motion.svg>
    );
  }

  if (kind === 'motoCampo') {
    return (
      <motion.svg
        viewBox="0 0 120 90"
        className={`sticker-shadow ${className}`}
        animate={{ y: [0, -3, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <circle cx="28" cy="64" r="16" fill="#4E2F18" stroke="#5C3415" strokeWidth="3" />
        <circle cx="28" cy="64" r="7" fill="#FFFDF5" stroke="#5C3415" strokeWidth="2.5" />
        <circle cx="90" cy="64" r="16" fill="#4E2F18" stroke="#5C3415" strokeWidth="3" />
        <circle cx="90" cy="64" r="7" fill="#FFFDF5" stroke="#5C3415" strokeWidth="2.5" />
        <path d="M28 64 L48 44 L76 44 L90 64" fill="none" stroke="#5C3415" strokeWidth="5" strokeLinecap="round" />
        <rect x="40" y="36" width="28" height="12" rx="6" fill="#52B788" stroke="#5C3415" strokeWidth="3" />
        <path d="M72 44 L80 28 L90 28" fill="none" stroke="#5C3415" strokeWidth="4" strokeLinecap="round" />
        <circle cx="92" cy="38" r="6" fill="#FFE07D" stroke="#5C3415" strokeWidth="2.5" />
        <path d="M12 42 C8 36 16 32 18 38 C20 32 28 36 24 42 L18 48 Z" fill="#F28FA4" stroke="#5C3415" strokeWidth="2" />
      </motion.svg>
    );
  }

  if (kind === 'sobreAmor') {
    return (
      <motion.svg
        viewBox="0 0 100 90"
        className={`sticker-shadow ${className}`}
        animate={{ y: [0, -5, 0], rotate: [-3, 3, -3] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
      >
        <rect x="10" y="22" width="80" height="54" rx="12" fill="#FFF9DF" stroke="#5C3415" strokeWidth="3.5" />
        <path d="M12 25 L50 54 L88 25" fill="#FFE07D" stroke="#5C3415" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="50" cy="52" r="11" fill="#F28FA4" stroke="#5C3415" strokeWidth="2.8" />
        <text x="50" y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFDF5">51</text>
      </motion.svg>
    );
  }

  if (kind === 'viniloNotas') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`sticker-shadow ${className}`}
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="40" fill="#4E2F18" stroke="#5C3415" strokeWidth="3.5" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#8B572A" strokeWidth="2" />
        <circle cx="50" cy="50" r="16" fill="#FFE07D" stroke="#5C3415" strokeWidth="3" />
        <circle cx="50" cy="50" r="4.5" fill="#FFFDF5" stroke="#5C3415" strokeWidth="2" />
      </motion.svg>
    );
  }

  if (kind === 'playaAtacames') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        className={`sticker-shadow ${className}`}
        animate={{ rotate: [-6, 6, -6], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      >
        <path
          d="M50 12 L60 36 L86 38 L66 55 L72 82 L50 68 L28 82 L34 55 L14 38 L40 36 Z"
          fill="#FFAD87"
          stroke="#5C3415"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="48" r="2.8" fill="#5C3415" />
        <circle cx="58" cy="48" r="2.8" fill="#5C3415" />
        <path d="M44 55 Q50 60 56 55" fill="none" stroke="#5C3415" strokeWidth="2.6" strokeLinecap="round" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={`sticker-shadow ${className}`}
      animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
      transition={{ repeat: Infinity, duration: 3.1, ease: 'easeInOut' }}
    >
      <polygon points="50,18 90,36 50,54 10,36" fill="#3B82F6" stroke="#5C3415" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M28 45 V66 Q50 76 72 66 V45" fill="#60A5FA" stroke="#5C3415" strokeWidth="3.2" />
      <path d="M84 39 V62" stroke="#FFE07D" strokeWidth="4" strokeLinecap="round" />
      <circle cx="84" cy="66" r="5" fill="#FFE07D" stroke="#5C3415" strokeWidth="2.5" />
      <circle cx="43" cy="56" r="2.4" fill="#5C3415" />
      <circle cx="57" cy="56" r="2.4" fill="#5C3415" />
      <path d="M45 61 Q50 65 55 61" fill="none" stroke="#5C3415" strokeWidth="2.2" strokeLinecap="round" />
    </motion.svg>
  );
};
