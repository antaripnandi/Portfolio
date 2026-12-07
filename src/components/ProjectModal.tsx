import React, { useEffect } from 'react';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent portfolio background scrolling & stop Lenis when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if ((window as any).lenis) {
        (window as any).lenis.stop();
      }
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if ((window as any).lenis) {
        (window as any).lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if ((window as any).lenis) {
        (window as any).lenis.start();
      }
    };
  }, [project]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md overflow-hidden">
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="relative z-10 w-full max-w-3xl max-h-[85vh] overflow-y-auto overscroll-contain custom-scrollbar bg-[#1f1c24] rounded-2xl p-6 md:p-10 shadow-[0_28px_72px_rgba(0,0,0,0.8)] text-[#efecf4]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#2a2630] hover:bg-[#363140] flex items-center justify-center transition text-[#c4bed0]"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>

          {/* Header info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs text-[#b5a3cd] bg-[#6c5d7e]/20 px-2.5 py-0.5 rounded uppercase">
                {project.year}
              </span>
              <span className="font-mono-tech text-xs text-[#c4bed0]/60 uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <h2 className="font-anton text-4xl md:text-5xl tracking-wide text-[#efecf4]">
              {project.title}
            </h2>

            <p className="text-[#c4bed0] text-base leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 my-6">
            {project.tags.map(t => (
              <span key={t} className="px-2.5 py-1 bg-[#2a2630] font-mono-tech text-xs text-[#c4bed0]/85 rounded">
                {t}
              </span>
            ))}
          </div>

          {/* Features list */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3 my-6 pt-4">
              <h3 className="font-mono-tech text-xs text-[#a796bd] uppercase tracking-wider">
                Key Capabilities & Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#efecf4]">
                    <span className="material-symbols-outlined text-[#b5a3cd] text-base mt-0.5">check_circle</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Engineering Notes & Trade-Offs */}
          {project.tradeOffs && project.tradeOffs.length > 0 && (
            <div className="space-y-3 my-6 pt-4 border-t border-[#2f2b36]">
              <h3 className="font-mono-tech text-xs text-[#a796bd] uppercase tracking-wider">
                Engineering Notes &amp; Trade-Offs
              </h3>
              <ul className="space-y-2.5">
                {project.tradeOffs.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#c4bed0]">
                    <span className="font-mono-tech text-xs text-[#b5a3cd] mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Architecture note */}
          {project.architecture && (
            <div className="my-6 bg-[#17151b] p-4 rounded-xl space-y-1">
              <span className="font-mono-tech text-[11px] text-[#c4bed0]/55 uppercase tracking-widest block">
                Technical Architecture
              </span>
              <p className="font-mono-tech text-xs text-[#b5a3cd]">
                {project.architecture}
              </p>
            </div>
          )}

          {project.demoType === 'poppy-preview' && (
            <div className="my-6 bg-[#17151b] p-5 rounded-xl space-y-2 font-mono-tech text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#b5a3cd] font-bold">Release Status</span>
                <span className="text-[#c4bed0]/70 text-[10px] uppercase">Website &amp; Source Live · Installer Finalizing</span>
              </div>
              <p className="text-[#c4bed0]/80 leading-relaxed font-sans-body">
                Poppy&apos;s source code and interactive web walkthrough are live; the signed Windows installer release is currently being finalized ahead of packaging.
              </p>
            </div>
          )}

          {project.demoType === 'minecraft-mod' && (
            <div className="my-6 bg-[#17151b] p-5 rounded-xl space-y-3 font-mono-tech text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#b5a3cd] font-bold">Published Modrinth Suite (20K+ Downloads)</span>
                <span className="text-[#c4bed0]/55 text-[10px]">JAVA 17/21 · FABRIC & NEOFORGE</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                <div className="bg-[#27232d] p-3.5 rounded-lg space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#b5a3cd] font-bold">Bigger Ender Chest</span>
                    <span className="text-[10px] text-[#c4bed0]/60">14.8K+</span>
                  </div>
                  <span className="text-[11px] text-[#c4bed0]/75 block">54-slot expanded Ender Chest storage (Fabric)</span>
                </div>
                <div className="bg-[#27232d] p-3.5 rounded-lg space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#b5a3cd] font-bold">Veinminer Crouch</span>
                    <span className="text-[10px] text-[#c4bed0]/60">2.4K+</span>
                  </div>
                  <span className="text-[11px] text-[#c4bed0]/75 block">BFS connected ore mining with server config (Fabric & NeoForge)</span>
                </div>
                <div className="bg-[#27232d] p-3.5 rounded-lg space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#b5a3cd] font-bold">F3 Advance</span>
                    <span className="text-[10px] text-[#c4bed0]/60">1.7K+</span>
                  </div>
                  <span className="text-[11px] text-[#c4bed0]/75 block">Color-coded F3 debug HUD with per-line toggles (Fabric)</span>
                </div>
                <div className="bg-[#27232d] p-3.5 rounded-lg space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#b5a3cd] font-bold">Barrel Extender</span>
                    <span className="text-[10px] text-[#c4bed0]/60">1.0K+</span>
                  </div>
                  <span className="text-[11px] text-[#c4bed0]/75 block">54-slot expanded vanilla barrels (Fabric)</span>
                </div>
                <div className="bg-[#27232d] p-3.5 rounded-lg space-y-1 sm:col-span-2 lg:col-span-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#b5a3cd] font-bold">Bigger Shulker Boxes</span>
                    <span className="text-[10px] text-[#c4bed0]/60">520+</span>
                  </div>
                  <span className="text-[11px] text-[#c4bed0]/75 block">Double-chest capacity (54 slots) for Shulker Boxes in singleplayer & server (Fabric)</span>
                </div>
              </div>
            </div>
          )}

          {project.subProjects && project.subProjects.length > 0 && (
            <div className="my-6 space-y-3 pt-4">
              <h3 className="font-mono-tech text-xs text-[#a796bd] uppercase tracking-wider">
                Included Projects
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {project.subProjects.map(sub => (
                  <div key={sub.name} className="bg-[#17151b] p-5 rounded-xl space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-sm font-bold text-[#efecf4]">{sub.name}</span>
                      <span className="font-mono-tech text-[11px] text-[#b5a3cd]">{sub.year}</span>
                    </div>
                    <p className="text-sm text-[#c4bed0] leading-relaxed">{sub.summary}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="font-mono-tech text-[11px] text-[#c4bed0]/65">{sub.stack}</span>
                      {sub.githubUrl && (
                        <a
                          href={sub.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-tech text-xs text-[#b5a3cd] hover:underline inline-flex items-center gap-1"
                        >
                          <span>GitHub</span>
                          <span className="material-symbols-outlined text-sm">north_east</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 bg-[#6c5d7e] hover:bg-[#7d6c91] text-[#f5f2f9] font-mono-tech text-xs uppercase font-bold rounded-lg transition flex items-center gap-2"
              >
                <span>Launch Live Website</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 bg-[#2a2630] hover:bg-[#363140] text-[#efecf4] font-mono-tech text-xs uppercase font-bold rounded-lg transition flex items-center gap-2"
              >
                <span>View on Github</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            )}
            {project.modrinthUrl && (
              <a
                href={project.modrinthUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 bg-[#2a2630] hover:bg-[#363140] text-[#efecf4] font-mono-tech text-xs uppercase font-bold rounded-lg transition flex items-center gap-2"
              >
                <span>Modrinth Page</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

