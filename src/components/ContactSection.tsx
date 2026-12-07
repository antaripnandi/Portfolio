import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WordRiseText } from './WordRiseText';
import { ContactForm } from './ContactForm';

export const ContactSection: React.FC = () => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText('e5g._');
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2500);
  };

  return (
    <section
      id="contact"
      className="py-32 sm:py-44 md:py-56 max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-20"
    >
      <div className="mb-14 sm:mb-20">
        <WordRiseText
          as="span"
          text="05 — CONTACT"
          stagger={0.04}
          className="font-mono-tech text-xs sm:text-sm text-[#a796bd] uppercase tracking-[0.22em] block"
        />
        <WordRiseText
          as="h2"
          text="LET'S TALK"
          stagger={0.07}
          delay={0.06}
          className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.9] tracking-tight uppercase text-[#efecf4] mt-3"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column: Intro + direct channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-8"
        >
          <p className="text-lg sm:text-xl text-[#c4bed0] leading-relaxed">
            Have a project, role, or idea in mind? Send a message here or reach out directly — I usually reply within 24 hours.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href="mailto:bantarip4@gmail.com"
              className="flex items-center justify-between gap-4 rounded-xl bg-[#232028] hover:bg-[#2a2630] px-5 py-4 transition-colors group"
            >
              <div className="min-w-0">
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a796bd]">
                  Email
                </span>
                <span className="block font-mono-tech text-sm text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors truncate mt-0.5">
                  bantarip4@gmail.com
                </span>
              </div>
              <span className="material-symbols-outlined text-base text-[#a796bd] group-hover:text-[#efecf4] shrink-0 transition-colors">
                north_east
              </span>
            </a>

            <a
              href="https://www.instagram.com/antaripbozoo/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-4 rounded-xl bg-[#232028] hover:bg-[#2a2630] px-5 py-4 transition-colors group"
            >
              <div className="min-w-0">
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a796bd]">
                  Instagram
                </span>
                <span className="block font-mono-tech text-sm text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors truncate mt-0.5">
                  @antaripbozoo
                </span>
              </div>
              <span className="material-symbols-outlined text-base text-[#a796bd] group-hover:text-[#efecf4] shrink-0 transition-colors">
                north_east
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyDiscord}
              className="w-full text-left flex items-center justify-between gap-4 rounded-xl bg-[#232028] hover:bg-[#2a2630] px-5 py-4 transition-colors group cursor-pointer"
            >
              <div className="min-w-0">
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a796bd]">
                  Discord
                </span>
                <span className="block font-mono-tech text-sm text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors truncate mt-0.5">
                  e5g._
                </span>
              </div>
              <span className={`font-mono-tech text-[11px] uppercase tracking-wider shrink-0 flex items-center gap-1.5 ${
                copiedDiscord ? 'text-emerald-300' : 'text-[#a796bd] group-hover:text-[#efecf4]'
              }`}>
                <span>{copiedDiscord ? 'Copied' : 'Copy'}</span>
                <span className="material-symbols-outlined text-sm">
                  {copiedDiscord ? 'check' : 'content_copy'}
                </span>
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right column: Elevated form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-[#232028] rounded-2xl p-6 sm:p-8 md:p-10 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
        >
          <ContactForm variant="section" />
        </motion.div>
      </div>
    </section>
  );
};
