import React, { useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { ChibiStickerData } from '../../types';
import { assetUrl } from '../../utils/assets';

interface DraggableChibiProps {
  sticker: ChibiStickerData;
  className?: string;
  sizeClass?: string;
  initialFlipped?: boolean;
  showCaption?: boolean;
}

export const DraggableChibi: React.FC<DraggableChibiProps> = ({
  sticker,
  className = '',
  sizeClass = 'w-28 sm:w-36',
  showCaption = true,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isGrabbed, setIsGrabbed] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [bubbleOpen, setBubbleOpen] = useState(false);

  const grabOffsetRef = useRef({ ox: 0, oy: 0, startX: 0, startY: 0, moved: false });
  const timerRef = useRef<number | null>(null);

  const openNextPhrase = (clientX: number, clientY: number) => {
    setPhraseIdx((i) => (i + 1) % sticker.phrases.length);
    setBubbleOpen(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBubbleOpen(false), 4500);

    try {
      confetti({
        particleCount: 14,
        spread: 55,
        startVelocity: 18,
        scalar: 0.7,
        origin: {
          x: Math.max(0.08, Math.min(0.92, clientX / window.innerWidth)),
          y: Math.max(0.1, Math.min(0.9, clientY / window.innerHeight)),
        },
        colors: ['#fbbf24', '#52b788', '#fb7185', '#fef08a'],
      });
    } catch {
      // Ignore if reduced motion blocks confetti
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsGrabbed(true);
    grabOffsetRef.current = {
      ox: e.clientX - x.get(),
      oy: e.clientY - y.get(),
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isGrabbed) return;
    const dx = e.clientX - grabOffsetRef.current.startX;
    const dy = e.clientY - grabOffsetRef.current.startY;
    if (Math.hypot(dx, dy) > 7) {
      grabOffsetRef.current.moved = true;
    }
    x.set(e.clientX - grabOffsetRef.current.ox);
    y.set(e.clientY - grabOffsetRef.current.oy);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isGrabbed) return;
    setIsGrabbed(false);
    animate(x, 0, { type: 'spring', damping: 14, stiffness: 260 });
    animate(y, 0, { type: 'spring', damping: 14, stiffness: 260 });

    if (!grabOffsetRef.current.moved) {
      openNextPhrase(e.clientX, e.clientY);
    } else {
      setBubbleOpen(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBubbleOpen(false), 3800);
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {bubbleOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.95 }}
          transition={{ type: 'spring', damping: 18, stiffness: 300 }}
          className="pointer-events-none absolute -top-16 z-30 w-52 sm:w-60 rounded-2xl border border-amber-200/70 bg-stone-950/90 px-3.5 py-2.5 text-center text-xs sm:text-sm font-medium text-amber-50 shadow-xl backdrop-blur-md"
        >
          {sticker.phrases[phraseIdx]}
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-amber-200/70 bg-stone-950/90" />
        </motion.div>
      )}

      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`${sticker.label}. Toca o arrastra para ver su mensaje`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = e.currentTarget.getBoundingClientRect();
            openNextPhrase(rect.left + rect.width / 2, rect.top + rect.height / 2);
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ x, y, touchAction: 'none' }}
        animate={
          isGrabbed
            ? { scale: 1.12, rotate: [0, -5, 5, -3, 0] }
            : { y: [0, -6, 0], rotate: [0, 1.2, 0, -1.2, 0] }
        }
        transition={
          isGrabbed
            ? { scale: { duration: 0.12 }, rotate: { repeat: Infinity, duration: 0.45 } }
            : { repeat: Infinity, duration: 4.4, ease: 'easeInOut' }
        }
        className={`cursor-grab active:cursor-grabbing ${sizeClass} drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)] transition-filter hover:brightness-105`}
      >
        <img
          src={assetUrl(sticker.src)}
          alt={sticker.alt}
          draggable={false}
          className="h-auto w-full pointer-events-none select-none"
        />
      </motion.div>

      {showCaption && (
        <span className="mt-1 rounded-full bg-black/35 px-2.5 py-0.5 text-[11px] font-medium text-amber-100/90 backdrop-blur-sm">
          {sticker.label} · ¡Tócame o arrástrame!
        </span>
      )}
    </div>
  );
};
