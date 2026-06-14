import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Track active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[100]"
        style={{
          background: scrolled
            ? 'rgba(5, 5, 5, 0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(255, 213, 79, 0.1)'
            : '1px solid transparent',
          transition: 'all 0.4s ease',
        }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={e => { e.preventDefault(); handleNavClick('#home'); }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg"
                style={{
                  background: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
                  color: '#050505',
                  fontFamily: 'Poppins, sans-serif',
                  boxShadow: '0 0 20px rgba(255,213,79,0.3)',
                }}
              >
                B
              </div>
              <span
                className="font-black text-xl tracking-widest"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  background: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                BAGUS
              </span>
            </motion.a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                  whileHover={{ scale: 1.05 }}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-200"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    color: activeSection === link.href.slice(1)
                      ? '#FFD54F'
                      : 'rgba(255,255,255,0.6)',
                  }}
                >
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(255,213,79,0.08)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* CTA button desktop */}
            <motion.a
              href="https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20dengan%20jasa%20Anda"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:flex btn-primary text-sm py-2.5 px-5"
              style={{ textDecoration: 'none' }}
            >
              Hire Me ✦
            </motion.a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="block h-px w-6"
                  style={{ background: '#FFD54F' }}
                  animate={{
                    rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                    y: menuOpen && i === 0 ? 7 : menuOpen && i === 2 ? -7 : 0,
                    opacity: menuOpen && i === 1 ? 0 : 1,
                    width: i === 1 ? (menuOpen ? '100%' : '75%') : '100%',
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-[99] md:hidden"
            style={{
              background: 'rgba(5, 5, 5, 0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 213, 79, 0.15)',
            }}
          >
            <div className="section-container py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    color: activeSection === link.href.slice(1) ? '#FFD54F' : 'rgba(255,255,255,0.7)',
                    background: activeSection === link.href.slice(1) ? 'rgba(255,213,79,0.08)' : 'transparent',
                    border: '1px solid',
                    borderColor: activeSection === link.href.slice(1) ? 'rgba(255,213,79,0.2)' : 'transparent',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20dengan%20jasa%20Anda"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="btn-primary mt-2 justify-center"
                style={{ textDecoration: 'none' }}
              >
                Hire Me ✦
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
