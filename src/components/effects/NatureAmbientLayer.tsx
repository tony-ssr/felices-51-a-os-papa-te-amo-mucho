import React, { useEffect, useRef } from 'react';
import type { SeasonMode } from '../../types';
import { SEASON_THEMES } from './SeasonalLeafCursor';

interface NatureAmbientLayerProps {
  season: SeasonMode;
}

interface AmbientItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  sway: number;
  kind: 'sunflower' | 'blossom' | 'leaf' | 'sparkle';
  color: string;
}

export const NatureAmbientLayer: React.FC<NatureAmbientLayerProps> = ({ season }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const seasonRef = useRef<SeasonMode>(season);

  useEffect(() => {
    seasonRef.current = season;
  }, [season]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const items: AmbientItem[] = Array.from({ length: 24 }, (_, idx) => {
      const r = idx % 4;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.22 + Math.random() * 0.42,
        size: 7 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.012,
        sway: Math.random() * Math.PI * 2,
        kind: r === 0 ? 'sunflower' : r === 1 ? 'blossom' : r === 2 ? 'leaf' : 'sparkle',
        color: SEASON_THEMES[season].leaves[idx % 5],
      };
    });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const palette = SEASON_THEMES[seasonRef.current].leaves;

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.sway += 0.025;
        it.x += it.vx + Math.sin(it.sway) * 0.3;
        it.y += it.vy;
        it.rot += it.vrot;

        if (it.y > window.innerHeight + 25) {
          it.y = -25;
          it.x = Math.random() * window.innerWidth;
          it.color = palette[i % palette.length];
        }
        if (it.x > window.innerWidth + 25) it.x = -25;
        if (it.x < -25) it.x = window.innerWidth + 25;

        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.globalAlpha = 0.52;

        if (it.kind === 'sunflower') {
          ctx.fillStyle = '#FFE07D';
          for (let p = 0; p < 8; p++) {
            ctx.rotate(Math.PI / 4);
            ctx.beginPath();
            ctx.ellipse(it.size * 0.48, 0, it.size * 0.35, it.size * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#8B572A';
          ctx.beginPath();
          ctx.arc(0, 0, it.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else if (it.kind === 'blossom') {
          ctx.fillStyle = '#FFFDF5';
          ctx.strokeStyle = '#F28FA4';
          ctx.lineWidth = 0.8;
          for (let p = 0; p < 5; p++) {
            ctx.rotate((Math.PI * 2) / 5);
            ctx.beginPath();
            ctx.ellipse(it.size * 0.38, 0, it.size * 0.32, it.size * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.arc(0, 0, it.size * 0.18, 0, Math.PI * 2);
          ctx.fill();
        } else if (it.kind === 'leaf') {
          ctx.fillStyle = palette[i % palette.length];
          ctx.beginPath();
          ctx.moveTo(-it.size * 0.75, 0);
          ctx.quadraticCurveTo(0, -it.size * 0.55, it.size * 0.75, 0);
          ctx.quadraticCurveTo(0, it.size * 0.55, -it.size * 0.75, 0);
          ctx.fill();
        } else {
          ctx.fillStyle = '#F4C95D';
          ctx.beginPath();
          ctx.moveTo(0, -it.size * 0.65);
          ctx.quadraticCurveTo(0, 0, it.size * 0.65, 0);
          ctx.quadraticCurveTo(0, 0, 0, it.size * 0.65);
          ctx.quadraticCurveTo(0, 0, -it.size * 0.65, 0);
          ctx.quadraticCurveTo(0, 0, 0, -it.size * 0.65);
          ctx.fill();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
};
