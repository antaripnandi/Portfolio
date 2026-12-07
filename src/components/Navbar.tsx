import React, { useState, useEffect, useRef } from 'react';
import { GooeyNav } from './GooeyNav';
import { ScrambleText } from './ScrambleText';

interface NavbarProps {
  activeSection: string;
  isSplashFinished?: boolean;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'now', label: 'Now' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isSplashFinished = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [lockedIndex, setLockedIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const lockTimerRef = useRef<number | null>(null);

  const currentLabel = NAV_ITEMS.find(item => item.id === activeSection)?.label || 'About';
  const scrollIndex = Math.max(0, NAV_ITEMS.findIndex(item => item.id === activeSection));
  const activeIndex = lockedIndex ?? scrollIndex;

  const handleScrollTo = (id: string, index?: number) => {
    setIsOpen(false);
    if (typeof index === 'number') {
      setLockedIndex(index);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => setLockedIndex(null), 1150);
    }

    const element = document.getElementById(id);
    if (element) {
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(element, { offset: -20, duration: 1.2 });
      } else {
        try {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch {
          const top = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    }
  };

  useEffect(() => {
    if (!isSplashFinished) return;
    const t = setTimeout(() => setMounted(true), 100);

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      clearTimeout(t);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSplashFinished]);

  return (
    <>
      {/* Desktop Center Navigation (React Bits GooeyNav) */}
      <div
        className={`hidden md:block fixed top-5 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto transition-[opacity,transform] duration-1000 ease-out ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <GooeyNav
          items={NAV_ITEMS.map(item => ({ label: item.label }))}
          activeIndex={activeIndex}
          onChange={(index) => handleScrollTo(NAV_ITEMS[index].id, index)}
          theme="dark"
          size="md"
          frame={true}
          color="#6c5d7e"
          activeTextColor="#f5f2f9"
          colors={['#8e7aa8', '#6c5d7e', '#b5a3cd']}
          particleCount={8}
          spread={8}
          animationTime={1050}
          timeVariance={650}
          gooeyness={0.8}
          wobble={0.85}
          hoverEffect={true}
        />
      </div>

      {/* Desktop Top-Right Small Brand Name */}
      <button
        onClick={() => {
          setLockedIndex(0);
          if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
          lockTimerRef.current = window.setTimeout(() => setLockedIndex(null), 1150);
          if ((window as any).lenis) (window as any).lenis.scrollTo(0, { duration: 1.0 });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`hidden md:flex fixed top-6 right-8 z-[100] h-11 items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#efecf4]/85 hover:text-[#b5a3cd] transition-[opacity,transform,color] duration-1000 ease-out cursor-pointer pointer-events-auto ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <ScrambleText text="ANTARIP NANDI" />
      </button>

      {/* Mobile & Tablet Compact Navigation (< md screens) */}
      <div
        ref={navRef}
        className={`md:hidden fixed top-4 right-4 sm:top-6 sm:right-6 z-[100] pointer-events-auto transition-[opacity,transform] duration-1000 ease-out ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="relative flex flex-col items-end">
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
            className="flex items-center justify-center gap-1.5 h-10 px-4 sm:h-11 sm:px-6 bg-[#26232c]/90 hover:bg-[#312d39] rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.45)] font-mono-tech text-xs uppercase tracking-widest text-[#b5a3cd] active:scale-95 transition-[background-color,transform] duration-200 cursor-pointer"
          >
            <span>{currentLabel}</span>
            <span
              className="material-symbols-outlined text-sm leading-none transition-transform duration-200"
              style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              expand_more
            </span>
          </button>

          {isOpen && (
            <div className="absolute top-full right-0 mt-2 w-44 bg-[#26232c] rounded-2xl p-3 shadow-[0_18px_40px_rgba(0,0,0,0.65)] flex flex-col gap-1.5 z-[110]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollTo(item.id, idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl font-mono-tech text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#6c5d7e]/35 text-[#efecf4] font-bold'
                        : 'text-[#c4bed0]/75 hover:text-[#efecf4] hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
