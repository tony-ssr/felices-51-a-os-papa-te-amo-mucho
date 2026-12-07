import React from 'react';

export const FluffyClouds: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${className}`}>
    <svg
      viewBox="0 0 1200 180"
      className="h-32 sm:h-44 w-full animate-cloud-drift opacity-90"
      preserveAspectRatio="none"
    >
      <g fill="#FFFFFF" stroke="#5C3415" strokeWidth="3">
        <path d="M90 105 C70 105 62 82 82 74 C82 54 114 48 128 64 C144 50 174 60 172 80 C188 82 188 105 168 105 Z" />
        <path d="M480 82 C464 82 456 64 472 56 C474 38 504 34 516 48 C530 36 558 44 556 62 C572 64 570 82 552 82 Z" />
        <path d="M950 112 C928 112 920 88 942 78 C944 56 978 50 994 68 C1012 52 1044 62 1042 84 C1060 88 1058 112 1036 112 Z" />
      </g>
    </svg>
  </div>
);

export const NarinoHillsScenery: React.FC<{ variant?: 'green' | 'meadow' | 'warm' }> = ({
  variant = 'green',
}) => {
  const colors =
    variant === 'meadow'
      ? { back: '#A7F3D0', mid: '#6EE7B7', front: '#34D399' }
      : variant === 'warm'
      ? { back: '#FDE68A', mid: '#A7F3D0', front: '#52B788' }
      : { back: '#86EFAC', mid: '#4ADE80', front: '#22C55E' };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-44 overflow-hidden">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="h-full w-full">
        {/* Loma trasera */}
        <path
          d="M0,120 C220,35 440,150 700,82 C960,15 1200,130 1440,68 L1440,220 L0,220 Z"
          fill={colors.back}
          stroke="#5C3415"
          strokeWidth="3"
        />
        {/* Loma media */}
        <path
          d="M0,155 C260,85 520,185 780,122 C1060,65 1240,165 1440,115 L1440,220 L0,220 Z"
          fill={colors.mid}
          stroke="#5C3415"
          strokeWidth="3"
        />
        {/* Pradera frontal con matas de cafeto y flores */}
        <path
          d="M0,185 C300,135 580,205 900,155 C1150,125 1300,190 1440,162 L1440,220 L0,220 Z"
          fill={colors.front}
          stroke="#5C3415"
          strokeWidth="3"
        />
        {/* Granos rojos de café y flores silvestres dibujados */}
        {[120, 310, 560, 820, 1090, 1320].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${178 + (i % 2) * 10})`}>
            <circle cx="0" cy="0" r="6" fill="#EF4444" stroke="#5C3415" strokeWidth="2" />
            <circle cx="11" cy="5" r="5" fill="#FFE07D" stroke="#5C3415" strokeWidth="2" />
            <circle cx="-12" cy="6" r="5" fill="#FFFDF5" stroke="#5C3415" strokeWidth="2" />
          </g>
        ))}
      </svg>
    </div>
  );
};
