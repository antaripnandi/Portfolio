import React, { useState, useRef } from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { WordRiseText } from './WordRiseText';
import { Magnetic } from './Magnetic';
import { ScrambleText } from './ScrambleText';

interface AboutSectionProps {
  onOpenResume?: () => void;
}

const SKILL_PREVIEWS: Record<string, { image?: string; badge: string; headline: string; sub: string }> = {
  'AI Systems & Agents': {
    badge: 'AI / ML',
    headline: 'MULTI-AGENT & RAG',
    sub: 'Python · Multi-Agent LLMs · RAG',
  },
  Sakido: {
    image: '/sakido-monitor.webp',
    badge: 'REACT / TS',
    headline: 'SAKIDO WORKSPACE',
    sub: 'Student Workspace · Live 2-Way Sync',
  },
  Poppy: {
    image: '/poppy-monitor.webp',
    badge: 'PYSIDE6',
    headline: 'POPPY NOTCH',
    sub: 'Windows Dynamic Notch · Win32 API',
  },
  Arcis: {
    image: '/case-studies/arcis/open-windows.png',
    badge: 'RUST / WIN32',
    headline: 'ARCIS LAUNCHER',
    sub: 'Radial shortcuts · Windows 11',
  },
  'Minecraft Modding': {
    badge: 'MODRINTH / CURSEFORGE',
    headline: '25K+ DOWNLOADS',
    sub: '7 Published Mods · Fabric & NeoForge',
  },
  'Video Editing': {
    badge: 'CREATIVE',
    headline: 'MOTION & COLOR',
    sub: 'DaVinci Resolve · 3D Motion',
  },
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const skillsBoxRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 26 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 26 });

  const handleSkillsMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = skillsBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const activePreview = hoveredSkill ? SKILL_PREVIEWS[hoveredSkill] : null;

  return (
    <section
      id="about"
      className="py-32 sm:py-44 md:py-56 max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-20 transition-colors duration-300"
    >
      <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Section Label & Double-Sized Left-Aligned Heading */}
        <div className="md:col-span-12 mb-4 md:mb-10">
          <WordRiseText
            as="span"
            text={ABOUT_DATA.sectionLabel}
            stagger={0.04}
            className="font-mono-tech text-xs sm:text-sm text-[#a796bd] uppercase tracking-[0.22em] block"
          />
          <WordRiseText
            as="h2"
            text="ABOUT ME"
            stagger={0.07}
            delay={0.06}
            className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.9] tracking-tight uppercase text-[#efecf4] mt-3"
          />
        </div>

        {/* Bio Narrative — Word-by-word rise reveal */}
        <div className="md:col-span-6 lg:col-span-5 space-y-6">
          <WordRiseText
            as="p"
            text={ABOUT_DATA.bioPrimary}
            stagger={0.028}
            delay={0.12}
            className="text-lg md:text-xl lg:text-2xl text-[#efecf4] leading-relaxed font-normal"
          />
          <WordRiseText
            as="p"
            text={ABOUT_DATA.bioSecondary}
            stagger={0.025}
            delay={0.45}
            className="text-base md:text-lg text-[#c4bed0] leading-relaxed"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pt-2"
          >
            <Magnetic>
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2a2630] hover:bg-[#342f3c] rounded-xl text-[#b5a3cd] font-mono-tech text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)] active:scale-95"
              >
                <span className="material-symbols-outlined text-base">description</span>
                <ScrambleText text="Inspect Full Resume / CV" />
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Skills list using clean surface stepping + Dennis Snellenberg hover-floating preview */}
        <div
          ref={skillsBoxRef}
          onMouseMove={handleSkillsMouseMove}
          onMouseLeave={() => setHoveredSkill(null)}
          className="relative md:col-span-6 lg:col-span-5 lg:col-start-8 grid grid-cols-1 gap-3"
        >
          {ABOUT_DATA.skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.15 + index * 0.09,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setHoveredSkill(skill.title)}
              className="bg-[#232028] hover:bg-[#2b2731] rounded-xl px-5 py-4 flex justify-between items-center group transition-colors duration-200 cursor-default"
            >
              <span className="font-mono-tech text-xs sm:text-sm uppercase text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors">
                {skill.title}
              </span>
              <span className="font-mono-tech text-xs text-[#c4bed0]/60 transition-colors">
                {skill.subtitle}
              </span>
            </motion.div>
          ))}

          {/* Floating Preview Card (desktop fine pointers) */}
          <AnimatePresence>
            {activePreview && (
              <motion.div
                key={hoveredSkill}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  x: springX,
                  y: springY,
                  translateX: '-108%',
                  translateY: '-50%',
                }}
                className="hidden lg:block pointer-events-none absolute top-0 left-0 z-30 w-64 rounded-2xl bg-[#17151b]/95 border border-[#6c5d7e]/45 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-md p-3.5"
              >
                {activePreview.image ? (
                  <div className="mb-3 rounded-xl bg-[#232028] p-2.5 flex items-center justify-center">
                    <img
                      src={activePreview.image}
                      alt={activePreview.headline}
                      className="w-full h-28 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]"
                    />
                  </div>
                ) : (
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#b5a3cd] bg-[#6c5d7e]/25 px-2 py-0.5 rounded">
                      {activePreview.badge}
                    </span>
                  </div>
                )}
                <p className="font-anton text-xl tracking-wide text-[#efecf4] uppercase leading-tight">
                  {activePreview.headline}
                </p>
                <p className="font-mono-tech text-[11px] text-[#c4bed0]/75 mt-1 leading-relaxed">
                  {activePreview.sub}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
