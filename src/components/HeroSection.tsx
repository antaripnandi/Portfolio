import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { HERO_DATA } from '../data/portfolioData';

const ConnectModal = lazy(() =>
  import('./ConnectModal').then((m) => ({ default: m.ConnectModal }))
);

interface HeroSectionProps {
  isSplashFinished?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isSplashFinished = false }) => {
  const avatarRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const name = nameRef.current!;
    const letters = Array.from(name.querySelectorAll<HTMLElement>('.hero-glyph'));
    const motionAllowed = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    const symbols = '#%&?!@$+*=/';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let timer = 0;
    let pendingRestores: Array<() => void> = [];

    function glitch() {
      if (!motionAllowed.matches) return;
      const available = letters.map((_, index) => index);
      const count = 2 + Math.floor(Math.random() * 3);
      const selected = Array.from({ length: count }, () =>
        available.splice(Math.floor(Math.random() * available.length), 1)[0]
      );
      const active = selected.map(index => {
        const letter = letters[index];
        const slot = letter.parentElement!;
        const original = letter.textContent!;
        const width = parseFloat(getComputedStyle(slot).width);
        slot.style.width = width + 'px';
        pendingRestores.push(() => {
          letter.textContent = original;
          letter.style.transform = '';
          slot.style.width = '';
        });
        return { letter, original, width };
      });

      function restoreNext() {
        pendingRestores.shift()?.();
        timer = pendingRestores.length
          ? window.setTimeout(restoreNext, 65)
          : window.setTimeout(glitch, 45 + Math.random() * 100);
      }

      const sequence = [symbols, characters, symbols];
      function cycle() {
        const pool = sequence.shift();
        if (!pool) {
          restoreNext();
          return;
        }
        for (const { letter, original, width } of active) {
          const choices = pool.replace(original, '');
          letter.textContent = choices[Math.floor(Math.random() * choices.length)];
          letter.style.transform = `scaleX(${width / Math.max(1, letter.offsetWidth)})`;
        }
        timer = window.setTimeout(cycle, 55);
      }
      cycle();
    }

    function stop() {
      window.clearTimeout(timer);
      pendingRestores.forEach(restore => restore());
      pendingRestores = [];
    }

    name.addEventListener('mouseenter', glitch);
    name.addEventListener('mouseleave', stop);
    motionAllowed.addEventListener('change', stop);
    return () => {
      stop();
      name.removeEventListener('mouseenter', glitch);
      name.removeEventListener('mouseleave', stop);
      motionAllowed.removeEventListener('change', stop);
    };
  }, []);
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0, scale: 1 });
  const [previewAvatar, setPreviewAvatar] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  // Load animation sequence states (same staggered timing: UI -> Name -> Avatar)
  const [uiLoaded, setUiLoaded] = useState(false);
  const [nameLoaded, setNameLoaded] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  // Parallax and fluid scroll fade calculation
  const [scrollY, setScrollY] = useState(0);
  const heroOpacity = Math.max(0, Math.min(1, 1 - scrollY / 550));
  const heroScale = Math.max(0.94, 1 - scrollY / 2800);
  const heroTranslateY = scrollY * 0.14;

  useEffect(() => {
    if (!isSplashFinished) return;

    const t0 = setTimeout(() => setUiLoaded(true), 100);
    const t1 = setTimeout(() => setNameLoaded(true), 550);
    const t2 = setTimeout(() => setAvatarLoaded(true), 1100);

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isSplashFinished]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewAvatar) {
        setPreviewAvatar(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewAvatar]);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!avatarRef.current) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    const magX = (relativeX - rect.width / 2) * 0.32;
    const magY = (relativeY - rect.height / 2) * 0.32;

    setMagneticPos({ x: magX, y: magY, scale: 1.06 });
    setCursorPos({ x: relativeX, y: relativeY });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setMagneticPos({ x: 0, y: 0, scale: 1 });
    setIsHovered(false);
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-between pt-24 pb-10 sm:pb-12 relative w-full overflow-hidden bg-[#211e25]">
      {/* Top Left Contact Me Pill Button */}
      <button
        onClick={() => setIsConnectOpen(true)}
        className={`fixed top-4 left-4 sm:top-6 sm:left-6 md:left-8 z-[100] flex items-center justify-center h-10 px-5 sm:h-11 sm:px-6 bg-[#6c5d7e] hover:bg-[#7d6c91] rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.45)] font-sans-body text-xs font-semibold tracking-wide text-[#f3eff8] active:scale-95 transition-[opacity,transform,background-color] duration-700 ease-out cursor-pointer pointer-events-auto ${
          uiLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        Contact Me
      </button>

      {/* Architectural Diagonal Charcoal Facet Background + Smooth Bottom Fade */}
      <div
        className={`absolute inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-1000 ease-out ${
          uiLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Right diagonal lighter charcoal plane inspired by Dusty Purple & Charcoal poster */}
        <div
          className="absolute inset-0 bg-[#2c2930]"
          style={{
            clipPath: 'polygon(64% 0%, 100% 0%, 100% 100%, 42% 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(27, 25, 31, 0) 60%, rgba(27, 25, 31, 0.72) 86%, #1b191f 100%)',
          }}
        />
      </div>

      {/* Spacer for top fixed header */}
      <div className="h-4 sm:h-6 shrink-0" />

      {/* Main Poster Layer: Giant Dusty Purple ANTARIP NANDI + Transparent Cutout Avatar */}
      <div
        style={{
          opacity: heroOpacity,
          transform: `translate3d(0, ${heroTranslateY}px, 0) scale(${heroScale})`,
          willChange: 'opacity, transform',
        }}
        className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 my-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-6"
      >
        {/* Left/Main Giant Stacked Display Type */}
        <h1
          ref={nameRef}
          aria-label={`${HERO_DATA.nameFirst} ${HERO_DATA.nameLast}`}
          className="font-anton text-[clamp(4.8rem,17.5vw,16.5rem)] leading-[0.90] text-[#b8a3d4] tracking-tight select-none uppercase"
        >
          {[
            { word: HERO_DATA.nameFirst, startIndex: 0 },
            { word: HERO_DATA.nameLast, startIndex: HERO_DATA.nameFirst.length },
          ].map(({ word, startIndex }) => (
            <span key={word} aria-hidden="true" className="block">
              {word.split('').map((char, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom pb-[0.04em] -mb-[0.04em]"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: '112%', opacity: 0.001 }}
                    animate={
                      nameLoaded
                        ? { y: '0%', opacity: 1 }
                        : { y: '112%', opacity: 0.001 }
                    }
                    transition={{
                      duration: 0.52,
                      delay: (startIndex + idx) * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span className="hero-glyph inline-block origin-left">{char}</span>
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Right: Transparent Avatar Cutout with Drop Shadow & Same Magnetic/Staggered Animation */}
        <div
          className={`relative self-end lg:self-center shrink-0 z-20 transition-all duration-1000 ease-out ${
            avatarLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-6'
          }`}
        >
          <div
            ref={avatarRef}
            data-avatar="true"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onClick={() => setPreviewAvatar(true)}
            style={{
              transform: `translate3d(${magneticPos.x}px, ${magneticPos.y}px, 0) scale(${magneticPos.scale})`,
              willChange: 'transform',
            }}
            className="relative group w-60 sm:w-72 md:w-80 lg:w-[23rem] xl:w-[27.5rem] 2xl:w-[31rem] transition-transform duration-200 ease-out cursor-pointer"
          >
            <img
              src={HERO_DATA.avatarUrl}
              alt="Antarip Nandi Avatar"
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain pointer-events-none drop-shadow-[0_26px_42px_rgba(0,0,0,0.72)]"
            />

            {/* Hover Status Badge */}
            <div
              className={`absolute z-50 pointer-events-none transition-opacity duration-150 ease-out whitespace-nowrap hidden sm:block ${
                isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{
                left: `${cursorPos.x + 12}px`,
                top: `${cursorPos.y + 8}px`,
              }}
            >
              <div className="bg-[#efecf4] text-[#1b191f] font-mono-tech text-[11px] sm:text-xs font-bold tracking-wide uppercase px-4 py-2 rounded-lg shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0" />
                <span className="whitespace-nowrap">I'm open to work — DM or Email me</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Left Two-Column Editorial Meta (matching reference poster bottom-left) */}
      <div
        className={`relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 transition-all duration-1000 ease-out ${
          uiLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div
          style={{
            opacity: heroOpacity,
            transform: `translate3d(0, ${heroTranslateY}px, 0)`,
            willChange: 'opacity, transform',
          }}
          className="flex flex-wrap gap-x-10 gap-y-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#c4bed0]/80 leading-relaxed"
        >
          <div>
            <span className="block text-[#efecf4]">{HERO_DATA.location}</span>
            <span className="block text-[#c4bed0]/65">{HERO_DATA.age}</span>
          </div>
          <div>
            <span className="block text-[#efecf4]">{HERO_DATA.specialization}</span>
          </div>
        </div>
      </div>

      {/* Avatar Modal */}
      {previewAvatar && (
        <div
          onClick={() => setPreviewAvatar(false)}
          className="fixed inset-0 z-[250] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-sm w-full bg-[#242129] p-6 rounded-3xl shadow-2xl text-center">
            <img
              src={HERO_DATA.avatarUrl}
              alt="Antarip Nandi Avatar Large"
              className="w-64 h-auto mx-auto drop-shadow-[0_20px_36px_rgba(0,0,0,0.75)]"
            />
            <p className="mt-4 font-mono-tech text-xs text-[#b5a3cd]">Antarip Nandi</p>
            <p className="text-[11px] text-[#c4bed0]/60 font-mono-tech mt-1">Click anywhere to close</p>
          </div>
        </div>
      )}

      {/* Connect Modal */}
      {isConnectOpen && (
        <Suspense fallback={null}>
          <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} />
        </Suspense>
      )}
    </section>
  );
};
