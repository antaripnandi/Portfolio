import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CV_DATA, buildCvHtml, buildCvText } from '../data/cvData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  // Prevent background scrolling & stop Lenis when Resume modal is open
  useEffect(() => {
    if (isOpen) {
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
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrintPdf = () => {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.zIndex = '-9999';
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document || iframe.contentDocument;
      if (doc) {
        doc.open();
        doc.write(buildCvHtml(false));
        doc.close();

        setTimeout(() => {
          try {
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
          } catch (e) {
            console.error('Print trigger error:', e);
            window.print();
          } finally {
            setTimeout(() => {
              if (document.body.contains(iframe)) {
                document.body.removeChild(iframe);
              }
            }, 1000);
          }
        }, 300);
      }
    } catch {
      window.print();
    }
  };

  const triggerDownload = (content: string, mimeType: string, filename: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-0 z-[300] flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[-1] cursor-pointer no-print"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#1f1c24] rounded-2xl shadow-[0_28px_72px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh] my-auto"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#27232d] no-print flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#b5a3cd] text-lg">description</span>
                <span className="font-mono-tech text-xs uppercase font-bold text-[#efecf4] tracking-wider">
                  Curriculum Vitae / Resume
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={handlePrintPdf}
                  className="px-3.5 py-1.5 bg-[#6c5d7e] text-[#f5f2f9] hover:bg-[#7d6c91] rounded-lg font-mono-tech text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer shadow active:scale-95"
                  title="Print or Save CV as PDF"
                >
                  <span className="material-symbols-outlined text-sm">print</span>
                  <span>Save as PDF</span>
                </button>

                <button
                  onClick={() => triggerDownload(buildCvHtml(true), 'text/html;charset=utf-8', 'Antarip_Nandi_CV.html')}
                  className="px-2.5 sm:px-3 py-1.5 bg-[#312d39] hover:bg-[#3c3646] text-[#c4bed0] hover:text-[#f5f2f9] rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Download HTML CV file"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span className="hidden sm:inline">HTML CV</span>
                </button>

                <button
                  onClick={() => triggerDownload(buildCvText(), 'text/plain;charset=utf-8', 'Antarip_Nandi_CV.txt')}
                  className="px-2.5 sm:px-3 py-1.5 bg-[#312d39] hover:bg-[#3c3646] text-[#c4bed0] hover:text-[#f5f2f9] rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Download plain text CV"
                >
                  <span className="material-symbols-outlined text-sm">text_snippet</span>
                  <span className="hidden md:inline">Text CV</span>
                </button>

                <a
                  href={CV_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-3 py-1.5 bg-[#312d39] hover:bg-[#3c3646] text-[#c4bed0] hover:text-[#f5f2f9] rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95 no-underline"
                  title="View GitHub Profile"
                >
                  <span className="material-symbols-outlined text-sm">code</span>
                  <span className="hidden md:inline">GitHub</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-1.5 bg-[#312d39] hover:bg-[#3c3646] text-[#c4bed0] hover:text-[#f5f2f9] rounded-lg transition cursor-pointer ml-1"
                  title="Close Modal"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            </div>

            {/* Resume Content Body (driven from CV_DATA) */}
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="p-5 sm:p-8 md:p-10 overflow-y-auto overscroll-contain custom-scrollbar space-y-8 text-[#efecf4] font-sans-body"
              id="printable-cv-area"
            >
              {/* CV Header */}
              <div className="pb-4 cv-header">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h1 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#efecf4]">
                      {CV_DATA.name}
                    </h1>
                    <p className="font-mono-tech text-xs sm:text-sm text-[#b5a3cd] uppercase tracking-wider mt-1 font-semibold cv-accent">
                      {CV_DATA.role}
                    </p>
                  </div>

                  <div className="font-mono-tech text-xs text-[#c4bed0]/80 space-y-1 text-left md:text-right cv-text-muted">
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#a796bd]">location_on</span>
                      <span>{CV_DATA.location}</span>
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#a796bd]">mail</span>
                      <a href={`mailto:${CV_DATA.email}`} className="hover:text-[#b5a3cd] transition">
                        {CV_DATA.email}
                      </a>
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#a796bd]">language</span>
                      <a href={CV_DATA.portfolioUrl} target="_blank" rel="noreferrer" className="hover:text-[#b5a3cd] transition">
                        {CV_DATA.portfolioDisplay}
                      </a>
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#a796bd]">code</span>
                      <a href={CV_DATA.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#b5a3cd] transition">
                        {CV_DATA.githubDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#c4bed0]/90 leading-relaxed mt-4 max-w-3xl cv-text-muted">
                  <strong className="text-[#efecf4] font-medium">{CV_DATA.summaryLead}</strong> {CV_DATA.summaryBody}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-3">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#a796bd] font-bold pb-1 cv-accent">
                  01 // TECHNICAL SKILLS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-tech text-xs">
                  {CV_DATA.skillGroups.map((group) => (
                    <div key={group.label} className="bg-[#27232d] p-4 rounded-xl space-y-1.5">
                      <span className="text-[#b5a3cd] uppercase font-bold block text-[11px] cv-accent">
                        {group.label}
                      </span>
                      <p className="text-[#c4bed0] leading-relaxed cv-text-muted">
                        {group.items.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Projects */}
              <div className="space-y-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#a796bd] font-bold pb-1 cv-accent">
                  02 // FEATURED PROJECTS
                </h2>

                <div className="space-y-4">
                  {CV_DATA.projects.map((proj) => (
                    <div key={proj.title} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="font-bold text-sm sm:text-base text-[#efecf4]">{proj.title}</h3>
                          {(proj.linkUrl || proj.repoUrl) && (
                            <span className="font-mono-tech text-[11px] text-[#b5a3cd]">
                              {proj.linkUrl && (
                                <a href={proj.linkUrl} target="_blank" rel="noreferrer" className="hover:underline">
                                  {proj.linkLabel}
                                </a>
                              )}
                              {proj.linkUrl && proj.repoUrl && ' · '}
                              {proj.repoUrl && (
                                <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="hover:underline">
                                  {proj.repoLabel}
                                </a>
                              )}
                            </span>
                          )}
                        </div>
                        <span className="font-mono-tech text-[11px] text-[#b5a3cd] whitespace-nowrap cv-accent">
                          {proj.date}
                        </span>
                      </div>
                      <p className="font-mono-tech text-[11px] text-[#c4bed0]/75 cv-text-muted">{proj.stack}</p>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-[#c4bed0]/90 leading-relaxed cv-text-muted">
                        {proj.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#a796bd] font-bold pb-1 cv-accent">
                  03 // EDUCATION
                </h2>

                <div className="space-y-2.5">
                  {CV_DATA.education.map((edu) => (
                    <div
                      key={edu.school}
                      className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 bg-[#27232d] rounded-xl p-4"
                    >
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-[#efecf4]">
                          {edu.school} <span className="font-normal text-xs text-[#c4bed0]/80">— {edu.location}</span>
                        </h3>
                        <p className="text-xs text-[#c4bed0]/80 font-mono-tech cv-text-muted">{edu.detail}</p>
                      </div>
                      <span className="font-mono-tech text-xs text-[#b5a3cd] font-semibold whitespace-nowrap cv-accent">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages & Interests */}
              <div className="space-y-3 pt-2">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#a796bd] font-bold pb-1 cv-accent">
                  04 // LANGUAGES &amp; ADDITIONAL INTERESTS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#c4bed0]/90 font-mono-tech cv-text-muted">
                  <div>
                    <span className="text-[#efecf4] font-bold block mb-1">Languages Spoken:</span>
                    <p>{CV_DATA.languagesSpoken}</p>
                  </div>
                  <div>
                    <span className="text-[#efecf4] font-bold block mb-1">Outside Class:</span>
                    <p>{CV_DATA.interests}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
