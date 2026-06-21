import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import data from '../data/chumax_data.json';

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const SPECS = [
  { key: 'Sensor', val: '1/2" 12 MP · f/2.2 · 2-axis gimbal + RockSteady' },
  { key: 'Video', val: '4K/60fps · 4K/100 slow-mo · Vertical 2.7K 9:16' },
  { key: 'Battery', val: '~12 min usable × 3 batteries · Fast-charge hub' },
  { key: 'Wind', val: 'Level 5 (~38 km/h) · Unstable >30–35 km/h' },
  { key: 'Safety', val: 'Omnidirectional sensors + LiDAR · Auto RTH' },
  { key: 'Storage', val: '49 GB internal · QuickTransfer 80 MB/s' },
  { key: 'Modes', val: 'QuickShots · MasterShots · Dolly Zoom · ActiveTrack' },
  { key: 'Weight', val: '~160 g — <250 g: no registration required (DGAC)' },
];

const LIMITS = [
  {
    title: 'No RAW / No D-Log',
    desc: 'Color and exposure must be nailed in-camera. This is why we fly in soft light, not midday.',
  },
  {
    title: 'Limited Dynamic Range',
    desc: 'Blown skies ruin the shot. ND8/ND16/ND32 filters are mandatory. Expose for highlights.',
  },
  {
    title: 'Light = Sensitive to Wind',
    desc: 'At 160g, gusts destabilize footage. Morning calm window (before 9:00) is non-negotiable.',
  },
  {
    title: '2-Axis Gimbal',
    desc: 'Smooth, slow movements only. Rely on RockSteady. No aggressive banking or fast pans.',
  },
];

export default function Aircraft() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="aircraft" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0b1410 0%, #0c1a12 100%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">03 · THE AIRCRAFT</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            The Tool & <span className="text-gold">Its Rules</span>
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            The DJI Neo 2 is light and agile. It shines with good light and calm air. The entire plan is built around that.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spec sheet */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass hud-border rounded p-5"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded border border-mint/30 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-mint" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <div className="font-orbitron text-sm font-bold text-white">DJI NEO 2</div>
                <div className="font-mono-hud text-xs text-mint/50">OPERATIONAL SPEC SHEET</div>
              </div>
              <div className="ml-auto">
                <div className="w-2 h-2 rounded-full bg-mint animate-pulse-glow" />
              </div>
            </div>
            <div className="space-y-2">
              {SPECS.map((spec, i) => (
                <motion.div
                  key={spec.key}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                  className="flex gap-3 text-xs py-1.5 border-b border-white/5 last:border-0"
                >
                  <div className="font-mono-hud text-mint/60 w-20 shrink-0">{spec.key}</div>
                  <div className="font-body text-white/70">{spec.val}</div>
                </motion.div>
              ))}
            </div>

              <div className="mt-5 pt-4 border-t border-white/10">
              <div className="font-mono-hud text-xs text-gold/60 mb-3 tracking-widest">FLIGHT BUDGET / SESSION</div>
              <div className="space-y-1.5 text-xs">
                {[
                  { label: '3 × 12 min gross', val: 36, max: 36, color: '#8A8F87' },
                  { label: '28.8 min usable (80%)', val: 28.8, max: 36, color: '#e8c47a' },
                  { label: '6–8 lots chosen', val: 20, max: 36, color: '#5fe3a1' },
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="font-mono-hud text-white/40 w-40 shrink-0">{b.label}</div>
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: b.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${(b.val / b.max) * 100}%` } : {}}
                        transition={{ duration: 1, delay: 0.8 + i * 0.15 }}
                      />
                    </div>
                    <div className="font-mono-hud w-10 text-right shrink-0" style={{ color: b.color }}>{b.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4">
            {/* Limits callout */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="rounded p-4"
              style={{ background: 'rgba(50,20,20,0.4)', border: '1px solid rgba(201,72,91,0.3)' }}
            >
              <div className="font-mono-hud text-red-400/80 text-xs tracking-widest mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400/60 animate-pulse-glow" />
                WHAT THE NEO 2 WON'T FORGIVE
              </div>
              <div className="space-y-3">
                {LIMITS.map((lim, i) => (
                  <motion.div
                    key={lim.title}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex gap-3 text-xs"
                  >
                    <div className="text-red-400/60 mt-0.5 shrink-0">▸</div>
                    <div>
                      <div className="font-mono-hud text-white/80 font-semibold mb-0.5">{lim.title}</div>
                      <div className="font-body text-white/50 leading-relaxed">{lim.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-red-400/20">
                <p className="font-body text-white/50 text-xs leading-relaxed italic">
                  Translation: "perfect quality" is earned with light + stability, not in post-production.
                </p>
              </div>
            </motion.div>

            {/* Shot modes */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="glass hud-border rounded p-4"
            >
              <div className="font-mono-hud text-aqua/70 text-xs tracking-widest mb-3">INTELLIGENT FLIGHT MODES</div>
              <div className="grid grid-cols-2 gap-2">
                {data.drone.modes.map(mode => (
                  <div key={mode} className="flex items-center gap-2 text-xs">
                    <div className="w-1 h-1 rounded-full bg-aqua/60" />
                    <span className="font-mono-hud text-white/60">{mode}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Drone image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative overflow-hidden rounded flex items-center justify-center"
              style={{ height: 200, background: 'rgba(8,18,12,0.8)', border: '1px solid rgba(95,227,161,0.12)' }}
            >
              <img
                src="https://inteldeals.com/wp-content/uploads/2025/11/DJI-Neo-2-Fly-More-Combo-1.jpg"
                alt="DJI Neo 2 Fly More Combo"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-3 font-mono-hud text-mint/50 text-xs">
                DJI NEO 2 · ~160g · &lt;250g NO DGAC REGISTRATION
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
