import { motion } from 'framer-motion';

const socials = [
  { href: 'https://github.com/bagusramadhan445', icon: '🐙', label: 'GitHub' },
  { href: 'mailto:mmaulanabagusramadhan@gmail.com', icon: '✉️', label: 'Email' },
  { href: 'https://wa.me/6285228698534', icon: '💬', label: 'WhatsApp' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,213,79,0.2), transparent)' }}
      />

      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,213,79,0.05) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg"
              style={{
                background: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
                color: '#050505',
                fontFamily: 'Poppins',
                boxShadow: '0 0 20px rgba(255,213,79,0.3)',
              }}
            >
              B
            </div>
            <div>
              <span
                className="font-black text-xl tracking-widest block"
                style={{
                  fontFamily: 'Poppins',
                  background: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                BAGUS
              </span>
              <span
                className="text-xs"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter' }}
              >
                AI App Developer
              </span>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm text-center italic"
            style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter', maxWidth: 300 }}
          >
            "Membangun aplikasi modern menggunakan AI, Android, Web, dan Automasi."
          </motion.p>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {socials.map(social => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,213,79,0.12)',
                }}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(label => (
            <motion.a
              key={label}
              href={`#${label.toLowerCase()}`}
              whileHover={{ color: '#FFD54F', y: -2 }}
              onClick={e => {
                e.preventDefault();
                document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-medium transition-all"
              style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter', textDecoration: 'none' }}
            >
              {label}
            </motion.a>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter' }}
          >
            © {year} BAGUS. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.15)', fontFamily: 'Inter' }}
          >
            Built with React + Three.js + Framer Motion ✦
          </p>
        </div>
      </div>
    </footer>
  );
}
