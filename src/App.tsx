import { useState, useEffect, useRef } from 'react';
import LoadingIntro from './components/LoadingIntro';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';

const SKIP_INTRO = true; // Toggle this to true to skip the loading animation during development

function App() {
  const [showIntro, setShowIntro] = useState(!SKIP_INTRO);
  const autoScrollTimerRef = useRef<number | null>(null);
  const hasScrolledRef = useRef(false);

  // Scroll to top on page load/refresh
  useEffect(() => {
    window.scrollTo(0, 0);
    window.history.scrollRestoration = 'manual';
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
    <div className="relative">
      {showIntro && <LoadingIntro onComplete={handleIntroComplete} />}
      {!showIntro && (
        <>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
        </>
      )}
    </div>
  );
}

export default App;