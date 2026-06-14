import { lazy, Suspense, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ErrorBoundary, HeroFallback } from './ErrorBoundary';

const Scene3D = lazy(() => import('./Scene3D'));

const roles = ['AI App Developer', 'Mobile App Developer', 'Fullstack Developer'];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const typingRef = useRef(null);

  // Check WebGL availability
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const isAvailable = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setHasWebGL(isAvailable);
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText.length < current.length) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 80);
    } else if (!isDeleting && displayText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(prev => prev.slice(0, -1)), 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex(i => (i + 1) % roles.length);
    }

    typingRef.current = timeout;
    return () => clearTimeout(typingRef.current);
  }, [displayText, isDeleting, roleIndex]);

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100vh', background: 'transparent' }}
    >
      {/* Radial glow behind hero */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,213,79,0.06) 0%, transparent 70%)',
        }}
      />

      {/* 3D canvas — full viewport */}
      <div className="absolute inset-0 z-0">
        <ErrorBoundary fallback={<HeroFallback />}>
          {hasWebGL ? (
            <Suspense fallback={<HeroFallback />}>
              <Scene3D mouseX={mousePos.x} mouseY={mousePos.y} />
            </Suspense>
          ) : (
            <HeroFallback />
          )}
        </ErrorBoundary>
      </div>

      {/* Dark overlay gradient at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }}
      />

      {/* Hero content */}
      <div
        className="relative z-20 flex items-center justify-center min-h-screen"
        style={{ paddingTop: '80px' }}
      >
        <div className="section-container text-center">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass glow-border">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium tracking-wider" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter' }}>
                Open for remote opportunities
              </span>
            </div>
          </motion.div>

          {/* Main title */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-4"
          >
            <h1
              className="font-black leading-none tracking-tight"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: 'clamp(4rem, 12vw, 9rem)',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FFD54F 40%, #FF8F00 70%, #FFD54F 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: 'none',
                filter: 'drop-shadow(0 0 30px rgba(255,213,79,0.3))',
              }}
            >
              BAGUS
            </h1>
          </motion.div>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
            style={{ minHeight: '40px' }}
          >
            <span
              className="text-xl md:text-2xl font-semibold"
              style={{ color: '#FFD54F', fontFamily: 'Inter, sans-serif' }}
            >
              {displayText}
              <span
                className="inline-block w-0.5 h-6 ml-1 align-middle animate-pulse"
                style={{ background: '#FFD54F' }}
              />
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif' }}
          >
            "Membangun aplikasi modern menggunakan{' '}
            <span style={{ color: '#FFD54F' }}>AI</span>, Android,{' '}
            <span style={{ color: '#FFD54F' }}>Web</span>, dan Automasi."
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleScroll('projects')}
              className="btn-primary"
            >
              <span>🚀</span> Lihat Project
            </motion.button>
            <motion.a
              href="https://wa.me/6285228698534"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              <span>💬</span> Hubungi Saya
            </motion.a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter' }}>
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-12"
              style={{ background: 'linear-gradient(to bottom, rgba(255,213,79,0.6), transparent)' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
