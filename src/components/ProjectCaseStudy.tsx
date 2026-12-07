import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, CaseStudyVisual } from '../types';
import { ModrinthStatsChart } from './ModrinthStatsChart';

interface ProjectCaseStudyProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProject: (project: Project) => void;
}

const SECTION_HEADING_CLASS =
  'font-anton text-3xl sm:text-4xl tracking-wide uppercase text-[#efecf4]';

const SUB_HEADING_CLASS =
  'font-sans text-lg sm:text-xl font-semibold text-[#efecf4] tracking-tight';

const BODY_COPY_CLASS =
  'text-base sm:text-[17px] text-[#c4bed0]/90 leading-[1.75]';

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  allProjects,
  onBack,
  onSelectProject,
}) => {
  const [lightboxImage, setLightboxImage] = useState<CaseStudyVisual | null>(null);

  const currentIdx = Math.max(
    0,
    allProjects.findIndex((p) => p.id === project.id)
  );
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const study = project.caseStudy;

  // Reset scroll to top cleanly whenever switching projects
  useEffect(() => {
    setLightboxImage(null);
    window.scrollTo(0, 0);
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, opts?: object) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [project.id]);

  // Escape key closes lightbox first, then returns to main portfolio
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onBack();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage, onBack]);

  return (
    <article className="min-h-screen bg-[#1b191f] text-[#efecf4] pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10">
        {/* Top Bar: Back Link + Index + Project Quick Switcher */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#c4bed0] hover:text-[#efecf4] bg-[#232028] hover:bg-[#2d2934] px-4 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>All work</span>
            </button>

            <span className="font-mono-tech text-xs tracking-[0.18em] text-[#a796bd]">
              0{currentIdx + 1} / 0{allProjects.length}
            </span>
          </div>

          <nav aria-label="Switch project" className="flex flex-wrap items-center gap-2">
            {allProjects.map((item) => {
              const isActive = item.id === project.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className={`px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#6c5d7e] text-[#f5f2f9] font-medium'
                      : 'bg-[#232028] hover:bg-[#2d2934] text-[#c4bed0]/80 hover:text-[#efecf4]'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Hero Header */}
        <motion.div
          key={`hero-${project.id}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10 sm:pt-14 pb-12 sm:pb-16 space-y-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#232028] border border-white/10 text-[#b5a3cd]">
              {study?.typeLabel || project.category}
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#232028] border border-white/10 text-[#c4bed0]">
              {project.year}
            </span>
          </div>

          <h1 className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-tight uppercase text-[#efecf4]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-[#c4bed0]/90 leading-relaxed max-w-4xl">
            {project.description}
          </p>

          {/* Hero Visual: Framed Screenshot OR Live Modrinth Bar Graph */}
          {project.demoType === 'minecraft-mod' ? (
            <div className="pt-4">
              <ModrinthStatsChart />
            </div>
          ) : (
            study?.heroImage && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: study.heroImage!,
                      alt: study.heroAlt || `${project.title} preview`,
                      caption: `${project.title} — Primary Showcase`,
                    })
                  }
                  className="group relative block w-full rounded-3xl overflow-hidden bg-[#232028] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)] text-left cursor-zoom-in"
                >
                  <img
                    src={study.heroImage}
                    alt={study.heroAlt || `${project.title} preview`}
                    className="w-full max-h-[68vh] object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                  <span className="absolute bottom-4 right-4 font-mono-tech text-[11px] uppercase tracking-wider bg-[#1b191f]/85 backdrop-blur-md text-[#efecf4] px-3 py-1.5 rounded-full border border-white/10 inline-flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-xs">zoom_in</span>
                    Expand
                  </span>
                </button>
              </div>
            )
          )}
        </motion.div>

        {/* 2-Column Sticky Editorial Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8 sm:pt-12 border-t border-white/10">
          {/* Left Sticky Metadata & CTAs */}
          <aside className="lg:col-span-4 lg:sticky lg:top-10 self-start space-y-7">
            <div className="space-y-6 pb-6 border-b border-white/10">
              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#a796bd] mb-1.5">
                  Type
                </span>
                <p className="text-base font-medium text-[#efecf4]">
                  {study?.typeLabel || project.category}
                </p>
              </div>

              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#a796bd] mb-1.5">
                  Year
                </span>
                <p className="text-base font-medium text-[#efecf4]">{project.year}</p>
              </div>

              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#a796bd] mb-3">
                  Built with / about
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-[#232028] border border-white/10 font-mono-tech text-[11px] text-[#c4bed0] uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Action CTAs */}
            <div className="space-y-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-[#6c5d7e] hover:bg-[#7d6c91] text-[#f5f2f9] font-mono-tech text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                >
                  <span>Launch {project.title} Website</span>
                  <span className="material-symbols-outlined text-base">north_east</span>
                </a>
              )}

              {project.modrinthUrl && (
                <a
                  href={project.modrinthUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-[#6c5d7e] hover:bg-[#7d6c91] text-[#f5f2f9] font-mono-tech text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                >
                  <span>Open Modrinth Profile</span>
                  <span className="material-symbols-outlined text-base">north_east</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-transparent hover:bg-[#232028] border border-white/15 text-[#efecf4] font-mono-tech text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                >
                  <span>View GitHub Repo</span>
                  <span className="material-symbols-outlined text-base">north_east</span>
                </a>
              )}
            </div>
          </aside>

          {/* Right Narrative Column */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview */}
            {study && (
              <section className="space-y-4">
                <h2 className={SECTION_HEADING_CLASS}>{study.overviewTitle}</h2>
                <div className="space-y-4">
                  {study.overviewParagraphs.map((para, idx) => (
                    <p key={idx} className={BODY_COPY_CLASS}>
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* What does it do? */}
            {study && (
              <section className="space-y-4">
                <h2 className={SECTION_HEADING_CLASS}>What does it do?</h2>
                <div className="space-y-4">
                  {study.whatDoesItDo.map((para, idx) => (
                    <p key={idx} className={BODY_COPY_CLASS}>
                      {para}
                    </p>
                  ))}
                </div>
                {study.calloutQuote && (
                  <blockquote className="rounded-2xl bg-[#232028] border-l-4 border-[#b5a3cd] px-6 py-5 font-mono-tech text-sm sm:text-base text-[#efecf4] tracking-wide">
                    {study.calloutQuote}
                  </blockquote>
                )}
              </section>
            )}

            {/* Real UI Screenshots Gallery */}
            {study?.visuals && study.visuals.length > 0 && (
              <section className="space-y-5">
                <h2 className={SECTION_HEADING_CLASS}>Product Captures</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {study.visuals.map((vis) => (
                    <button
                      key={vis.src}
                      type="button"
                      onClick={() => setLightboxImage(vis)}
                      className="group rounded-2xl overflow-hidden bg-[#232028] border border-white/10 text-left transition-colors hover:border-[#a796bd]/50 cursor-zoom-in flex flex-col"
                    >
                      <div className="relative overflow-hidden bg-[#151318] aspect-[16/10] w-full">
                        <img
                          src={vis.src}
                          alt={vis.alt}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-4 flex items-start justify-between gap-3">
                        <p className="font-mono-tech text-xs text-[#c4bed0]/85 leading-relaxed">
                          {vis.caption}
                        </p>
                        <span className="material-symbols-outlined text-sm text-[#a796bd] shrink-0 mt-0.5">
                          zoom_in
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Key Features */}
            {study?.featureGroups && study.featureGroups.length > 0 && (
              <section className="space-y-7">
                <h2 className={SECTION_HEADING_CLASS}>Key Features</h2>
                <div className="space-y-7">
                  {study.featureGroups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-2xl bg-[#232028] p-6 sm:p-7 border border-white/5 space-y-3"
                    >
                      <h3 className={SUB_HEADING_CLASS}>{group.title}</h3>
                      <ul className="space-y-2.5">
                        {group.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#c4bed0]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b5a3cd] mt-2.5 shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sub-project breakdown for Other Small Projects */}
            {project.subProjects && project.subProjects.length > 0 && (
              <section className="space-y-5">
                <h2 className={SECTION_HEADING_CLASS}>Included Builds</h2>
                <div className="grid grid-cols-1 gap-4">
                  {project.subProjects.map((sub) => (
                    <div
                      key={sub.name}
                      className="rounded-2xl bg-[#232028] border border-white/5 p-6 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className={SUB_HEADING_CLASS}>{sub.name}</h3>
                        <span className="font-mono-tech text-xs text-[#b5a3cd]">{sub.year}</span>
                      </div>
                      <p className="text-sm sm:text-base text-[#c4bed0] leading-relaxed">{sub.summary}</p>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono-tech text-xs text-[#c4bed0]/65">{sub.stack}</span>
                        {sub.githubUrl && (
                          <a
                            href={sub.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-tech text-xs text-[#b5a3cd] hover:text-[#efecf4] inline-flex items-center gap-1 underline underline-offset-4"
                          >
                            <span>GitHub</span>
                            <span className="material-symbols-outlined text-xs">north_east</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Technology & Engineering */}
            <section className="space-y-7 pt-2 border-t border-white/10">
              <div className="space-y-4">
                <h2 className={SECTION_HEADING_CLASS}>Technology &amp; Engineering</h2>
                {study?.engineeringSummary.map((para, idx) => (
                  <p key={idx} className={BODY_COPY_CLASS}>
                    {para}
                  </p>
                ))}
              </div>

              {project.tradeOffs && project.tradeOffs.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#a796bd]">
                    Architectural Trade-Offs
                  </h3>
                  <ul className="space-y-3">
                    {project.tradeOffs.map((note, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl bg-[#232028] px-5 py-4 flex items-start gap-4 text-sm sm:text-base text-[#c4bed0]"
                      >
                        <span className="font-mono-tech text-xs text-[#b5a3cd] mt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {study?.stackServices && study.stackServices.length > 0 && (
                <div className="space-y-3">
                  <h3 className={SUB_HEADING_CLASS}>Tech Stack &amp; Services</h3>
                  <ul className="space-y-2 rounded-2xl bg-[#17151b] p-5 border border-white/5">
                    {study.stackServices.map((line, idx) => (
                      <li key={idx} className="font-mono-tech text-xs sm:text-sm text-[#c4bed0]/90 flex items-start gap-2.5">
                        <span className="text-[#a796bd]">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* The Idea Behind */}
            {study?.ideaBehind && study.ideaBehind.length > 0 && (
              <section className="space-y-4 pt-2 border-t border-white/10">
                <h2 className={SECTION_HEADING_CLASS}>
                  The Idea Behind {project.title}
                </h2>
                <div className="space-y-4">
                  {study.ideaBehind.map((para, idx) => (
                    <p key={idx} className={BODY_COPY_CLASS}>
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Next / Previous Project Footer Band */}
        <section className="mt-20 pt-10 border-t border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#c4bed0]/80 hover:text-[#efecf4] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>Previous: {prevProject.title}</span>
            </button>

            <button
              type="button"
              onClick={onBack}
              className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#a796bd] hover:text-[#efecf4] transition-colors cursor-pointer"
            >
              All projects
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="w-full group rounded-3xl bg-[#232028] hover:bg-[#2c2734] border border-white/10 p-7 sm:p-10 text-left flex items-center justify-between gap-6 transition-colors cursor-pointer"
          >
            <div className="space-y-2">
              <span className="block font-mono-tech text-xs uppercase tracking-[0.2em] text-[#a796bd]">
                Next project
              </span>
              <h3 className="font-anton text-4xl sm:text-6xl tracking-tight uppercase text-[#efecf4] group-hover:text-[#b5a3cd] transition-colors">
                {nextProject.title}
              </h3>
              <p className="text-sm sm:text-base text-[#c4bed0]/75 max-w-2xl line-clamp-2">
                {nextProject.description}
              </p>
            </div>

            <div className="w-14 h-14 rounded-full bg-[#2f2b36] group-hover:bg-[#6c5d7e] flex items-center justify-center shrink-0 transition-colors">
              <span className="material-symbols-outlined text-2xl text-[#efecf4] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </div>
          </button>
        </section>
      </div>

      {/* Lightbox Modal for Screenshots */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[220] bg-[#0c0a08]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full bg-[#1f1c24] rounded-2xl overflow-hidden border border-white/10 shadow-[0_28px_72px_rgba(0,0,0,0.85)] cursor-default"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1b191f]/85 hover:bg-[#312d39] flex items-center justify-center text-[#efecf4] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full max-h-[82vh] object-contain bg-[#141217]"
              />
              <p className="px-5 py-3.5 font-mono-tech text-xs text-[#c4bed0] border-t border-white/10">
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
