import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactForm } from './ContactForm';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TiltCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, onClick, href, className = '' }) => {
  const cardRef = useRef<HTMLElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10 deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlowPos({
      x: Math.round((x / rect.width) * 100),
      y: Math.round((y / rect.height) * 100),
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const innerElement = (
    <>
      {/* Dynamic Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(167, 150, 189, 0.14), transparent 70%)`
        }}
      />
      <div className="relative z-10">{children}</div>
    </>
  );

  const cardClassName = `relative block w-full rounded-xl bg-[#27232d] hover:bg-[#312d39] p-5 sm:p-6 text-left transition-colors duration-200 group overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.3)] ${className}`;

  if (href) {
    return (
      <a
        ref={cardRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform, transition: 'transform 0.15s ease-out, box-shadow 0.3s ease' }}
        className={cardClassName}
      >
        {innerElement}
      </a>
    );
  }

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 0.15s ease-out, box-shadow 0.3s ease' }}
      className={cardClassName}
    >
      {innerElement}
    </div>
  );
};

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [activeTab, setActiveTab] = useState<'message' | 'channels'>('message');

  // Prevent background scrolling & stop Lenis only while Connect modal is actually open
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if ((window as any).lenis) {
      (window as any).lenis.stop();
    }

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      if ((window as any).lenis) {
        (window as any).lenis.start();
      }
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDiscordCopy = () => {
    navigator.clipboard.writeText('e5g._');
    setCopiedDiscord(true);
    setTimeout(() => {
      setCopiedDiscord(false);
    }, 2500);
  };

  const options = [
    {
      id: 'mail',
      num: '01',
      title: 'Email',
      value: 'bantarip4@gmail.com',
      note: 'Primary Inbox · 24h Response',
      type: 'link' as const,
      url: 'mailto:bantarip4@gmail.com',
      actionLabel: 'Send Mail'
    },
    {
      id: 'instagram',
      num: '02',
      title: 'Instagram',
      value: '@antaripbozoo',
      note: 'DMs Open · Visual & Personal',
      type: 'link' as const,
      url: 'https://www.instagram.com/antaripbozoo/',
      actionLabel: 'Open Profile'
    },
    {
      id: 'discord',
      num: '03',
      title: 'Discord',
      value: 'e5g._',
      note: 'Community & Direct Chat',
      type: 'copy' as const,
      actionLabel: copiedDiscord ? 'Copied!' : 'Copy Handle'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0c0a08]/85 backdrop-blur-md"
          />

          {/* Modal Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto overscroll-contain custom-scrollbar bg-[#1f1c24] rounded-2xl p-5 sm:p-8 md:p-9 shadow-[0_28px_72px_rgba(0,0,0,0.8)] z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#2a2630] hover:bg-[#363140] flex items-center justify-center text-[#c4bed0]/75 hover:text-[#b5a3cd] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>

            {/* Modal Header */}
            <div className="mb-6 text-left pr-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8e7aa8]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#a796bd]">
                  CONNECT
                </span>
              </div>
              <h2 className="font-anton text-2xl sm:text-3xl tracking-wide uppercase text-[#efecf4]">
                Get in touch
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#c4bed0]/75 mt-1">
                {activeTab === 'message'
                  ? 'Drop your details below and I will get back to you.'
                  : 'Select your preferred direct channel below.'}
              </p>

              {/* Tab Switcher */}
              <div className="mt-4 inline-flex items-center p-1 rounded-xl bg-[#1b191f] border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTab('message')}
                  className={`px-3.5 py-1.5 rounded-lg font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === 'message'
                      ? 'bg-[#6c5d7e] text-[#f5f2f9] font-medium'
                      : 'text-[#c4bed0]/75 hover:text-[#efecf4]'
                  }`}
                >
                  Send a message
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('channels')}
                  className={`px-3.5 py-1.5 rounded-lg font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === 'channels'
                      ? 'bg-[#6c5d7e] text-[#f5f2f9] font-medium'
                      : 'text-[#c4bed0]/75 hover:text-[#efecf4]'
                  }`}
                >
                  Direct links
                </button>
              </div>
            </div>

            {activeTab === 'message' ? (
              <ContactForm variant="modal" />
            ) : (
              <>
                {/* 3 Interactive Tilt Cards */}
                <div className="space-y-3.5">
                  {options.map((opt) => {
                    const isCopy = opt.type === 'copy';

                    return (
                      <TiltCard
                        key={opt.id}
                        href={opt.type === 'link' ? opt.url : undefined}
                        onClick={isCopy ? handleDiscordCopy : undefined}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          {/* Left info block */}
                          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            <span className="font-mono-tech text-xs text-[#a796bd]/70 group-hover:text-[#b5a3cd] transition-colors shrink-0">
                              {opt.num}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className="text-sm sm:text-base font-semibold text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors">
                                  {opt.title}
                                </h3>
                              </div>
                              <p className="font-mono-tech text-xs text-[#c4bed0]/90 mt-0.5 truncate">
                                {opt.value}
                              </p>
                            </div>
                          </div>

                          {/* Right button action */}
                          <div className="flex items-center justify-end gap-2 shrink-0 pt-1 sm:pt-0">
                            <span className="hidden md:inline-block font-sans text-[11px] text-[#c4bed0]/55 mr-2">
                              {opt.note}
                            </span>
                            <span className={`font-mono-tech text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-md transition-colors duration-200 flex items-center justify-center gap-1.5 w-full sm:w-auto ${
                              isCopy && copiedDiscord
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-[#312d39] group-hover:bg-[#6c5d7e] text-[#c4bed0] group-hover:text-[#f5f2f9] font-medium'
                            }`}>
                              {isCopy && copiedDiscord ? (
                                <>
                                  <span className="material-symbols-outlined text-xs">check</span>
                                  Copied
                                </>
                              ) : (
                                <>
                                  {opt.actionLabel}
                                  <span className="material-symbols-outlined text-xs transition-transform group-hover:translate-x-0.5">
                                    {isCopy ? 'content_copy' : 'north_east'}
                                  </span>
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </TiltCard>
                    );
                  })}
                </div>

                {/* Notification Banner when copied */}
                <AnimatePresence>
                  {copiedDiscord && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="mt-4 p-2.5 bg-emerald-500/10 rounded-lg text-center font-mono-tech text-xs text-emerald-300 flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">content_copy</span>
                      <span>Discord username "e5g._" copied to clipboard!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
