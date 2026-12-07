import React, { useEffect, useRef } from 'react';

export type FieldTheme = 'dawn' | 'forest' | 'terracotta' | 'cinema' | 'parchment' | 'twilight';

interface CoffeeFieldCanvasProps {
  theme: FieldTheme;
  density?: number;
  className?: string;
}

interface Item3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rot: number;
  vrot: number;
  size: number;
  kind: 'leaf' | 'blossom' | 'glow' | 'berry' | 'note';
  color: string;
}

const PALETTES: Record<FieldTheme, string[]> = {
  dawn: ['#fbbf24', '#fef08a', '#52b788', '#dc2626', '#fde68a'],
  forest: ['#74c69d', '#b7e4c7', '#fbbf24', '#ffffff', '#95d5b2'],
  terracotta: ['#f59e0b', '#fb7185', '#d97706', '#52b788', '#fef3c7'],
  cinema: ['#f59e0b', '#fde047', '#fb923c', '#74c69d'],
  parchment: ['#b45309', '#be123c', '#52b788', '#d97706'],
  twilight: ['#a78bfa', '#fbbf24', '#38bdf8', '#f472b6', '#52b788'],
};

export const CoffeeFieldCanvas: React.FC<CoffeeFieldCanvasProps> = ({
  theme,
  density = 32,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let width = 800;
    let height = 600;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(320, rect?.width || window.innerWidth);
      height = Math.max(240, rect?.height || window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    window.addEventListener('resize', resize);

    const palette = PALETTES[theme];
    const items: Item3D[] = Array.from({ length: density }, () => {
      const r = Math.random();
      const kind: Item3D['kind'] =
        theme === 'twilight' && r < 0.35
          ? 'note'
          : r < 0.32
          ? 'leaf'
          : r < 0.52
          ? 'blossom'
          : r < 0.72
          ? 'glow'
          : 'berry';
      return {
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: 0.35 + Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.18 - Math.random() * 0.35,
        vz: (Math.random() - 0.5) * 0.002,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.015,
        size: 5 + Math.random() * 8,
        kind,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    const drawItem = (it: Item3D) => {
      const scale = 1 / it.z;
      const sx = width / 2 + it.x * scale;
      const sy = height / 2 + it.y * scale;
      const sz = it.size * scale;

      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) return;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(it.rot);
      ctx.globalAlpha = Math.min(0.68, 0.22 + (1.3 - it.z) * 0.35);
      ctx.fillStyle = it.color;

      if (it.kind === 'leaf') {
        ctx.beginPath();
        ctx.moveTo(-sz, 0);
        ctx.quadraticCurveTo(0, -sz * 0.75, sz, 0);
        ctx.quadraticCurveTo(0, sz * 0.75, -sz, 0);
        ctx.fill();
      } else if (it.kind === 'blossom') {
        for (let p = 0; p < 5; p++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(sz * 0.45, 0, sz * 0.38, sz * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(0, 0, sz * 0.18, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.kind === 'note') {
        ctx.font = `${Math.round(sz * 1.9)}px Georgia, serif`;
        ctx.fillText('♪', -sz * 0.4, sz * 0.5);
      } else if (it.kind === 'berry') {
        ctx.beginPath();
        ctx.arc(0, 0, sz * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, sz * 1.6);
        grad.addColorStop(0, it.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, sz * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let raf = 0;
    const render = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        for (const it of items) {
          if (!reduced) {
            it.x += it.vx;
            it.y += it.vy;
            it.z += it.vz;
            it.rot += it.vrot;
            if (it.y < -height * 0.75) it.y = height * 0.75;
            if (it.x < -width * 0.75) it.x = width * 0.75;
            if (it.x > width * 0.75) it.x = -width * 0.75;
            if (it.z < 0.4 || it.z > 1.55) it.vz *= -1;
          }
          drawItem(it);
        }
      }
      if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [theme, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
