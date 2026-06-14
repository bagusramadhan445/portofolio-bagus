import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const featuredProjects = [
  {
    id: 1,
    title: "Asisten Alya",
    subtitle: "AI Personal Assistant App",
    status: "Production / Active",
    statusColor: "#4CAF50",
    techs: ["Kotlin", "Android Studio", "Gemini API", "OpenRouter", "Firebase"],
    color: "#FFD54F",
    accentColor: "rgba(255, 213, 79, 0.15)",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20Asisten%20Alya",
    github: "https://github.com/bagusramadhan445",
    description: "Asisten AI personal berbasis Android native yang cerdas dan intuitif. Mampu memahami instruksi pengguna, membantu produktivitas, dan menjawab pertanyaan kompleks secara real-time.",
    features: [
      "Integrasi multi-LLM (Gemini API & OpenRouter) untuk respon cerdas",
      "Sistem memori percakapan berbasis sesi (multi-turn context)",
      "UI responsif bertema glassmorphic yang dioptimalkan untuk mobile",
      "Penyimpanan preferensi aman terintegrasi dengan Firebase"
    ],
    mockType: "mobile"
  },
  {
    id: 2,
    title: "Velora UMKM",
    subtitle: "Business Management POS System",
    status: "Completed / Deployment Ready",
    statusColor: "#3DDC84",
    techs: ["Laravel", "MySQL", "Bootstrap", "PHP", "Chart.js"],
    color: "#9C27B0",
    accentColor: "rgba(156, 39, 176, 0.15)",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20Velora%20UMKM",
    github: "https://github.com/bagusramadhan445",
    description: "Platform manajemen komprehensif untuk operasional UMKM. Mengintegrasikan kasir (Point of Sale), laporan stok otomatis, dan analitik bisnis dalam satu sistem terpusat.",
    features: [
      "Kasir / POS cepat dengan dukungan pencarian produk instan",
      "Grafik analitik penjualan interaktif terintegrasi Chart.js",
      "Notifikasi otomatis jika stok produk menipis",
      "Manajemen outlet ganda dan hak akses akun karyawan"
    ],
    mockType: "dashboard"
  },
  {
    id: 3,
    title: "QR Menu Order System",
    subtitle: "Digital Restaurant Ordering",
    status: "Completed / Ready",
    statusColor: "#3DDC84",
    techs: ["Laravel", "React", "MySQL", "Tailwind CSS", "QR Code"],
    color: "#4CAF50",
    accentColor: "rgba(76, 175, 80, 0.15)",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20QR%20Menu%20Order%20System",
    github: "https://github.com/bagusramadhan445",
    description: "Sistem pemesanan makanan nirsentuh berbasis QR Code. Customer dapat langsung memindai QR meja, memilih menu, dan mengirim pesanan tanpa menunggu pelayan.",
    features: [
      "Pemindaian QR Code meja instan untuk akses menu langsung",
      "Pemesanan real-time dari smartphone customer dengan web socket",
      "Dashboard antrian pesanan dapur (Kitchen Display System)",
      "Sistem kasir admin untuk pembayaran cepat dan cetak struk"
    ],
    mockType: "tablet"
  },
  {
    id: 4,
    title: "BAGUS Portfolio",
    subtitle: "Interactive 3D Portfolio Site",
    status: "Production / Live",
    statusColor: "#4CAF50",
    techs: ["React", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS"],
    color: "#FF8F00",
    accentColor: "rgba(255, 143, 0, 0.15)",
    demo: "#home",
    github: "https://github.com/bagusramadhan445",
    description: "Website portfolio personal interaktif berdesain premium dark gold. Memadukan grafis 3D interaktif dan performa web optimal untuk pengalaman digital terbaik.",
    features: [
      "Visualisasi 3D interaktif yang bergerak mengikuti arah kursor",
      "Sistem Error Boundary WebGL otomatis dengan CSS-glow fallback",
      "Layout responsif premium dengan efek glassmorphic & micro-animations",
      "Optimasi SEO terstruktur, meta tags lengkap, dan performa HMR cepat"
    ],
    mockType: "laptop"
  }
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto advance slides
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveIndex(i => (i + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused]);

  const handleNext = () => {
    setActiveIndex(i => (i + 1) % featuredProjects.length);
  };

  const handlePrev = () => {
    setActiveIndex(i => (i - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const activeProject = featuredProjects[activeIndex];

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(255,213,79,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-badge">✦ Karya Pilihan</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Featured <span className="text-gold-gradient">Projects</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Showcase project terpilih yang fokus pada kegunaan nyata, teknologi modern, dan kualitas kode.
          </p>
        </motion.div>

        {/* Carousel Slider */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Main Card Slider wrapper */}
          <div className="min-h-[500px] md:min-h-[420px] relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="card-glass p-6 md:p-10 relative rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full"
              >
                {/* Accent Top Border */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${activeProject.color}60, transparent)` }}
                />

                {/* Left Side: CSS Mockup (Visual shell placeholder) */}
                <div className="col-span-1 md:col-span-5 flex justify-center items-center h-full">
                  <div className="relative w-full max-w-[260px] md:max-w-none flex justify-center">
                    <MockDevice type={activeProject.mockType} color={activeProject.color} />
                  </div>
                </div>

                {/* Right Side: Project Info */}
                <div className="col-span-1 md:col-span-7 flex flex-col justify-center text-left h-full">
                  {/* Status & Subtitle */}
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span 
                      className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full"
                      style={{
                        background: `${activeProject.statusColor}15`,
                        color: activeProject.statusColor,
                        border: `1px solid ${activeProject.statusColor}30`,
                        fontFamily: 'Inter'
                      }}
                    >
                      ● {activeProject.status}
                    </span>
                    <span 
                      className="text-xs"
                      style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter' }}
                    >
                      {activeProject.subtitle}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-2xl md:text-3xl font-black mb-3"
                    style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
                  >
                    {activeProject.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs md:text-sm leading-relaxed mb-5"
                    style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter' }}
                  >
                    {activeProject.description}
                  </p>

                  {/* Features Bullet points */}
                  <div className="space-y-2 mb-6">
                    {activeProject.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-left">
                        <span className="text-[10px] mt-0.5" style={{ color: activeProject.color }}>✦</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter' }}>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {activeProject.techs.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase"
                        style={{
                          background: `${activeProject.color}08`,
                          border: `1px solid ${activeProject.color}20`,
                          color: activeProject.color,
                          fontFamily: 'Inter',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-auto relative z-20">
                    <motion.a
                      href={activeProject.demo}
                      target={activeProject.demo.startsWith('#') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary text-xs py-2 px-5"
                      style={{
                        background: `linear-gradient(135deg, ${activeProject.color}, ${activeProject.color}dd)`,
                        color: '#050505',
                        fontFamily: 'Poppins',
                        textDecoration: 'none'
                      }}
                    >
                      🚀 Lihat Demo
                    </motion.a>
                    <motion.a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-secondary text-xs py-2 px-5"
                      style={{
                        borderColor: `${activeProject.color}35`,
                        color: activeProject.color,
                        textDecoration: 'none'
                      }}
                    >
                      🐙 GitHub
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right navigation arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-[-16px] md:left-[-24px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center card-glass border border-white/10 text-white/40 hover:text-white hover:border-yellow-500/40 hover:scale-105 transition-all z-30"
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="absolute right-[-16px] md:right-[-24px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center card-glass border border-white/10 text-white/40 hover:text-white hover:border-yellow-500/40 hover:scale-105 transition-all z-30"
            aria-label="Next project"
          >
            →
          </button>

          {/* Slide Indicator Dots */}
          <div className="flex justify-center gap-2 mt-8 z-30 relative">
            {featuredProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                style={{
                  background: activeIndex === i ? activeProject.color : 'rgba(255,255,255,0.15)',
                  boxShadow: activeIndex === i ? `0 0 10px ${activeProject.color}` : 'none',
                  transform: activeIndex === i ? 'scale(1.2)' : 'scale(1)'
                }}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* CSS Mock Devices - Professional Fallbacks for Project Screenshots */
function MockDevice({ type, color }) {
  if (type === "mobile") {
    return (
      <div 
        className="w-[160px] h-[300px] rounded-[30px] border-4 border-zinc-800 bg-black relative shadow-2xl overflow-hidden"
        style={{ boxShadow: `0 20px 40px ${color}10` }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-zinc-800 rounded-b-xl z-20" />
        {/* Screen Content - Alya chat */}
        <div className="absolute inset-0 p-3 pt-6 flex flex-col gap-2.5 text-[8px] bg-zinc-950 font-mono">
          <div className="w-8 h-3 rounded-full bg-zinc-800 text-[6px] text-center text-zinc-500 pt-0.5">Alya AI</div>
          {/* Bubbles */}
          <div className="self-end max-w-[80%] p-1.5 rounded-lg bg-zinc-800 text-zinc-300 rounded-tr-none">
            Halo Alya, tolong buatkan ringkasan artikel ini.
          </div>
          <div 
            className="self-start max-w-[85%] p-1.5 rounded-lg text-zinc-950 rounded-tl-none font-bold"
            style={{ background: color }}
          >
            Tentu! Berikut ringkasan artikel Anda dalam 3 poin penting...
          </div>
          <div className="self-end max-w-[70%] p-1.5 rounded-lg bg-zinc-800 text-zinc-300 rounded-tr-none">
            Keren, terima kasih!
          </div>
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div 
        className="w-[280px] h-[180px] rounded-xl border-2 border-zinc-800 bg-zinc-950 relative shadow-2xl overflow-hidden flex flex-col font-mono"
        style={{ boxShadow: `0 20px 40px ${color}10` }}
      >
        {/* Browser Top bar */}
        <div className="h-6 bg-zinc-900 border-b border-zinc-800 flex items-center px-2.5 gap-1.5 flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <div className="w-24 h-3 rounded bg-zinc-800 ml-4 text-[6px] text-zinc-500 px-1 pt-0.5 truncate">velora-umkm.com</div>
        </div>
        {/* Dashboard Grid Content */}
        <div className="flex-1 p-2.5 grid grid-cols-12 gap-2 text-[7px]">
          {/* Sidebar */}
          <div className="col-span-3 border-r border-zinc-800 pr-1 flex flex-col gap-1.5 text-zinc-600">
            <div className="h-2 rounded bg-zinc-800 w-full" style={{ background: color, opacity: 0.7 }} />
            <div className="h-2 rounded bg-zinc-900 w-[80%]" />
            <div className="h-2 rounded bg-zinc-900 w-[90%]" />
          </div>
          {/* Main Content */}
          <div className="col-span-9 flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 font-bold">UMKM POS</span>
              <span className="text-zinc-600">ID: 0442</span>
            </div>
            {/* Sales Chart representation */}
            <div className="flex-1 border border-zinc-800/60 rounded p-1 flex items-end justify-between gap-1 h-16">
              {[20, 45, 30, 65, 80, 50, 60].map((h, i) => (
                <div 
                  key={i} 
                  className="w-2.5 rounded-t-sm transition-all"
                  style={{ 
                    height: `${h}%`, 
                    background: i === 4 ? color : 'rgba(255,255,255,0.1)' 
                  }} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "tablet") {
    return (
      <div 
        className="w-[220px] h-[160px] rounded-2xl border-4 border-zinc-800 bg-zinc-950 relative shadow-2xl overflow-hidden flex flex-col font-mono"
        style={{ boxShadow: `0 20px 40px ${color}10` }}
      >
        {/* Top sensor dot */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-800" />
        {/* Screen content - restaurant menu */}
        <div className="flex-1 p-2 pt-3 flex flex-col gap-2 text-[7px]">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1">
            <span className="text-zinc-300 font-bold flex items-center gap-1">🍽️ Menu Digital</span>
            <span className="px-1.5 py-0.5 rounded text-[5px] bg-green-500/10 text-green-400 border border-green-500/20">Meja 05</span>
          </div>
          {/* Menu Items */}
          <div className="grid grid-cols-2 gap-1.5">
            {["Nasi Goreng Special", "Es Teh Manis", "Ayam Bakar Madu", "Es Jeruk Peras"].map((food, i) => (
              <div key={i} className="p-1 rounded bg-zinc-900 border border-zinc-800/40 flex justify-between items-center">
                <div className="flex flex-col gap-0.5 truncate">
                  <span className="text-zinc-400 truncate font-semibold">{food}</span>
                  <span style={{ color: color }}>Rp {i % 2 === 0 ? "25K" : "5K"}</span>
                </div>
                <button 
                  className="w-3.5 h-3.5 rounded flex items-center justify-center text-[8px] font-bold text-zinc-950"
                  style={{ background: color }}
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // default: Laptop / Desktop frame
  return (
    <div 
      className="w-[280px] h-[190px] relative shadow-2xl flex flex-col justify-end"
      style={{ filter: `drop-shadow(0 20px 40px ${color}15)` }}
    >
      {/* Laptop Screen */}
      <div className="flex-1 rounded-t-xl border-2 border-zinc-800 bg-zinc-950 relative overflow-hidden flex flex-col font-mono">
        <style>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 10s linear infinite;
          }
        `}</style>
        <div className="h-4 bg-zinc-900 border-b border-zinc-800 flex items-center px-2 flex-shrink-0 text-[5px] text-zinc-500">
          index.html - BAGUS Portfolio
        </div>
        {/* Portfolio screen simulation */}
        <div className="flex-1 p-3 flex flex-col items-center justify-center gap-2 relative bg-zinc-950">
          <div className="absolute inset-0 opacity-15"
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(255,213,79,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,213,79,0.1) 1px, transparent 1px)',
                 backgroundSize: '10px 10px'
               }} 
          />
          <span className="text-[12px] font-black tracking-widest relative z-10" style={{ color: color }}>BAGUS</span>
          <span className="text-[6px] text-zinc-500 relative z-10">AI • Android • Web Developer</span>
          {/* CSS Rotating planet simulation */}
          <div 
            className="w-8 h-8 rounded-full border border-dashed animate-spin-slow absolute bottom-2 right-2 opacity-40"
            style={{ borderColor: color, animationDuration: '6s' }}
          />
        </div>
      </div>
      {/* Laptop Base */}
      <div className="h-2.5 bg-zinc-800 rounded-b-xl relative z-10 flex-shrink-0">
        {/* Trackpad */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-zinc-700 rounded-b-sm" />
      </div>
    </div>
  );
}
