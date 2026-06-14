import { useState, useCallback, lazy, Suspense } from 'react';
import LoadingScreen from './components/loading/LoadingScreen';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/hero/HeroSection';
import ParticleBackground from './components/background/ParticleBackground';
import Footer from './components/layout/Footer';
import { SectionErrorBoundary } from './components/common/SectionErrorBoundary';

// Lazy-load heavy sections
const AboutSection = lazy(() => import('./components/about/AboutSection'));
const SkillsSection = lazy(() => import('./components/skills/SkillsOrbit'));
const ProjectsSection = lazy(() => import('./components/projects/ProjectsSection'));
const TimelineSection = lazy(() => import('./components/experience/TimelineSection'));
const TechWall = lazy(() => import('./components/techstack/TechWall'));
const ContactSection = lazy(() => import('./components/contact/ContactSection'));

// Section fallback
const SectionFallback = () => (
  <div className="py-32 flex items-center justify-center">
    <div
      className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
      style={{ borderColor: 'rgba(255,213,79,0.5)', borderTopColor: 'transparent' }}
    />
  </div>
);

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: '#050505' }}>
      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Global particle background */}
      <ParticleBackground />

      {/* Main site content */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease',
          pointerEvents: loaded ? 'auto' : 'none',
        }}
      >
        {/* Navigation */}
        <Navbar />

        {/* Hero — not lazy (above fold) */}
        <HeroSection />

        {/* All other sections lazy-loaded */}
        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="About">
            <AboutSection />
          </SectionErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="Skills">
            <SkillsSection />
          </SectionErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="Projects">
            <ProjectsSection />
          </SectionErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="Journey">
            <TimelineSection />
          </SectionErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="Tech Stack">
            <TechWall />
          </SectionErrorBoundary>
        </Suspense>



        <Suspense fallback={<SectionFallback />}>
          <SectionErrorBoundary sectionName="Contact">
            <ContactSection />
          </SectionErrorBoundary>
        </Suspense>

        <Footer />
      </div>
    </div>
  );
}
