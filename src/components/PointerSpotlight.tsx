import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport ambient pointer aura (fine pointers only, zero React re-renders).
 */
export const PointerSpotlight: React.FC = () => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reducedMotion) return;

    const el = overlayRef.current;
    if (!el) return;

    const handleMove = (e: PointerEvent) => {
      el.style.setProperty('--spot-x', `${e.clientX}px`);
      el.style.setProperty('--spot-y', `${e.clientY}px`);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(640px circle at var(--spot-x, 50%) var(--spot-y, 20%), rgba(167, 150, 189, 0.075), transparent 72%)',
      }}
    />
  );
};
