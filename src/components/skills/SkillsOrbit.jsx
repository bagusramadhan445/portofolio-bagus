import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../../data/skills';

const ORBIT_CONFIGS = [
  { radius: 110, speed: 28, skillIds: [1, 7] },       // inner orbit
  { radius: 170, speed: 40, skillIds: [2, 3, 8, 9] }, // middle orbit
  { radius: 230, speed: 55, skillIds: [4, 5, 6, 10, 11, 12] }, // outer orbit
];

function SkillNode({ skill, orbitRadius, angle, totalInOrbit, animDuration }) {
  const [hovered, setHovered] = useState(false);

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return (
    <motion.div
      className="absolute"
      style={{
        left: '50%',
        top: '50%',
        x: x - 28,
        y: y - 28,
      }}
      initial={false}
      animate={{
        rotate: [0, 360],
      }}
      transition={{
        duration: animDuration,
        repeat: Infinity,
        ease: 'linear',
        delay: 0,
      }}
    >
      {/* Counter-rotate node content so it stays upright */}
      <motion.div
        className="relative group cursor-pointer"
        animate={{ rotate: [0, -360] }}
        transition={{ duration: animDuration, repeat: Infinity, ease: 'linear' }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ scale: 1.4 }}
      >
        {/* Glow ring on hover */}
        {hovered && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow: `0 0 20px ${skill.color}, 0 0 40px ${skill.color}40`,
              border: `1px solid ${skill.color}60`,
            }}
          />
        )}

        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold relative z-10"
          style={{
            background: hovered
              ? `radial-gradient(circle, ${skill.color}30, rgba(5,5,5,0.9))`
              : 'rgba(10, 10, 10, 0.85)',
            border: `1.5px solid ${hovered ? skill.color : skill.color + '40'}`,
            boxShadow: hovered ? `0 0 15px ${skill.color}60` : 'none',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span className="text-lg">{skill.icon}</span>
        </div>

        {/* Tooltip */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap z-50 pointer-events-none"
          >
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{
                background: 'rgba(10,10,10,0.95)',
                border: `1px solid ${skill.color}40`,
                color: skill.color,
                fontFamily: 'Inter',
                boxShadow: `0 0 10px ${skill.color}30`,
              }}
            >
              {skill.name}
              <div className="text-center mt-0.5" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>
                {skill.level}%
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

function OrbitRing({ radius }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: radius * 2,
        height: radius * 2,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        border: '1px solid rgba(255, 213, 79, 0.07)',
        boxShadow: 'inset 0 0 20px rgba(255,213,79,0.02)',
      }}
    />
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const orbitSize = 520; // container size in px

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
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
          <span className="section-badge">✦ Keahlian</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Tech <span className="text-gold-gradient">Stack</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Teknologi yang saya kuasai untuk membangun solusi digital modern
          </p>
        </motion.div>

        {/* Orbit system */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <div
            className="relative"
            style={{ width: orbitSize, height: orbitSize, maxWidth: '100%' }}
          >
            {/* Orbit rings */}
            {ORBIT_CONFIGS.map(o => (
              <OrbitRing key={o.radius} radius={o.radius} />
            ))}

            {/* Center orb */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(255,213,79,0.3)',
                  '0 0 50px rgba(255,213,79,0.6)',
                  '0 0 20px rgba(255,213,79,0.3)',
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,213,79,0.2) 0%, rgba(5,5,5,0.9) 70%)',
                border: '1.5px solid rgba(255,213,79,0.4)',
              }}
            >
              <span
                className="font-black text-2xl"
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
            </motion.div>

            {/* Skill nodes on orbits */}
            {ORBIT_CONFIGS.map((orbit) => {
              const orbitSkills = skills.filter(s => orbit.skillIds.includes(s.id));
              return orbitSkills.map((skill, idx) => {
                const angle = (idx / orbitSkills.length) * Math.PI * 2;
                return (
                  <SkillNode
                    key={skill.id}
                    skill={skill}
                    orbitRadius={orbit.radius}
                    angle={angle}
                    totalInOrbit={orbitSkills.length}
                    animDuration={orbit.speed}
                  />
                );
              });
            })}
          </div>
        </motion.div>

        {/* Skill tags list below orbit (mobile-friendly) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 + i * 0.04 }}
              whileHover={{ scale: 1.1, y: -3 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full cursor-default"
              style={{
                background: 'rgba(10,10,10,0.8)',
                border: `1px solid ${skill.color}30`,
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="text-sm">{skill.icon}</span>
              <span
                className="text-xs font-semibold"
                style={{ color: skill.color, fontFamily: 'Inter' }}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
