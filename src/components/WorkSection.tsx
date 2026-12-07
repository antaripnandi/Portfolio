import React, { useState, useRef, useEffect } from 'react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { WordRiseText } from './WordRiseText';
import { ModrinthStatsChart } from './ModrinthStatsChart';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

interface AnimatedProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const AnimatedProjectCard: React.FC<AnimatedProjectCardProps> = ({ project, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -2;
    const rotateY = ((x - centerX) / centerX) * 2;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.004, 1.004, 1.004)`);
    setGlowPos({
      x: Math.round((x / rect.width) * 100),
      y: Math.round((y / rect.height) * 100),
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      style={{ transform, transition: 'transform 0.25s ease-out, border-color 0.3s ease, box-shadow 0.3s ease' }}
      className="group relative bg-[#232028] hover:bg-[#2a2630] min-h-[70vh] lg:min-h-[78vh] justify-between p-8 sm:p-12 md:p-14 lg:p-16 cursor-pointer overflow-hidden rounded-3xl shadow-[0_14px_38px_rgba(0,0,0,0.45)] hover:shadow-[0_22px_54px_rgba(0,0,0,0.65)] transition-[background-color,box-shadow,transform] duration-300 flex flex-col gap-8 lg:gap-10"
    >
      {/* Cursor Spotlight Gradient Effect */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(600px circle at ${glowPos.x}% ${glowPos.y}%, rgba(167, 150, 189, 0.12), transparent 70%)`,
        }}
      />

      {/* Top Row: Quick Circular Action Buttons (GitHub & Live Link) + Category Badge + Action Arrow */}
      <div className="flex items-center justify-between relative z-20">
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-11 h-11 rounded-full bg-[#efecf4] text-[#1b191f] flex items-center justify-center hover:bg-[#6c5d7e] hover:text-[#f5f2f9] transition-all duration-200 shadow-sm hover:scale-110"
              title="View GitHub Repository"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-11 h-11 rounded-full bg-[#efecf4] text-[#1b191f] flex items-center justify-center hover:bg-[#6c5d7e] hover:text-[#f5f2f9] transition-all duration-200 shadow-sm hover:scale-110"
              title="Launch Live App"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </a>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs text-[#b5a3cd] bg-[#6c5d7e]/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-semibold">
            {project.year}
          </span>
          <span className="font-mono-tech text-xs text-[#c4bed0]/65 uppercase tracking-wider hidden sm:inline">
            {project.category}
          </span>

          {/* Circular Action Arrow Button (Top Right) */}
          <div className="w-11 h-11 rounded-full bg-[#2f2b36] group-hover:bg-[#6c5d7e] flex items-center justify-center transition-colors duration-300 ml-1 shrink-0">
            <span className="material-symbols-outlined text-lg text-[#c4bed0] group-hover:text-[#f5f2f9] group-hover:rotate-45 group-hover:-translate-y-0.5 transition-all duration-300">
              north_east
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Narrative + Right Visual (Monitor Cutout or Live Modrinth Chart) */}
      {(() => {
        const hasRightVisual = Boolean(project.previewImage || project.demoType === 'minecraft-mod');
        return (
          <div className={`grid grid-cols-1 ${hasRightVisual ? 'md:grid-cols-12' : 'grid-cols-1'} gap-8 lg:gap-12 items-center relative z-10 my-auto`}>
            {/* Left Narrative Column */}
            <div className={hasRightVisual ? 'md:col-span-6 lg:col-span-6 space-y-5' : 'col-span-12 space-y-5'}>
              <h4 className="font-anton text-5xl sm:text-6xl lg:text-7xl text-[#efecf4] group-hover:text-[#b5a3cd] tracking-wide transition-all duration-300">
                {project.title}
              </h4>

              <p className="text-base sm:text-lg lg:text-xl text-[#c4bed0]/90 leading-relaxed font-sans group-hover:text-[#efecf4] transition-colors">
                {project.description}
              </p>

              {/* Spacious Editorial Rows for Other Small Projects */}
              {project.subProjects && project.subProjects.length > 0 && (
                <div className="space-y-3.5 pt-2">
                  {project.subProjects.map((sub) => (
                    <div
                      key={sub.name}
                      className="bg-[#1b191f]/80 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5 max-w-2xl">
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tech text-sm font-semibold text-[#b5a3cd] tracking-wide">
                            {sub.name}
                          </span>
                          <span className="font-mono-tech text-xs text-[#c4bed0]/55">
                            {sub.year}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-[#c4bed0]/85 leading-relaxed">
                          {sub.summary}
                        </p>
                      </div>
                      <span className="font-mono-tech text-xs text-[#c4bed0]/60 sm:text-right shrink-0">
                        {sub.stack}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Quiet Tonal Tag Chips */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-[#2f2b36] group-hover:bg-[#383341] font-mono-tech text-xs font-medium text-[#c4bed0] uppercase rounded-lg transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Visual Column */}
            {project.previewImage && (
              <div className="md:col-span-6 lg:col-span-6 w-full flex items-center justify-center">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt || `${project.title} displayed on desktop monitor`}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[46vh] lg:max-h-[54vh] object-contain drop-shadow-[0_22px_38px_rgba(0,0,0,0.65)]"
                />
              </div>
            )}

            {project.demoType === 'minecraft-mod' && (
              <div className="md:col-span-6 lg:col-span-6 w-full">
                <ModrinthStatsChart compact />
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
};

interface IversonProjectStageProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const IversonProjectStage: React.FC<IversonProjectStageProps> = ({
  project,
  onSelect,
}) => {
  const trackRef = useRef<HTMLElement>(null);
  const stickyStageRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(stickyStageRef, { once: false, amount: 0.25 });
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const titleScale = useTransform(scrollYProgress, [0.28, 0.56], [1, 0.93]);
  const titleOpacity = useTransform(scrollYProgress, [0.28, 0.54], [1, 0.2]);

  return (
    <article ref={trackRef} className="relative">
      {/* Layer 1: Sticky Full-Screen Title Stage */}
      <div
        ref={stickyStageRef}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center bg-[#1b191f] z-10 pointer-events-none px-6"
      >
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="flex flex-col items-center text-center max-w-[1680px] mx-auto will-change-transform"
        >
          <motion.h3
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.15 }}
            animate={
              isTitleInView
                ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                : { clipPath: 'inset(0 100% 0 0)', opacity: 0.15 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-anton text-[clamp(3.6rem,11.5vw,10.5rem)] leading-[0.9] tracking-tight uppercase text-[#efecf4] text-center select-none"
          >
            {project.title}
          </motion.h3>
        </motion.div>
      </div>

      {/* Layer 2: Rising Project Card Sticky Dwell Track */}
      <div
        data-project-card-dwell="true"
        className="relative z-20 min-h-[135vh]"
      >
        <div className="sticky top-0 min-h-screen flex items-center py-4 sm:py-6">
          <div className="w-full max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10">
            <AnimatedProjectCard project={project} onSelect={onSelect} />
          </div>
        </div>
      </div>
    </article>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  // Gently settle onto a project card's dwell position when scrolling slows near it
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let idleTimer: number | null = null;
    let isSettling = false;
    let settleCooldownTimer: number | null = null;

    const clearPending = () => {
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
    };

    const handleScroll = () => {
      if (isSettling) return;
      clearPending();

      idleTimer = window.setTimeout(() => {
        if (document.body.style.overflow === 'hidden') return;

        const dwells = document.querySelectorAll<HTMLElement>('[data-project-card-dwell="true"]');
        let bestTargetY: number | null = null;
        let bestDistance = Infinity;

        dwells.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top >= -140 && rect.top <= 140) {
            const absDist = Math.abs(rect.top);
            if (absDist > 12 && absDist < bestDistance) {
              bestDistance = absDist;
              bestTargetY = window.scrollY + rect.top;
            }
          }
        });

        if (bestTargetY !== null) {
          isSettling = true;
          const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, opts?: object) => void } }).lenis;
          if (lenis) {
            lenis.scrollTo(bestTargetY, { duration: 0.5 });
          } else {
            window.scrollTo({ top: bestTargetY, behavior: 'smooth' });
          }
          if (settleCooldownTimer !== null) window.clearTimeout(settleCooldownTimer);
          settleCooldownTimer = window.setTimeout(() => {
            isSettling = false;
          }, 550);
        }
      }, 180);
    };

    const cancelOnUserInput = () => {
      clearPending();
      isSettling = false;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', cancelOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
    window.addEventListener('keydown', cancelOnUserInput, { passive: true });

    return () => {
      clearPending();
      if (settleCooldownTimer !== null) window.clearTimeout(settleCooldownTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
      window.removeEventListener('keydown', cancelOnUserInput);
    };
  }, []);

  return (
    <section
      id="work"
      className="relative pt-36 sm:pt-48 md:pt-60 pb-20 sm:pb-28 scroll-mt-20"
    >
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 mb-16 sm:mb-24">
        <WordRiseText
          as="span"
          text="02 — WORK"
          stagger={0.04}
          className="font-mono-tech text-xs sm:text-sm text-[#a796bd] uppercase tracking-[0.22em] block"
        />
        <WordRiseText
          as="h2"
          text="PROJECTS"
          stagger={0.07}
          delay={0.06}
          className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] leading-[0.9] tracking-tight uppercase text-[#efecf4] mt-3"
        />
      </div>

      <div>
        {PROJECTS_DATA.map((project) => (
          <IversonProjectStage
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
