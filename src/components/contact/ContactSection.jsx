import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const socials = [
  {
    name: 'GitHub',
    icon: '🐙',
    href: 'https://github.com/bagusramadhan445',
    label: 'github.com/bagusramadhan445',
    color: '#ffffff',
  },
  {
    name: 'Email',
    icon: '✉️',
    href: 'mailto:mmaulanabagusramadhan@gmail.com',
    label: 'mmaulanabagusramadhan@gmail.com',
    color: '#FFD54F',
  },
  {
    name: 'WhatsApp',
    icon: '💬',
    href: 'https://wa.me/6285228698534',
    label: '+62 852-2869-8534',
    color: '#25D366',
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Nama wajib diisi';
    if (!formData.email.trim()) errs.email = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Format email tidak valid';
    if (!formData.message.trim()) errs.message = 'Pesan wajib diisi';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('sending');

    try {
      const waText = `Halo Bagus,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nPesan: ${formData.message}`;
      const waUrl = `https://wa.me/6285228698534?text=${encodeURIComponent(waText)}`;
      
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255,213,79,0.06) 0%, transparent 70%)',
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
          <span className="section-badge">✦ Hubungi Saya</span>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Poppins', color: '#F5F5F5' }}
          >
            Mari <span className="text-gold-gradient">Berkolaborasi</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}
          >
            Punya project menarik? Atau ingin diskusi teknologi? Saya siap!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Availability card */}
            <div className="card-glass p-6 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,213,79,0.4), transparent)' }}
              />
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="w-3 h-3 rounded-full bg-green-400"
                  style={{ boxShadow: '0 0 8px #4ade80' }}
                />
                <span
                  className="text-sm font-semibold"
                  style={{ color: '#4ade80', fontFamily: 'Inter' }}
                >
                  Available for hire
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter' }}
              >
                Saya sedang open untuk project freelance, remote work, dan kolaborasi jangka panjang.
                Response time biasanya dalam 24 jam.
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.02, x: 6 }}
                  className="flex items-center gap-4 card-glass p-4 group cursor-pointer"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all duration-300"
                    style={{
                      background: `${social.color}15`,
                      border: `1px solid ${social.color}25`,
                    }}
                  >
                    {social.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-xs font-medium mb-0.5"
                      style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter' }}
                    >
                      {social.name}
                    </p>
                    <p
                      className="text-sm font-semibold truncate group-hover:text-yellow-400 transition-colors"
                      style={{ color: '#F5F5F5', fontFamily: 'Inter' }}
                    >
                      {social.label}
                    </p>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.2)' }}>→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="card-glass p-8 space-y-5 relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,213,79,0.4), transparent)' }}
                />

                {/* Name field */}
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: 'rgba(255,213,79,0.7)', fontFamily: 'Inter' }}
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama kamu"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: `1px solid ${errors.name ? '#ff5252' : 'rgba(255,213,79,0.15)'}`,
                      color: '#F5F5F5',
                      fontFamily: 'Inter',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(255,213,79,0.5)'}
                    onBlur={e => e.target.style.borderColor = errors.name ? '#ff5252' : 'rgba(255,213,79,0.15)'}
                  />
                  {errors.name && (
                    <p className="text-xs mt-1" style={{ color: '#ff5252', fontFamily: 'Inter' }}>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: 'rgba(255,213,79,0.7)', fontFamily: 'Inter' }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@kamu.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: `1px solid ${errors.email ? '#ff5252' : 'rgba(255,213,79,0.15)'}`,
                      color: '#F5F5F5',
                      fontFamily: 'Inter',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(255,213,79,0.5)'}
                    onBlur={e => e.target.style.borderColor = errors.email ? '#ff5252' : 'rgba(255,213,79,0.15)'}
                  />
                  {errors.email && (
                    <p className="text-xs mt-1" style={{ color: '#ff5252', fontFamily: 'Inter' }}>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: 'rgba(255,213,79,0.7)', fontFamily: 'Inter' }}
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Halo BAGUS, saya ingin diskusi tentang..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: `1px solid ${errors.message ? '#ff5252' : 'rgba(255,213,79,0.15)'}`,
                      color: '#F5F5F5',
                      fontFamily: 'Inter',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(255,213,79,0.5)'}
                    onBlur={e => e.target.style.borderColor = errors.message ? '#ff5252' : 'rgba(255,213,79,0.15)'}
                  />
                  {errors.message && (
                    <p className="text-xs mt-1" style={{ color: '#ff5252', fontFamily: 'Inter' }}>
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  id="contact-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={status === 'sending'}
                  className="w-full btn-primary justify-center py-4"
                  style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                >
                  {status === 'idle' && '🚀 Kirim Pesan'}
                  {status === 'sending' && '⏳ Mengirim...'}
                  {status === 'success' && '✅ Terkirim!'}
                  {status === 'error' && '❌ Coba Lagi'}
                </motion.button>

                {/* Status messages */}
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm"
                    style={{ color: '#4ade80', fontFamily: 'Inter' }}
                  >
                    Pesan berhasil dikirim! Saya akan segera membalas. 🎉
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm"
                    style={{ color: '#ff5252', fontFamily: 'Inter' }}
                  >
                    Gagal mengirim. Silakan coba lagi atau hubungi langsung via WhatsApp.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
