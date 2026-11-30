import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroSplashScreenProps {
  onComplete?: () => void;
}

export const IntroSplashScreen: React.FC<IntroSplashScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const rafRef = useRef<number | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasCalledComplete = useRef(false);

  const triggerComplete = () => {
    if (!hasCalledComplete.current) {
      hasCalledComplete.current = true;
      onComplete?.();
    }
  };

  useEffect(() => {
    if (!isVisible) return;

    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const duration = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // power3.out easing so counter decelerates smoothly into 100
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);
      setProgress(value);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setIsExiting(true);
        triggerComplete();
        exitTimerRef.current = setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = '';
        }, 620);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  const handleSkip = () => {
    if (isExiting) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);

    setProgress(100);
    setIsExiting(true);
    triggerComplete();

    exitTimerRef.current = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
    }, 350);
  };

  if (!isVisible) return null;

  const formatted = progress.toString().padStart(3, '0');

  return (
    <AnimatePresence>
      <motion.div
        key="splash-overlay"
        onClick={handleSkip}
        initial={{ y: '0%' }}
        animate={isExiting ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        style={{ willChange: 'transform' }}
        className="fixed inset-0 w-full h-[100dvh] z-[9999] bg-[#16130f] flex flex-col justify-between p-6 sm:p-10 md:p-12 pointer-events-auto select-none overflow-hidden cursor-pointer touch-none"
      >
        {/* Top Editorial Anchor */}
        <div className="flex items-center justify-between font-mono-tech text-xs text-[#d4c4b7]/70 tracking-wider">
          <span>Antarip Nandi</span>
          <span>Portfolio · 2026</span>
        </div>

        {/* Center Monolith Wordmark */}
        <div className="flex flex-col items-start sm:items-center justify-center">
          <span className="font-anton text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#eae1db]">
            ANTARIP <span className="text-[#f2c08d]">NANDI</span>
          </span>
        </div>

        {/* Bottom Editorial Tabular Counter */}
        <div className="flex items-end justify-between">
          <span className="font-mono-tech text-xs text-[#d4c4b7]/50">
            Click anywhere to enter
          </span>
          <span className="font-mono-tech text-3xl sm:text-5xl font-medium tabular-nums text-[#f2c08d] leading-none">
            {formatted}
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
