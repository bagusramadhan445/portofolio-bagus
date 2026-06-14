import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';



const highlights = [
  { icon: '🤖', title: 'AI Assistant', desc: 'Integrasi Gemini & OpenRouter untuk chatbot cerdas' },
  { icon: '📱', title: 'Android App', desc: 'Native Kotlin dengan UI/UX modern dan performatif' },
  { icon: '⚙️', title: 'Laravel System', desc: 'REST API robust dan sistem manajemen fullstack' },
  { icon: '⚛️', title: 'React Dashboard', desc: 'Dashboard interaktif dengan data visualisasi real-time' },
  { icon: '🔧', title: 'Automation Tool', desc: 'Automasi workflow dan proses bisnis efisien' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,213,79,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-badge">✦ Tentang Saya</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins, sans-serif', color: '#F5F5F5' }}
          >
            Siapa <span className="text-gold-gradient">BAGUS</span>?
          </h2>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Developer yang passionate membangun produk digital berkualitas tinggi dengan teknologi terkini.
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
          {/* Left: Bio card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="card-glass p-8 relative overflow-hidden"
          >
            {/* Decorative corner */}
            <div
              className="absolute top-0 right-0 w-32 h-32 opacity-20"
              style={{
                background: 'radial-gradient(circle at top right, #FFD54F, transparent 70%)',
              }}
            />

            {/* Avatar */}
            <div className="flex items-center gap-5 mb-6">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-3xl flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
                  color: '#050505',
                  fontFamily: 'Poppins',
                  boxShadow: '0 0 30px rgba(255,213,79,0.4)',
                }}
              >
                B
              </motion.div>
              <div>
                <h3
                  className="text-2xl font-black"
                  style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
                >
                  BAGUS
                </h3>
                <p className="text-sm" style={{ color: '#FFD54F', fontFamily: 'Inter' }}>
                  AI App • Mobile • Fullstack
                </p>
              </div>
            </div>

            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Inter' }}
            >
              Saya adalah developer yang berfokus pada membangun aplikasi berkualitas tinggi menggunakan teknologi
              modern. Dengan keahlian di bidang <span style={{ color: '#FFD54F' }}>AI integration</span>,{' '}
              <span style={{ color: '#FFD54F' }}>Android native</span>, dan{' '}
              <span style={{ color: '#FFD54F' }}>fullstack web</span>, saya menciptakan solusi digital yang
              memberikan nilai nyata bagi pengguna dan bisnis.
            </p>

            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
            >
              Selalu up-to-date dengan perkembangan teknologi terbaru, terutama di bidang AI dan machine learning.
              Saya percaya bahwa teknologi yang tepat dapat memecahkan masalah nyata secara elegan.
            </p>

            {/* Decorative line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,213,79,0.3), transparent)' }}
            />
          </motion.div>

          {/* Right: Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                whileHover={{ scale: 1.03, translateY: -4 }}
                className="card-glass p-4 group cursor-default"
                style={{
                  gridColumn: i === 4 ? 'span 2' : 'span 1',
                }}
              >
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <h4
                  className="text-sm font-bold mb-1 group-hover:text-yellow-400 transition-colors"
                  style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
                >
                  {item.title}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter' }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>


      </div>
    </section>
  );
}
