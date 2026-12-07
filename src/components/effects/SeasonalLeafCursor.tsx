import React, { useEffect, useRef, useState } from 'react';
import type { SeasonMode } from '../../types';

interface SeasonalLeafCursorProps {
  season: SeasonMode;
}

interface FallingLeaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  veinColor: string;
  rot: number;
  vrot: number;
  swayPhase: number;
  swaySpeed: number;
  isBlossom: boolean;
}

export const SEASON_THEMES: Record<
  SeasonMode,
  {
    label: string;
    emoji: string;
    mainLeaf: string;
    vein: string;
    pillBg: string;
    leaves: string[];
  }
> = {
  primavera: {
    label: 'Primavera',
    emoji: '🌱',
    mainLeaf: '#4ADE80',
    vein: '#166534',
    pillBg: '#DCFCE7',
    leaves: ['#4ADE80', '#86EFAC', '#F472B6', '#FDE047', '#A7F3D0'],
  },
  verano: {
    label: 'Verano Cafetal',
    emoji: '☀️',
    mainLeaf: '#22C55E',
    vein: '#14532D',
    pillBg: '#FEF3C7',
    leaves: ['#22C55E', '#16A34A', '#FACC15', '#EF4444', '#84CC16'],
  },
  otono: {
    label: 'Otoño',
    emoji: '🍂',
    mainLeaf: '#F97316',
    vein: '#7C2D12',
    pillBg: '#FFEDD5',
    leaves: ['#F97316', '#F59E0B', '#DC2626', '#EA580C', '#FBBF24'],
  },
  invierno: {
    label: 'Invierno Andino',
    emoji: '❄️',
    mainLeaf: '#38BDF8',
    vein: '#0C4A6E',
    pillBg: '#E0F2FE',
    leaves: ['#38BDF8', '#7DD3FC', '#67E8F9', '#A5F3FC', '#BAE6FD'],
  },
};

export const SeasonalLeafCursor: React.FC<SeasonalLeafCursorProps> = ({ season }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorWrapRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const seasonRef = useRef<SeasonMode>(season);

  useEffect(() => {
    seasonRef.current = season;
  }, [season]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setHasFinePointer(fine && !reduced);

    if (fine && !reduced) {
      document.body.classList.add('custom-leaf-cursor');
    } else {
      document.body.classList.remove('custom-leaf-cursor');
    }

    const canvas = canvasRef.current;
    if (!canvas || reduced) {
      return () => document.body.classList.remove('custom-leaf-cursor');
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => document.body.classList.remove('custom-leaf-cursor');
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const leaves: FallingLeaf[] = [];
    let pointerX = -200;
    let pointerY = -200;
    let prevX = -200;
    let prevY = -200;
    let cursorX = -200;
    let cursorY = -200;
    let cursorTilt = -18;
    let targetTilt = -18;
    let cursorScale = 1;
    let targetScale = 1;
    let lastEmit = 0;

    const spawnLeaves = (x: number, y: number, count: number, burst = false) => {
      const palette = SEASON_THEMES[seasonRef.current];
      for (let i = 0; i < count; i++) {
        if (leaves.length > 140) leaves.shift();
        const angle = burst ? Math.random() * Math.PI * 2 : Math.PI * 0.35 + Math.random() * Math.PI * 0.35;
        const speed = burst ? 1.5 + Math.random() * 3.6 : 0.4 + Math.random() * 1.1;
        const color = palette.leaves[Math.floor(Math.random() * palette.leaves.length)];
        leaves.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed * (burst ? 1 : 0.8),
          vy: burst ? Math.sin(angle) * speed - 1.2 : 0.65 + Math.random() * 1.15,
          size: burst ? 7 + Math.random() * 6 : 6 + Math.random() * 5,
          alpha: 1,
          decay: burst ? 0.015 + Math.random() * 0.01 : 0.012 + Math.random() * 0.008,
          color,
          veinColor: '#5C3415',
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.08,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.06 + Math.random() * 0.06,
          isBlossom: seasonRef.current === 'primavera' && Math.random() < 0.25,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      prevX = pointerX;
      prevY = pointerY;
      pointerX = e.clientX;
      pointerY = e.clientY;

      const dx = pointerX - prevX;
      if (prevX > -100 && Math.abs(dx) > 0.5) {
        targetTilt = Math.max(-45, Math.min(25, -16 + dx * 0.85));
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="button"], input, label'));
      targetScale = interactive ? 1.26 : 1;

      const dist = prevX > -100 ? Math.hypot(pointerX - prevX, pointerY - prevY) : 0;
      const now = performance.now();
      if (now - lastEmit > (dist > 14 ? 26 : 56)) {
        lastEmit = now;
        spawnLeaves(pointerX, pointerY, dist > 20 ? 2 : 1, false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      targetScale = 0.86;
      spawnLeaves(pointerX, pointerY, e.pointerType === 'touch' ? 12 : 10, true);
    };

    const onPointerUp = () => {
      targetScale = 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (fine && cursorWrapRef.current && pointerX > -100) {
        cursorX += (pointerX - cursorX) * 0.34;
        cursorY += (pointerY - cursorY) * 0.34;
        cursorTilt += (targetTilt - cursorTilt) * 0.16;
        cursorScale += (targetScale - cursorScale) * 0.22;
        cursorWrapRef.current.style.transform = `translate3d(${cursorX - 6}px, ${cursorY - 4}px, 0) rotate(${cursorTilt.toFixed(1)}deg) scale(${cursorScale.toFixed(2)})`;
        cursorWrapRef.current.style.opacity = '1';
      }

      for (let i = leaves.length - 1; i >= 0; i--) {
        const lf = leaves[i];
        lf.swayPhase += lf.swaySpeed;
        lf.x += lf.vx + Math.sin(lf.swayPhase) * 0.65;
        lf.y += lf.vy;
        lf.vy = Math.min(2.1, lf.vy + 0.018);
        lf.rot += lf.vrot;
        lf.alpha -= lf.decay;

        if (lf.alpha <= 0 || lf.y > window.innerHeight + 30) {
          leaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, lf.alpha);
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);

        if (lf.isBlossom) {
          ctx.fillStyle = lf.color;
          ctx.strokeStyle = lf.veinColor;
          ctx.lineWidth = 1;
          for (let p = 0; p < 5; p++) {
            ctx.rotate((Math.PI * 2) / 5);
            ctx.beginPath();
            ctx.ellipse(lf.size * 0.35, 0, lf.size * 0.32, lf.size * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.fillStyle = '#FFE07D';
          ctx.beginPath();
          ctx.arc(0, 0, lf.size * 0.16, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Hoja ilustrada con nervadura central
          const s = lf.size;
          ctx.fillStyle = lf.color;
          ctx.strokeStyle = lf.veinColor;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(-s, 0);
          ctx.quadraticCurveTo(0, -s * 0.85, s, 0);
          ctx.quadraticCurveTo(0, s * 0.85, -s, 0);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(-s * 0.72, 0);
          ctx.lineTo(s * 0.72, 0);
          ctx.stroke();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('custom-leaf-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const theme = SEASON_THEMES[season];

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[130]"
      />
      {hasFinePointer && (
        <div
          ref={cursorWrapRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[140] opacity-0 transition-opacity duration-200"
          style={{ transformOrigin: '6px 4px', filter: 'drop-shadow(0 3px 5px rgba(92,52,21,0.28))' }}
        >
          <svg width="34" height="34" viewBox="0 0 36 36">
            {/* Tallo de la hoja */}
            <path
              d="M4 4 Q8 9 11 12"
              fill="none"
              stroke="#5C3415"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Cuerpo de la hoja cambiando suavemente de color según estación */}
            <path
              d="M10 10 C18 6, 30 12, 32 30 C16 28, 7 20, 10 10 Z"
              fill={theme.mainLeaf}
              stroke="#5C3415"
              strokeWidth="2.4"
              strokeLinejoin="round"
              style={{ transition: 'fill 450ms ease' }}
            />
            {/* Nervadura y brillo */}
            <path
              d="M11 11 Q20 19 29 27"
              fill="none"
              stroke={theme.vein}
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ transition: 'stroke 450ms ease' }}
            />
            <path
              d="M18 16 L24 14 M22 20 L27 19 M16 17 L15 22"
              fill="none"
              stroke={theme.vein}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <ellipse cx="16" cy="12" rx="3" ry="1.3" fill="#FFFFFF" opacity="0.55" transform="rotate(20 16 12)" />
          </svg>
        </div>
      )}
    </>
  );
};
