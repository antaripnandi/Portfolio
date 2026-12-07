import React, { useState } from 'react';
import { BEYOND_DATA } from '../data/portfolioData';
import { motion } from 'motion/react';
import { WordRiseText } from './WordRiseText';

export const BeyondSection: React.FC = () => {
  const [activeInterest, setActiveInterest] = useState<string | null>(null);

  return (
    <section
      id="beyond"
      className="py-32 sm:py-44 md:py-56 max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-20 transition-colors duration-300"
    >
      <div className="mb-14 sm:mb-20">
        <WordRiseText
          as="span"
          text="04 — BEYOND"
          stagger={0.04}
          className="font-mono-tech text-xs sm:text-sm text-[#a796bd] uppercase tracking-[0.22em] block"
        />
        <WordRiseText
          as="h2"
          text="INTERESTS"
          stagger={0.07}
          delay={0.06}
          className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.9] tracking-tight uppercase text-[#efecf4] mt-3"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {BEYOND_DATA.map((item, index) => {
          const isActive = activeInterest === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveInterest(isActive ? null : item.id)}
              className={`p-6 md:p-8 h-full flex flex-col space-y-3 rounded-2xl transition-colors duration-200 ease-out cursor-pointer relative group ${
                isActive
                  ? 'bg-[#2c2734] shadow-[0_16px_36px_rgba(0,0,0,0.55)]'
                  : 'bg-[#232028] hover:bg-[#2a2630] shadow-[0_10px_24px_rgba(0,0,0,0.35)]'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-mono-tech text-xs text-[#a796bd] block uppercase tracking-wider">
                  {item.tag}
                </span>
                {item.highlight && (
                  <span className={`font-mono-tech text-[10px] px-2.5 py-0.5 rounded transition-colors ${
                    isActive ? 'bg-[#6c5d7e]/35 text-[#efecf4] font-bold' : 'text-[#c4bed0]/65 bg-[#2f2b36]'
                  }`}>
                    {item.highlight}
                  </span>
                )}
              </div>

              <p className={`text-base flex-grow leading-relaxed transition-colors ${
                isActive ? 'text-[#efecf4] font-medium' : 'text-[#c4bed0] group-hover:text-[#efecf4]'
              }`}>
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
