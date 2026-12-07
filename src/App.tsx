import React, { Suspense, lazy, useState, useEffect, useCallback, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Project } from './types';
import { PROJECTS_DATA } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SongRecommendations } from './components/SongRecommendations';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { NowSection } from './components/NowSection';
import { BeyondSection } from './components/BeyondSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { PointerSpotlight } from './components/PointerSpotlight';
import { IntroSplashScreen } from './components/IntroSplashScreen';

const ProjectCaseStudy = lazy(() =>
  import('./components/ProjectCaseStudy').then((m) => ({ default: m.ProjectCaseStudy }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

const getProjectFromHash = (): Project | null => {
  const match = window.location.hash.match(/^#\/work\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PROJECTS_DATA.find((p) => p.id === slug) || null;
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => getProjectFromHash());
  const [splashFinished, setSplashFinished] = useState<boolean>(() => Boolean(getProjectFromHash()));
  const finishSplash = useCallback(() => setSplashFinished(true), []);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  const openProjectCaseStudy = useCallback((project: Project) => {
    const targetHash = `#/work/${project.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setSelectedProject(project);
  }, []);

  const closeProjectCaseStudy = useCallback(() => {
    if (window.location.hash.startsWith('#/work/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      const workEl = document.getElementById('work');
      if (workEl) {
        workEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
      }
    });
  }, []);

  // Sync browser back/forward navigation with case study route
  useEffect(() => {
    const syncFromHash = () => {
      const matched = getProjectFromHash();
      setSelectedProject(matched);
      if (!matched) {
        window.requestAnimationFrame(() => {
          const workEl = document.getElementById('work');
          if (workEl) {
            workEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
          }
        });
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Dynamic document title synced to active section or active project case study
  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} · Antarip Nandi`;
      return;
    }
    const labels: Record<string, string> = {
      about: 'About',
      work: 'Work',
      now: 'Now',
      beyond: 'Beyond',
      contact: 'Contact',
    };
    const label = labels[activeSection];
    document.title = label ? `Antarip Nandi · ${label}` : 'Antarip Nandi | Portfolio';
  }, [activeSection, selectedProject]);

  // Initialize Lenis smooth inertia scrolling across desktop, mobile, tablet, laptop, etc.
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
      prevent: (node) => {
        return (
          node.hasAttribute('data-lenis-prevent') ||
          node.closest('[data-lenis-prevent]') !== null ||
          node.classList.contains('overflow-y-auto')
        );
      },
    });

    // Attach to window so components/navbars can trigger lenis.scrollTo()
    lenisRef.current = lenis;
    (window as any).lenis = lenis;
    lenis.stop();

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as any).lenis;
    };
  }, []);

  // Keep Lenis strictly paused while the intro is playing, then reset to top & start
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (splashFinished) {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [splashFinished]);

  useEffect(() => {
    // Disable browser automatic scroll restoration on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Instantly scroll to top on mount
    window.scrollTo(0, 0);

    // Also handle beforeunload/unload to ensure page resets to top on fresh reloads
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['about', 'work', 'now', 'beyond', 'contact'];
      const viewportMid = window.innerHeight * 0.35; // 35% from top of viewport
      let currentSection = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid && rect.bottom >= viewportMid) {
            currentSection = id;
            break;
          }
        }
      }

      // Special check if user is at the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        currentSection = 'contact';
      }

      setActiveSection(currentSection);
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative bg-[#1b191f] text-[#efecf4] font-sans-body min-h-screen selection:bg-[#9d8cb3] selection:text-[#1b191f]">
      {/* Intro Splash Screen (skipped if user has already finished splash or opened a direct case study URL) */}
      {!splashFinished && <IntroSplashScreen onComplete={finishSplash} />}

      {/* Custom Fluid Cursor */}
      <CustomCursor />

      {/* Ambient Pointer Spotlight */}
      <PointerSpotlight />

      {selectedProject ? (
        <main className="relative z-10 min-h-screen">
          <Suspense fallback={null}>
            <ProjectCaseStudy
              project={selectedProject}
              allProjects={PROJECTS_DATA}
              onBack={closeProjectCaseStudy}
              onSelectProject={openProjectCaseStudy}
            />
          </Suspense>
        </main>
      ) : (
        <>
          {/* Floating navigation */}
          <Navbar
            activeSection={activeSection}
            isSplashFinished={splashFinished}
          />

          {/* Main Sections */}
          <main className="relative z-10">
            <HeroSection
              isSplashFinished={splashFinished}
            />
            <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            <SongRecommendations />
            <WorkSection onSelectProject={openProjectCaseStudy} />
            <NowSection />
            <BeyondSection />
            <ContactSection />
          </main>
        </>
      )}

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Resume / CV modal */}
      <Suspense fallback={null}>
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </Suspense>

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}
