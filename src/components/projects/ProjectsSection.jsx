import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { projects } from '../../data/projects';

function ProjectCard({ project, index, onDetailClick }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onDetailClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          perspective: 1000,
        }}
        className="relative rounded-2xl overflow-hidden cursor-pointer group h-full flex flex-col"
      >
        {/* Card background */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: hovered
              ? `linear-gradient(135deg, rgba(10,10,10,0.95), ${project.accentColor})`
              : 'rgba(8, 8, 8, 0.8)',
            border: `1px solid ${hovered ? project.color + '40' : 'rgba(255,255,255,0.06)'}`,
            boxShadow: hovered
              ? `0 30px 60px rgba(0,0,0,0.5), 0 0 40px ${project.color}15`
              : '0 10px 30px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(20px)',
          }}
        />

        {/* Top glow accent */}
        <div
          className="absolute top-0 left-0 right-0 h-px transition-all duration-500"
          style={{
            background: hovered
              ? `linear-gradient(90deg, transparent, ${project.color}, transparent)`
              : 'transparent',
          }}
        />

        <div className="relative z-10 p-6 flex flex-col h-full flex-1">
          {/* Icon & ID */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              animate={hovered ? { scale: 1.2, rotate: [0, -10, 10, 0] } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.4 }}
              className="text-4xl"
            >
              {project.icon}
            </motion.div>
            <span
              className="text-xs font-bold opacity-40"
              style={{ fontFamily: 'Inter', color: project.color }}
            >
              #{String(project.id).padStart(2, '0')}
            </span>
          </div>

          {/* Title & category */}
          <h3
            className="text-lg font-black mb-1 transition-colors duration-300"
            style={{
              fontFamily: 'Poppins',
              color: hovered ? project.color : '#F5F5F5',
            }}
          >
            {project.title}
          </h3>
          <p
            className="text-xs mb-3 font-semibold"
            style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter' }}
          >
            {project.subtitle}
          </p>

          {/* Description */}
          <p
            className="text-xs leading-relaxed mb-6 flex-grow"
            style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter' }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase"
                style={{
                  background: `${project.color}08`,
                  border: `1px solid ${project.color}20`,
                  color: project.color,
                  fontFamily: 'Inter',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Button trigger */}
          <div className="mt-auto pt-2">
            <button
              className="w-full py-2.5 rounded-xl text-center text-xs font-bold transition-all relative overflow-hidden group-hover:brightness-110"
              style={{
                background: `linear-gradient(135deg, ${project.color}, ${project.color}cc)`,
                color: '#050505',
                fontFamily: 'Poppins',
                boxShadow: hovered ? `0 0 15px ${project.color}30` : 'none',
              }}
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handlePrevImage = (e) => {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.screenshots) return;
    setActiveImageIndex((prev) => (prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.screenshots) return;
    setActiveImageIndex((prev) => (prev === selectedProject.screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(255,213,79,0.03) 0%, transparent 70%)',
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
          <span className="section-badge">✦ Portfolio</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Karya <span className="text-gold-gradient">Terbaik</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Project nyata yang dibangun dengan passion dan teknologi terkini
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onDetailClick={() => {
                setSelectedProject(project);
                setActiveImageIndex(0);
              }}
            />
          ))}
        </div>
      </div>

      {/* Premium Detail Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative card-glass max-w-3xl w-full rounded-3xl overflow-hidden border border-white/10 max-h-[90vh] overflow-y-auto flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${selectedProject.color}60, transparent)` }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-white/50 hover:text-white text-xl z-50 w-8 h-8 rounded-full flex items-center justify-center card-glass border border-white/10 hover:border-yellow-500/30 transition-all"
                aria-label="Close modal"
              >
                ×
              </button>

              {/* Modal Content container */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Left Side: Screenshot Carousel */}
                <div className="col-span-1 md:col-span-5 flex flex-col items-center justify-center">
                  <div 
                    className="relative w-full h-[280px] sm:h-[320px] md:h-[380px] rounded-2xl overflow-hidden bg-black/40 border border-white/5 flex items-center justify-center group shadow-xl"
                    style={{
                      boxShadow: `0 20px 40px ${selectedProject.color}10`,
                      border: `1px solid ${selectedProject.color}20`
                    }}
                  >
                    {/* Animated Image */}
                    <AnimatePresence mode="wait">
                      {selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                        <motion.img
                          key={activeImageIndex}
                          src={selectedProject.screenshots[activeImageIndex]}
                          alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="max-h-full max-w-full object-contain p-2 rounded-2xl select-none"
                        />
                      ) : (
                        <div className="text-white/40 text-xs">No screenshot available</div>
                      )}
                    </AnimatePresence>

                    {/* Navigation Arrows (Only if multiple screenshots) */}
                    {selectedProject.screenshots && selectedProject.screenshots.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10 text-lg font-bold"
                          style={{ borderColor: `${selectedProject.color}40` }}
                          aria-label="Previous screenshot"
                        >
                          ‹
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10 text-lg font-bold"
                          style={{ borderColor: `${selectedProject.color}40` }}
                          aria-label="Next screenshot"
                        >
                          ›
                        </button>
                      </>
                    )}

                    {/* Counter Overlay */}
                    {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                      <div 
                        className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/60 border border-white/10 text-[9px] font-mono"
                        style={{ color: selectedProject.color, borderColor: `${selectedProject.color}30` }}
                      >
                        {activeImageIndex + 1} / {selectedProject.screenshots.length}
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Navigation dots */}
                  {selectedProject.screenshots && selectedProject.screenshots.length > 1 && (
                    <div className="flex gap-1.5 mt-3 justify-center">
                      {selectedProject.screenshots.map((_, i) => (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(i);
                          }}
                          className="w-1.5 h-1.5 rounded-full transition-all"
                          style={{
                            background: i === activeImageIndex ? selectedProject.color : 'rgba(255,255,255,0.2)',
                            transform: i === activeImageIndex ? 'scale(1.2)' : 'scale(1)',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Details */}
                <div className="col-span-1 md:col-span-7 flex flex-col text-left">
                  {/* Status & Subtitle */}
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span
                      className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full"
                      style={{
                        background: `${selectedProject.statusColor}15`,
                        color: selectedProject.statusColor,
                        border: `1px solid ${selectedProject.statusColor}30`,
                        fontFamily: 'Inter'
                      }}
                    >
                      ● {selectedProject.status}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter' }}
                    >
                      {selectedProject.subtitle}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-2xl md:text-3xl font-black mb-3"
                    style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
                  >
                    {selectedProject.title}
                  </h3>

                  {/* Long Description */}
                  <p
                    className="text-xs md:text-sm leading-relaxed mb-5"
                    style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter' }}
                  >
                    {selectedProject.longDescription}
                  </p>

                  {/* Key Features Bullet points */}
                  <div className="space-y-2 mb-6">
                    {selectedProject.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-left">
                        <span className="text-xs font-bold mt-0.5" style={{ color: selectedProject.color }}>✓</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter' }}>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase"
                        style={{
                          background: `${selectedProject.color}08`,
                          border: `1px solid ${selectedProject.color}20`,
                          color: selectedProject.color,
                          fontFamily: 'Inter',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Close Button at Bottom */}
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-full md:w-28 py-2 rounded-xl text-center text-xs font-bold transition-all card-glass border border-white/10 hover:border-white/20 text-white"
                      style={{ fontFamily: 'Poppins' }}
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


