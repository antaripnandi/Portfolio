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
            className="relative w-full max-w-4xl bg-[#1a1714] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#231f1b] border-b border-white/10 no-print flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#f2c08d] text-lg">description</span>
                <span className="font-mono-tech text-xs uppercase font-bold text-[#eae1db] tracking-wider">
                  Curriculum Vitae / Resume
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={handlePrintPdf}
                  className="px-3.5 py-1.5 bg-[#f2c08d] text-[#16130f] hover:bg-[#e0b07d] rounded-lg font-mono-tech text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer shadow active:scale-95"
                  title="Print or Save CV as PDF"
                >
                  <span className="material-symbols-outlined text-sm">print</span>
                  <span>Save as PDF</span>
                </button>

                <button
                  onClick={() => triggerDownload(buildCvHtml(true), 'text/html;charset=utf-8', 'Antarip_Nandi_CV.html')}
                  className="px-2.5 sm:px-3 py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 text-[#d4c4b7] hover:text-white rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Download HTML CV file"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span className="hidden sm:inline">HTML CV</span>
                </button>

                <button
                  onClick={() => triggerDownload(buildCvText(), 'text/plain;charset=utf-8', 'Antarip_Nandi_CV.txt')}
                  className="px-2.5 sm:px-3 py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 text-[#d4c4b7] hover:text-white rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Download plain text CV"
                >
                  <span className="material-symbols-outlined text-sm">text_snippet</span>
                  <span className="hidden md:inline">Text CV</span>
                </button>

                <a
                  href={CV_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-3 py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 text-[#d4c4b7] hover:text-white rounded-lg font-mono-tech text-xs uppercase transition flex items-center gap-1.5 cursor-pointer active:scale-95 no-underline"
                  title="View GitHub Profile"
                >
                  <span className="material-symbols-outlined text-sm">code</span>
                  <span className="hidden md:inline">GitHub</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-1.5 bg-white/5 hover:bg-white/15 text-[#d4c4b7] hover:text-white rounded-lg transition cursor-pointer ml-1"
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
              className="p-5 sm:p-8 md:p-10 overflow-y-auto overscroll-contain custom-scrollbar space-y-8 text-[#eae1db] font-sans-body"
              id="printable-cv-area"
            >
              {/* CV Header */}
              <div className="border-b border-white/10 pb-6 cv-header">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h1 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#eae1db]">
                      {CV_DATA.name}
                    </h1>
                    <p className="font-mono-tech text-xs sm:text-sm text-[#f2c08d] uppercase tracking-wider mt-1 font-semibold cv-accent">
                      {CV_DATA.role}
                    </p>
                  </div>

                  <div className="font-mono-tech text-xs text-[#d4c4b7]/80 space-y-1 text-left md:text-right cv-text-muted">
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#f2c08d]">location_on</span>
                      <span>{CV_DATA.location}</span>
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#f2c08d]">mail</span>
                      <a href={`mailto:${CV_DATA.email}`} className="hover:text-[#f2c08d] transition">
                        {CV_DATA.email}
                      </a>
                    </p>
                    <p className="flex items-center md:justify-end gap-1.5">
                      <span className="material-symbols-outlined text-xs text-[#f2c08d]">code</span>
                      <a href={CV_DATA.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#f2c08d] transition">
                        {CV_DATA.githubDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#d4c4b7]/90 leading-relaxed mt-4 max-w-3xl cv-text-muted">
                  <strong className="text-[#eae1db] font-medium">{CV_DATA.summaryLead}</strong> {CV_DATA.summaryBody}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#f2c08d] font-bold border-b border-white/10 pb-1.5 cv-accent cv-border">
                  01 // EDUCATION
                </h2>

                <div className="space-y-3">
                  {CV_DATA.education.map((edu, idx) => (
                    <div
                      key={edu.school}
                      className={`flex flex-col sm:flex-row sm:items-start justify-between gap-1 ${
                        idx > 0 ? 'border-t border-white/5 pt-2.5' : ''
                      }`}
                    >
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-[#eae1db]">{edu.school}</h3>
                        <p className="text-xs text-[#d4c4b7]/80 font-mono-tech cv-text-muted">{edu.detail}</p>
                      </div>
                      <span className="font-mono-tech text-xs text-[#f2c08d] font-semibold whitespace-nowrap cv-accent">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-3">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#f2c08d] font-bold border-b border-white/10 pb-1.5 cv-accent cv-border">
                  02 // TECHNICAL SKILLS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-tech text-xs">
                  <div className="bg-[#231f1b] border border-white/5 p-3.5 rounded-xl space-y-1.5 cv-border">
                    <span className="text-[#f2c08d] uppercase font-bold block text-[11px] cv-accent">
                      Core — Hands-On &amp; Shipped
                    </span>
                    <p className="text-[#d4c4b7] leading-relaxed cv-text-muted">
                      {CV_DATA.coreSkills.join(', ')}
                    </p>
                  </div>

                  <div className="bg-[#231f1b] border border-white/5 p-3.5 rounded-xl space-y-1.5 cv-border">
                    <span className="text-[#f2c08d] uppercase font-bold block text-[11px] cv-accent">
                      Exploring &amp; Active Coursework
                    </span>
                    <p className="text-[#d4c4b7] leading-relaxed cv-text-muted">
                      {CV_DATA.learningSkills.join(', ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Projects */}
              <div className="space-y-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#f2c08d] font-bold border-b border-white/10 pb-1.5 cv-accent cv-border">
                  03 // FEATURED PROJECTS
                </h2>

                <div className="space-y-4">
                  {CV_DATA.projects.map((proj) => (
                    <div key={proj.title} className="space-y-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-bold text-sm sm:text-base text-[#eae1db]">{proj.title}</h3>
                        <span className="font-mono-tech text-[11px] text-[#f2c08d] whitespace-nowrap cv-accent">
                          {proj.date}
                        </span>
                      </div>
                      <p className="text-xs text-[#d4c4b7]/90 leading-relaxed cv-text-muted">
                        <strong className="text-[#eae1db] font-medium">{proj.lead}</strong> {proj.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages & Interests */}
              <div className="space-y-3 pt-2">
                <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#f2c08d] font-bold border-b border-white/10 pb-1.5 cv-accent cv-border">
                  04 // LANGUAGES &amp; ADDITIONAL INTERESTS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#d4c4b7]/90 font-mono-tech cv-text-muted">
                  <div>
                    <span className="text-[#eae1db] font-bold block mb-1">Languages Spoken:</span>
                    <p>{CV_DATA.languagesSpoken}</p>
                  </div>
                  <div>
                    <span className="text-[#eae1db] font-bold block mb-1">Outside Class:</span>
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
