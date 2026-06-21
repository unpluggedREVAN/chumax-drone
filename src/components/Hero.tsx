import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const animate = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(ease * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, start]);
  return value;
}

export default function Hero() {
  const [started, setStarted] = useState(false);
  const [briefingActive, setBriefingActive] = useState(false);
  const [time, setTime] = useState(new Date());
  const heroRef = useRef<HTMLDivElement>(null);

  const lots = useCountUp(37, 1800, briefingActive);
  const ha = useCountUp(5429, 2000, briefingActive);
  const zones = useCountUp(7, 1200, briefingActive);
  const sessions = useCountUp(6, 1400, briefingActive);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (heroRef.current) obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, []);

  const handleBriefing = () => {
    setBriefingActive(true);
    setTimeout(() => {
      document.getElementById('site-intelligence')?.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  };

  const timeStr = time.toLocaleTimeString('en-US', { hour12: false });
  const dateStr = time.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #0b1410 0%, #0d1f14 40%, #091811 100%)',
      }}
    >
      {/* Background aerial image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/2739013/pexels-photo-2739013.jpeg"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(11,20,16,0.4) 0%, rgba(11,20,16,0.7) 60%, rgba(11,20,16,0.98) 100%)'
        }} />
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0 grid-bg opacity-60 z-1" />
      <div className="scanline absolute inset-0 z-1 pointer-events-none" />

      {/* HUD corner elements */}
      <div className="absolute top-6 left-6 z-10 hidden sm:block">
        <div className="font-mono-hud text-mint/40 text-xs leading-relaxed">
          <div>SYS: ONLINE</div>
          <div>{dateStr}</div>
          <div className="text-mint animate-pulse-glow">{timeStr}</div>
        </div>
      </div>
      <div className="absolute top-6 right-6 z-10 hidden sm:block text-right">
        <div className="font-mono-hud text-mint/40 text-xs leading-relaxed">
          <div>9.435712°N</div>
          <div>83.703298°W</div>
          <div className="text-aqua/60">PÉREZ ZELEDÓN</div>
        </div>
      </div>

      {/* Targeting reticle - top center */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(95,227,161,0.3)" strokeWidth="1" />
          <circle cx="20" cy="20" r="6" fill="none" stroke="rgba(95,227,161,0.5)" strokeWidth="1" />
          <line x1="20" y1="4" x2="20" y2="14" stroke="rgba(95,227,161,0.4)" strokeWidth="1" />
          <line x1="20" y1="26" x2="20" y2="36" stroke="rgba(95,227,161,0.4)" strokeWidth="1" />
          <line x1="4" y1="20" x2="14" y2="20" stroke="rgba(95,227,161,0.4)" strokeWidth="1" />
          <line x1="26" y1="20" x2="36" y2="20" stroke="rgba(95,227,161,0.4)" strokeWidth="1" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="font-mono-hud text-mint/60 text-xs tracking-widest mb-3 uppercase">
            Aerial Production Briefing · Mission File 001
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <h1 className="font-orbitron font-black text-5xl sm:text-7xl lg:text-8xl leading-none mb-2">
            <span className="text-white">CHUMAX</span>
          </h1>
          <h1 className="font-orbitron font-black text-4xl sm:text-6xl lg:text-7xl leading-none mb-1">
            <span className="text-mint glow-mint">ECO</span>
            <span className="text-gold glow-gold ml-4">LAND</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={started ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 mb-8 max-w-xl"
        >
          <div className="border-l-2 border-mint pl-4">
            <p className="font-body text-white/70 text-base sm:text-lg leading-relaxed">
              A sustainable residential community that simultaneously protects its natural reserve.
              Every shot is designed to communicate that balance: technology, nature, and a cared-for territory.
            </p>
          </div>
        </motion.div>

        {/* Live stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 max-w-2xl"
        >
          {[
            { val: lots,   label: 'LOTS',         sub: '24 numbered · 13 lettered' },
            { val: `${(ha / 100).toFixed(2)}`,  label: 'HECTARES',    sub: '542,905 m² total' },
            { val: zones,  label: 'FLIGHT ZONES', sub: 'Z1 – Z7' },
            { val: `${sessions}`,               label: 'SESSIONS',    sub: '+ 1 weather reserve' },
          ].map((stat, i) => (
            <div key={i} className="glass hud-border rounded p-3 text-center">
              <div className="font-orbitron text-2xl sm:text-3xl text-mint font-bold glow-mint">
                {stat.val}
              </div>
              <div className="font-mono-hud text-white/40 text-xs mt-1 tracking-wider">{stat.label}</div>
              <div className="font-mono-hud text-white/25 text-xs mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={started ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <button
            onClick={handleBriefing}
            className="group relative font-orbitron text-sm font-semibold tracking-widest px-8 py-4 rounded overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: briefingActive ? 'rgba(95,227,161,0.2)' : 'transparent',
              border: '1px solid rgba(95,227,161,0.6)',
              color: '#5fe3a1',
              boxShadow: '0 0 30px rgba(95,227,161,0.15)',
            }}
          >
            <span className="relative z-10">
              {briefingActive ? '▶ BRIEFING ACTIVE' : '▶ INITIATE BRIEFING'}
            </span>
            <div className="absolute inset-0 bg-mint/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>

        {/* Bottom HUD bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap gap-6 items-center"
        >
          <div className="font-mono-hud text-xs text-white/30">
            CHUMAX S.A. · CÉD. JUR. 3-101-050733
          </div>
          <div className="font-mono-hud text-xs text-aqua/40">
            DJI Neo 2 · 3 batteries · Session Jun 21 2026
          </div>
          <div className="font-mono-hud text-xs text-mint/40">
            9.7 km de MRSI San Isidro ✓
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="font-mono-hud text-mint/30 text-xs text-center mb-2">SCROLL</div>
        <div className="w-px h-8 bg-gradient-to-b from-mint/30 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
