import React from 'react';
import { NOW_DATA } from '../data/portfolioData';
import { motion } from 'motion/react';
import { WordRiseText } from './WordRiseText';

export const NowSection: React.FC = () => {
  return (
    <section
      id="now"
      className="py-32 sm:py-44 md:py-56 max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-20 transition-colors duration-300"
    >
      <div className="mb-14 sm:mb-20">
        <WordRiseText
          as="span"
          text={NOW_DATA.sectionLabel}
          stagger={0.04}
          className="font-mono-tech text-xs sm:text-sm text-[#a796bd] uppercase tracking-[0.22em] block"
        />
        <WordRiseText
          as="h2"
          text="CURRENT FOCUS"
          stagger={0.07}
          delay={0.06}
          className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.9] tracking-tight uppercase text-[#efecf4] mt-3"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-16 md:gap-20">
        {/* Learning Column */}
        <div>
          <h4 className="font-mono-tech text-xs text-[#c4bed0]/55 uppercase mb-6 tracking-widest">
            {NOW_DATA.learning.title}
          </h4>
          <ul className="space-y-6">
            {NOW_DATA.learning.items.map((item, idx) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 group"
              >
                <span
                  className="material-symbols-outlined text-[#a796bd] text-[22px] transition-transform group-hover:scale-110 mt-0.5"
                  style={{ fontVariationSettings: '"FILL" 1' }}
                >
                  {item.icon}
                </span>
                <div>
                  <span className="text-base sm:text-lg text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors font-medium block">
                    {item.text}
                  </span>
                  {item.detail && (
                    <span className="text-xs sm:text-sm text-[#c4bed0]/65 font-mono-tech block mt-1">
                      {item.detail}
                    </span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Building Column */}
        <div>
          <h4 className="font-mono-tech text-xs text-[#c4bed0]/55 uppercase mb-6 tracking-widest">
            {NOW_DATA.building.title}
          </h4>
          <ul className="space-y-6">
            {NOW_DATA.building.items.map((item, idx) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 group"
              >
                <span
                  className="material-symbols-outlined text-[#a796bd] text-[22px] transition-transform group-hover:scale-110 mt-0.5"
                  style={{ fontVariationSettings: '"FILL" 1' }}
                >
                  {item.icon}
                </span>
                <div>
                  <span className="text-base sm:text-lg text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors font-medium block">
                    {item.text}
                  </span>
                  {item.detail && (
                    <span className="text-xs sm:text-sm text-[#c4bed0]/65 font-mono-tech block mt-1">
                      {item.detail}
                    </span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
