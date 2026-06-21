import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import LotMap from './LotMap';
import data from '../data/chumax_data.json';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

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

function AreaBar({ zone }: { zone: typeof data.zones[0] }) {
  const maxArea = 112389;
  const pct = (zone.area / maxArea) * 100;
  return (
    <div className="flex items-center gap-3 text-xs">
      <div className="font-mono-hud text-white/50 w-6 shrink-0">{zone.id}</div>
      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: zone.color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, delay: 0.1 * data.zones.indexOf(zone), ease: 'easeOut' }}
        />
      </div>
      <div className="font-mono-hud text-white/40 w-16 text-right shrink-0">
        {(zone.area / 10000).toFixed(1)} ha
      </div>
      <div className="font-mono-hud w-6 shrink-0 text-right" style={{ color: zone.color, fontSize: '10px' }}>
        {zone.lots.length}L
      </div>
    </div>
  );
}

export default function SiteIntelligence() {
  const { ref, inView } = useInView();
  const lots = useCountUp(37, 1800, inView);
  const haInt = useCountUp(5429, 2000, inView);
  const zones = useCountUp(7, 1200, inView);
  const mean = useCountUp(14673, 1800, inView);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="site-intelligence" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-40" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">02 · SITE INTELLIGENCE</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            Territory, <span className="text-mint">In Data</span>
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            37 lots · 54.29 ha registered + protection reserve + unregistered northern strip.
            Every operational decision below is justified by this data.
          </p>
        </motion.div>

        {/* Animated KPI row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
        >
          {[
            { val: lots, label: 'TOTAL LOTS', sub: '24 numbered + 13 lettered', color: '#5fe3a1' },
            { val: `${(haInt / 100).toFixed(2)}`, label: 'HECTARES', sub: '542,905 m² total', color: '#e8c47a' },
            { val: zones, label: 'FLIGHT ZONES', sub: 'Z1 – Z7 mapped', color: '#4ecdc4' },
            { val: `${(mean / 1000).toFixed(1)}k`, label: 'MEAN LOT m²', sub: 'median 14,278 m²', color: '#8E7CC3' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="glass hud-border rounded p-4"
            >
              <div className="font-orbitron text-2xl sm:text-3xl font-bold" style={{ color: stat.color }}>
                {stat.val}
              </div>
              <div className="font-mono-hud text-xs text-white/40 mt-1 tracking-wider">{stat.label}</div>
              <div className="font-mono-hud text-xs text-white/25 mt-0.5">{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Map + zone chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <LotMap />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            {/* Zone area distribution */}
            <div className="glass hud-border rounded p-4">
              <div className="font-mono-hud text-mint/70 text-xs tracking-widest mb-4">ZONE AREA DISTRIBUTION</div>
              <div className="flex flex-col gap-2.5">
                {data.zones.map(z => (
                  <AreaBar key={z.id} zone={z} />
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-white/10 font-mono-hud text-xs text-white/30">
                Total: 54.29 ha · 7 zones
              </div>
            </div>

            {/* Key lots */}
            <div className="glass hud-border rounded p-4">
              <div className="font-mono-hud text-gold/70 text-xs tracking-widest mb-3">KEY LOT STATS</div>
              <div className="space-y-2">
                {[
                  { label: 'LARGEST', lot: 'C', area: 23729, note: 'Z6 Acceso Oeste' },
                  { label: 'SMALLEST', lot: '15', area: 9067, note: 'Z3 Ladera Sur' },
                  { label: 'MEDIAN', lot: '—', area: 14278, note: 'Reference line' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div>
                      <div className="font-mono-hud text-white/40 text-xs">{item.label}</div>
                      <div className="font-orbitron text-sm font-bold text-mint">LOT {item.lot}</div>
                      <div className="font-mono-hud text-white/30 text-xs">{item.note}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono-hud text-gold font-semibold">{item.area.toLocaleString()}</div>
                      <div className="font-mono-hud text-white/30 text-xs">m²</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Protection area callout */}
            <div className="rounded p-4" style={{ background: 'rgba(27,67,50,0.4)', border: '1px solid rgba(95,227,161,0.3)' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-mint animate-pulse-glow" />
                <span className="font-mono-hud text-mint text-xs tracking-widest">PROTECTION AREA</span>
              </div>
              <p className="font-body text-white/60 text-xs leading-relaxed">
                The central river corridor is the brand's environmental argument. Not subdivided, not sold.
                The best nature footage comes from here — flown low and slow over the canopy.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
