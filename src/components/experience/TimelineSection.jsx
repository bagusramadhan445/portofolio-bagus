import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const journeyCards = [
  {
    id: 1,
    icon: '🌐',
    title: 'Web Development',
    techs: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Laravel'],
    description: 'Membangun landing page, portfolio, dashboard admin, website bisnis, dan QR Menu System menggunakan teknologi web modern.',
    color: '#FFD54F',
  },
  {
    id: 2,
    icon: '📱',
    title: 'Android Development',
    techs: ['Kotlin', 'Android Studio', 'Jetpack Compose'],
    description: 'Mengembangkan aplikasi Android modern dengan fokus pada performa, UI premium, dan pengalaman pengguna yang baik.',
    color: '#3DDC84',
  },
  {
    id: 3,
    icon: '✨',
    title: 'AI Integration',
    techs: ['OpenRouter', 'Gemini API', 'AI Assistant Development'],
    description: 'Membangun aplikasi yang terintegrasi dengan AI untuk chatbot, voice assistant, otomatisasi, dan produktivitas.',
    color: '#4285F4',
  },
  {
    id: 4,
    icon: '🚀',
    title: 'Projects Built',
    techs: ['Asisten Alya', 'Velora UMKM', 'QR Menu Order System', 'BAGUS Portfolio'],
    description: 'Kumpulan project yang telah saya bangun sebagai sarana belajar, eksplorasi teknologi, dan pengembangan produk digital.',
    color: '#FF8F00',
  },
];

export default function TimelineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,213,79,0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="section-badge">✦ Pembelajaran</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Tech Stack & <span className="text-gold-gradient">Learning Journey</span>
          </h2>
          <p
            className="text-base max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Fokus pembelajaran dan teknologi yang saya gunakan untuk membangun aplikasi Android, website modern, dan solusi berbasis AI.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {journeyCards.map((card, index) => (
            <JourneyCard key={card.id} card={card} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyCard({ card, index, isInView }) {
  const cardRef = useRef(null);
  const isCardInView = useInView(cardRef, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isCardInView || isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, translateY: -4 }}
      className="card-glass p-6 md:p-8 relative group overflow-hidden flex flex-col h-full"
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${card.color}50, transparent)` }}
      />

      {/* Decorative gradient corner */}
      <div
        className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top right, ${card.color}, transparent 70%)`,
        }}
      />

      {/* Card Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `${card.color}12`,
          border: `1px solid ${card.color}25`,
        }}
      >
        {card.icon}
      </div>

      {/* Card Title */}
      <h3
        className="text-lg font-bold mb-3 transition-colors duration-300 group-hover:text-yellow-400"
        style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
      >
        {card.title}
      </h3>

      {/* Card Description */}
      <p
        className="text-xs leading-relaxed mb-6 flex-grow"
        style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
      >
        {card.description}
      </p>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {card.techs.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 group-hover:brightness-110"
            style={{
              background: `${card.color}08`,
              border: `1px solid ${card.color}20`,
              color: card.color,
              fontFamily: 'Inter',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
