import { useState, useEffect, useRef } from 'react';
import LoadingIntro from './components/LoadingIntro';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

const SKIP_INTRO = false; // Toggle this to true to skip the loading animation during development

function App() {
  const [showIntro, setShowIntro] = useState(!SKIP_INTRO);
  const autoScrollTimerRef = useRef<number | null>(null);
  const hasScrolledRef = useRef(false);

  // Scroll to top on page load/refresh - ensures hero section is visible
  useEffect(() => {
    // Immediate scroll to top
    window.scrollTo(0, 0);

    // Prevent browser from restoring scroll position
    window.history.scrollRestoration = 'manual';

    // Handle page visibility change (for tab switches)
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);

    // Start auto-scroll timer after intro completes
    autoScrollTimerRef.current = setTimeout(() => {
      if (!hasScrolledRef.current) {
        // Auto-scroll to trigger hero animations
        window.scrollTo({
          top: 100,
          behavior: 'smooth'
        });
      }
    }, 10000); // 10 seconds
  };

  useEffect(() => {
    if (showIntro) return;

    const handleScroll = () => {
      hasScrolledRef.current = true;
      // Clear the auto-scroll timer if user scrolls
      if (autoScrollTimerRef.current) {
        clearTimeout(autoScrollTimerRef.current);
        autoScrollTimerRef.current = null;
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('wheel', handleScroll);
    window.addEventListener('touchmove', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchmove', handleScroll);
      if (autoScrollTimerRef.current) {
        clearTimeout(autoScrollTimerRef.current);
      }
    };
  }, [showIntro]);

  return (
    <div className="relative bg-[#0a0a0a]">
      {/* Single global grain overlay */}
      <div className="grain-overlay" />
      {showIntro && <LoadingIntro onComplete={handleIntroComplete} />}
      {!showIntro && (
        <>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </>
      )}
    </div>
  );
}

export default App;
