import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FOOTER_DATA } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface FooterProps {
  onOpenResume?: () => void;
}

const linkClass =
  'block text-sm text-[#efecf4]/90 hover:text-[#b5a3cd] transition-colors duration-200 cursor-pointer text-left';

const columnLabelClass =
  'font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#a796bd]/75 mb-4 block';

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  const handleDiscordClick = (e: React.MouseEvent, handle: string) => {
    e.preventDefault();
    navigator.clipboard.writeText(handle);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2500);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(element, { offset: -20, duration: 1.2 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="bg-[#151318] pt-20 pb-12 sm:pt-24 sm:pb-14 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12"
      >
        {/* Upper Band: Giant Wordmark + 3 Directory Columns */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-14 lg:gap-16">
          <div className="shrink-0 overflow-hidden">
            <motion.h2
              style={{ y: wordmarkY }}
              className="font-anton text-[clamp(4.75rem,12vw,10.5rem)] leading-[0.84] tracking-tight text-[#efecf4] select-none uppercase will-change-transform"
            >
              {FOOTER_DATA.wordmark}
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 sm:gap-x-14 lg:gap-x-20 gap-y-10 shrink-0 lg:pt-2">
            {/* Column 1: Site */}
            <div>
              <span className={columnLabelClass}>Site</span>
              <ul className="space-y-2.5">
                {FOOTER_DATA.siteLinks.map((item) => (
                  <li key={item.targetId}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.targetId)}
                      className={linkClass}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
                {onOpenResume && (
                  <li>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className={linkClass}
                    >
                      CV
                    </button>
                  </li>
                )}
              </ul>
            </div>

            {/* Column 2: Elsewhere */}
            <div>
              <span className={columnLabelClass}>Elsewhere</span>
              <ul className="space-y-2.5">
                {FOOTER_DATA.elsewhere.map((social) => (
                  <li key={social.name}>
                    {social.isDiscord ? (
                      <button
                        type="button"
                        onClick={(e) => handleDiscordClick(e, social.discordHandle!)}
                        className={`${linkClass} inline-flex items-center gap-1.5`}
                        title="Click to copy Discord handle"
                      >
                        <span>Discord</span>
                        <span className="font-mono-tech text-[11px] text-[#a796bd]">
                          ({social.discordHandle})
                        </span>
                      </button>
                    ) : (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                      >
                        {social.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Say hello */}
            <div>
              <span className={columnLabelClass}>Say hello</span>
              <ul className="space-y-2.5">
                {FOOTER_DATA.sayHello.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                      className={linkClass}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Copyright + Back to top */}
        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-xs text-[#c4bed0]/60 tracking-wider">
          <p className="uppercase">{FOOTER_DATA.copyright}</p>
          <Magnetic>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[#c4bed0]/75 hover:text-[#b5a3cd] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </Magnetic>
        </div>
      </motion.div>

      {/* Copy Toast Banner */}
      {copiedDiscord && (
        <div className="fixed bottom-6 right-6 z-[300] bg-[#6c5d7e] text-[#f5f2f9] font-mono-tech text-xs px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>Copied Discord handle to clipboard!</span>
        </div>
      )}
    </footer>
  );
};
