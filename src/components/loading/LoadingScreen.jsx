import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Main loading screen component
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading | done
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  // Particle system for loading canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 300;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * 300,
      y: Math.random() * 300,
      r: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.5 + 0.2,
      angle: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.8 + 0.2,
    }));

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, 300, 300);

      // Draw orbital rings
      for (let i = 0; i < 3; i++) {
        const radius = 60 + i * 30;
        ctx.beginPath();
        ctx.arc(150, 150, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 213, 79, ${0.08 - i * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Rotating dot on rings
      [90, 120, 150].forEach((r, i) => {
        const speed = 0.02 - i * 0.004;
        const angle = t * speed;
        const px = 150 + Math.cos(angle) * r;
        const py = 150 + Math.sin(angle) * r;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 213, 79, ${0.9 - i * 0.2})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#FFD54F';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Particles
      particles.forEach(p => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.angle += 0.02;

        if (p.x < 0) p.x = 300;
        if (p.x > 300) p.x = 0;
        if (p.y < 0) p.y = 300;
        if (p.y > 300) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 213, 79, ${p.opacity * 0.4})`;
        ctx.fill();
      });

      t++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  // Progress simulation
  useEffect(() => {
    const steps = [
      { target: 30, delay: 200 },
      { target: 55, delay: 400 },
      { target: 75, delay: 300 },
      { target: 90, delay: 500 },
      { target: 100, delay: 300 },
    ];

    let current = 0;
    let timeouts = [];

    let elapsed = 0;
    steps.forEach(({ target, delay }) => {
      elapsed += delay;
      const t = setTimeout(() => {
        // Animate to target
        const interval = setInterval(() => {
          setProgress(prev => {
            if (prev >= target) {
              clearInterval(interval);
              return target;
            }
            return prev + 1;
          });
        }, 16);
        timeouts.push(interval);
      }, elapsed);
      timeouts.push(t);
    });

    // Complete after all
    const doneTimeout = setTimeout(() => {
      setPhase('done');
      setTimeout(onComplete, 600);
    }, elapsed + 500);
    timeouts.push(doneTimeout);

    return () => timeouts.forEach(t => clearTimeout(t));
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#050505' }}
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,213,79,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,213,79,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Radial glow */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(255,213,79,0.06) 0%, transparent 60%)',
            }}
          />

          {/* Canvas with orbital rings */}
          <div className="relative mb-2">
            <canvas
              ref={canvasRef}
              className="opacity-70"
              style={{ width: 180, height: 180 }}
            />

            {/* BAGUS text centered over canvas */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-center"
              >
                <span
                  className="font-poppins font-black logo-glow"
                  style={{
                    fontSize: '2.8rem',
                    background: 'linear-gradient(135deg, #FFD54F 0%, #FF8F00 50%, #FFD54F 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: '4px',
                  }}
                >
                  BAGUS
                </span>
              </motion.div>
            </div>
          </div>

          {/* Role text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm tracking-widest uppercase mb-8"
            style={{ color: 'rgba(255,213,79,0.6)', fontFamily: 'Inter, sans-serif' }}
          >
            AI App Developer
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 relative">
            <div
              className="w-full h-px mb-3"
              style={{ background: 'rgba(255,213,79,0.1)' }}
            >
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, #FFD54F, #FF8F00)',
                  width: `${progress}%`,
                  boxShadow: '0 0 10px rgba(255,213,79,0.8)',
                  transition: 'width 0.1s ease',
                }}
              />
            </div>

            <div className="flex justify-between items-center">
              <span
                className="text-xs"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter' }}
              >
                {progress < 40 ? 'Initializing...' : progress < 70 ? 'Loading 3D...' : progress < 95 ? 'Almost ready...' : 'Launching...'}
              </span>
              <span
                className="text-xs font-bold"
                style={{ color: '#FFD54F', fontFamily: 'Inter' }}
              >
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
