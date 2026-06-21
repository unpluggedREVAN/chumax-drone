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

const BADGES = [
  { id: 'DAY', label: 'Day Only', icon: '☀', ok: true, desc: 'No night operations. Sunrise to sunset only.' },
  { id: 'VLOS', label: 'Visual Line of Sight', icon: '👁', ok: true, desc: 'Pilot maintains visual contact at all times.' },
  { id: '120M', label: 'Max 120 m AGL', icon: '↑', ok: true, desc: 'Above Ground Level — not sea level.' },
  { id: '30M', label: '30 m from People', icon: '⊙', ok: true, desc: 'From uninvolved persons, animals, structures.' },
  { id: 'NOTAM', label: 'Check NOTAM', icon: '⚡', ok: null, desc: 'Verify airspace TFRs before each session.' },
  { id: 'AEROD', label: '9.7 km from MRSI', icon: '✈', ok: true, desc: `${data.airport.name} — 8 km limit. ${data.airport.dist_km} km away. COMPLIANT.` },
  { id: 'WGHT', label: '<250g · No Reg.', icon: '⚖', ok: true, desc: 'DJI Neo 2 @ ~160g. Below DGAC registration threshold.' },
  { id: 'PLATE', label: 'ID Plate Required', icon: '🏷', ok: null, desc: 'Name, phone, email affixed to drone. Required by DGAC.' },
  { id: 'INS', label: 'Liability Insurance', icon: '🛡', ok: null, desc: 'Recommended for commercial operations.' },
];

export default function Compliance() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="compliance" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0d1f14 0%, #0b1410 100%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">06 · COMPLIANCE</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            DGAC <span className="text-mint">RAC-RPAS</span> Status
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            Every operational parameter verified against Costa Rica's civil aviation regulations.
            Authority: {data.regulator.authority}.
          </p>
        </motion.div>

        {/* HUD badge grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {BADGES.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className="hud-border rounded p-4 transition-all hover:scale-[1.02]"
              style={{
                background: badge.ok === true
                  ? 'rgba(27,67,50,0.35)'
                  : badge.ok === false
                  ? 'rgba(50,20,20,0.35)'
                  : 'rgba(20,25,22,0.5)',
                borderColor: badge.ok === true
                  ? 'rgba(95,227,161,0.35)'
                  : badge.ok === false
                  ? 'rgba(201,72,91,0.35)'
                  : 'rgba(232,196,122,0.3)',
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded flex items-center justify-center text-sm shrink-0 mt-0.5"
                  style={{
                    background: badge.ok === true
                      ? 'rgba(95,227,161,0.15)'
                      : badge.ok === false
                      ? 'rgba(201,72,91,0.15)'
                      : 'rgba(232,196,122,0.12)',
                  }}
                >
                  {badge.ok === true && <span className="text-mint text-xs font-mono-hud font-bold">✓</span>}
                  {badge.ok === false && <span className="text-red-400 text-xs font-mono-hud font-bold">✗</span>}
                  {badge.ok === null && <span className="text-gold text-xs font-mono-hud font-bold">!</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-orbitron text-xs font-semibold mb-0.5" style={{
                    color: badge.ok === true ? '#5fe3a1' : badge.ok === false ? '#C9485B' : '#e8c47a',
                  }}>
                    {badge.id}
                  </div>
                  <div className="font-mono-hud text-white/70 text-xs">{badge.label}</div>
                  <div className="font-body text-white/40 text-xs mt-1 leading-relaxed">{badge.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Airport distance detail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="glass hud-border rounded p-5 mb-4"
          style={{ borderColor: 'rgba(95,227,161,0.35)' }}
        >
          <div className="font-mono-hud text-mint/70 text-xs tracking-widest mb-4">AERODROME PROXIMITY CHECK</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="font-body text-white/40 text-xs mb-1">Nearest aerodrome</div>
              <div className="font-mono-hud text-white/80 text-sm">{data.airport.name}</div>
              <div className="font-mono-hud text-mint/50 text-xs">ICAO: MRSI</div>
            </div>
            <div>
              <div className="font-body text-white/40 text-xs mb-1">Actual distance</div>
              <div className="font-orbitron text-2xl font-bold text-mint">{data.airport.dist_km} km</div>
              <div className="font-mono-hud text-mint/50 text-xs">from Chumax site</div>
            </div>
            <div>
              <div className="font-body text-white/40 text-xs mb-1">Regulatory limit</div>
              <div className="font-orbitron text-2xl font-bold text-white/70">{data.airport.limit_km} km</div>
              <div className="font-mono-hud text-white/30 text-xs">DGAC minimum</div>
            </div>
          </div>
          <div className="mt-4 relative h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, rgba(95,227,161,0.6), #5fe3a1)' }}
              initial={{ width: 0 }}
              animate={inView ? { width: `${(8 / 9.7) * 100}%` } : {}}
              transition={{ duration: 1.2, delay: 0.8 }}
            />
            <motion.div
              className="absolute top-0 h-full w-0.5 bg-gold/60"
              style={{ left: `${(8 / 9.7) * 100}%` }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
            />
          </div>
          <div className="flex justify-between mt-1 font-mono-hud text-xs">
            <span className="text-white/30">0 km</span>
            <span className="text-gold/60">8 km limit</span>
            <span className="text-mint font-semibold">9.7 km ✓ CLEAR</span>
          </div>
        </motion.div>

        {/* Rules list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="glass hud-border rounded p-5"
        >
          <div className="font-mono-hud text-white/40 text-xs tracking-widest mb-3">RAC-RPAS KEY RULES</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.regulator.rules.map((rule, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-1 h-1 rounded-full bg-mint/50 shrink-0" />
                <span className="font-body text-white/60">{rule}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
