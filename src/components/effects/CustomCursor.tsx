import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  kind: 'spark' | 'leaf' | 'heart';
  rot: number;
  vrot: number;
}

const COLORS = ['#fbbf24', '#f59e0b', '#52b788', '#fda4af', '#fef08a', '#f97316'];

export const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setHasFinePointer(fine);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    const particles: Particle[] = [];
    let pointerX = -200;
    let pointerY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringScale = 1;
    let targetScale = 1;
    let lastEmit = 0;

    const spawn = (x: number, y: number, count: number, burst = false) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 130) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.4 + Math.random() * 3.8 : 0.4 + Math.random() * 1.4;
        const r = Math.random();
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 1.2 : 0.4),
          size: burst ? 4 + Math.random() * 4 : 2.5 + Math.random() * 3,
          alpha: 1,
          decay: burst ? 0.022 + Math.random() * 0.015 : 0.028 + Math.random() * 0.015,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          kind: r < 0.25 ? 'leaf' : r < 0.45 && burst ? 'heart' : 'spark',
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.12,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="button"], input, summary'));
      targetScale = interactive ? 1.55 : 1;

      const now = performance.now();
      if (now - lastEmit > 38) {
        lastEmit = now;
        spawn(pointerX, pointerY, e.pointerType === 'touch' ? 2 : 1, false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      targetScale = 0.78;
      spawn(pointerX, pointerY, e.pointerType === 'touch' ? 14 : 10, true);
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

      if (fine && ringRef.current && dotRef.current && pointerX > -100) {
        ringX += (pointerX - ringX) * 0.18;
        ringY += (pointerY - ringY) * 0.18;
        ringScale += (targetScale - ringScale) * 0.22;
        dotRef.current.style.transform = `translate3d(${pointerX - 4}px, ${pointerY - 4}px, 0)`;
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${ringScale})`;
        dotRef.current.style.opacity = '1';
        ringRef.current.style.opacity = '1';
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.rot += p.vrot;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.kind === 'leaf') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'heart') {
          const s = p.size * 0.45;
          ctx.beginPath();
          ctx.moveTo(0, s);
          ctx.bezierCurveTo(-s * 2, -s, -s * 2, -s * 2.4, 0, -s);
          ctx.bezierCurveTo(s * 2, -s * 2.4, s * 2, -s, 0, s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      {hasFinePointer && (
        <>
          <div
            ref={ringRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[71] h-9 w-9 rounded-full border border-amber-300/80 bg-amber-300/10 opacity-0 shadow-[0_0_18px_rgba(251,191,36,0.35)] transition-opacity duration-200"
          />
          <div
            ref={dotRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[72] h-2 w-2 rounded-full bg-amber-300 opacity-0 shadow-[0_0_10px_rgba(254,240,138,0.9)]"
          />
        </>
      )}
    </>
  );
};
