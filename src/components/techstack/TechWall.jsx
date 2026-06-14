import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const techStack = [
  { name: 'Android', icon: '🤖', color: '#3DDC84', desc: 'Native App' },
  { name: 'React', icon: '⚛️', color: '#61DAFB', desc: 'Frontend' },
  { name: 'Laravel', icon: '🔴', color: '#FF2D20', desc: 'Backend' },
  { name: 'MySQL', icon: '🗄️', color: '#4479A1', desc: 'Database' },
  { name: 'Firebase', icon: '🔥', color: '#FFCA28', desc: 'Cloud' },
  { name: 'GitHub', icon: '🐙', color: '#FFFFFF', desc: 'Version Control' },
  { name: 'Gemini AI', icon: '✨', color: '#4285F4', desc: 'AI API' },
  { name: 'Kotlin', icon: '🟣', color: '#7F52FF', desc: 'Language' },
  { name: 'Tailwind', icon: '🎨', color: '#06B6D4', desc: 'CSS Framework' },
  { name: 'Node.js', icon: '🟢', color: '#339933', desc: 'Runtime' },
  { name: 'Three.js', icon: '🌐', color: '#FFFFFF', desc: '3D Library' },
  { name: 'OpenRouter', icon: '🔮', color: '#8B5CF6', desc: 'AI Gateway' },
];

export default function TechWall() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="techstack" className="relative py-32 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,213,79,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-badge">✦ Teknologi</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Technology <span className="text-gold-gradient">Wall</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Arsenal teknologi yang saya gunakan setiap hari
          </p>
        </motion.div>

        {/* Tech grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {techStack.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} isInView={isInView} />
          ))}
        </motion.div>

        {/* Marquee strip */}
        <div className="mt-16 overflow-hidden">
          <div
            className="flex gap-8 whitespace-nowrap"
            style={{
              animation: 'marquee 20s linear infinite',
            }}
          >
            {[...techStack, ...techStack].map((tech, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 text-sm font-medium flex-shrink-0"
                style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter' }}
              >
                <span>{tech.icon}</span>
                {tech.name}
                <span style={{ color: 'rgba(255,213,79,0.3)' }}>✦</span>
              </span>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}

function TechCard({ tech, index, isInView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
      whileHover={{ scale: 1.08, y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex flex-col items-center justify-center p-5 rounded-2xl text-center cursor-pointer group transition-all"
      style={{
        background: hovered
          ? `radial-gradient(circle at center, ${tech.color}15, rgba(10,10,10,0.95))`
          : 'rgba(10, 10, 10, 0.6)',
        border: `1px solid ${hovered ? tech.color + '40' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hovered ? `0 0 25px ${tech.color}20, 0 20px 40px rgba(0,0,0,0.4)` : 'none',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Glow top */}
      {hovered && (
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${tech.color}80, transparent)` }}
        />
      )}

      <motion.span
        animate={hovered ? { scale: 1.2, rotate: [0, -5, 5, 0] } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl mb-3 block"
      >
        {tech.icon}
      </motion.span>

      <span
        className="text-xs font-bold block mb-0.5"
        style={{
          fontFamily: 'Poppins',
          color: hovered ? tech.color : '#F5F5F5',
          transition: 'color 0.3s',
        }}
      >
        {tech.name}
      </span>
      <span
        className="text-xs"
        style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter' }}
      >
        {tech.desc}
      </span>
    </motion.div>
  );
}
