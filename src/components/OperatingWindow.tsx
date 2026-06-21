import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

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

// Timeline for June 21, 2026 — Quebradas, Pérez Zeledón
// Sunrise: 5:22 AM (UTC-6, Costa Rica observes no daylight saving)
// Golden hour ends: ~6:20 AM (before operations begin)
// Good soft light window: 6:30–9:00 AM
// Wind calm: until ~9:00 AM
// Thermals / increasing wind: from ~9:30 AM
// Typical afternoon rain: 14:00–16:00 PM
const STEPS = [
  { t: '06:30', phase: 'setup',  label: 'Site arrival',              detail: 'Access registration. Quick briefing with client.' },
  { t: '06:40', phase: 'setup',  label: 'Setup & calibration',       detail: 'IMU/compass, wind check, verify NOTAM.' },
  { t: '07:00', phase: 'fly',    label: 'WHEELS-UP — Battery 1',     detail: 'Cinematic HERO shots: reserve, river, valley panorama.' },
  { t: '07:25', phase: 'fly',    label: 'Battery 2',                 detail: 'Lot inventory — assigned zone for the day.' },
  { t: '07:50', phase: 'fly',    label: 'Battery 3',                 detail: 'Zone close-out + vertical 9:16 versions.' },
  { t: '08:20', phase: 'review', label: 'Recharge + review',         detail: 'Fast-charge hub. Review footage with client on-site.' },
  { t: '09:00', phase: 'close',  label: 'Wrap & backup',             detail: 'QuickTransfer to device. Exit checklist.' },
  { t: '09:30', phase: 'warn',   label: 'Window closes',             detail: 'Thermals and wind begin. Do not fly past this point.' },
  { t: '14:00', phase: 'bad',    label: 'Typical afternoon rain',    detail: 'Confirmed seasonal pattern for Pacific slope.' },
];

const PHASE_COLOR: Record<string, string> = {
  setup:  'rgba(232,196,122,0.7)',
  fly:    '#5fe3a1',
  review: 'rgba(95,227,161,0.4)',
  close:  'rgba(78,205,196,0.6)',
  warn:   'rgba(232,196,122,0.5)',
  bad:    'rgba(201,72,91,0.5)',
};

export default function OperatingWindow() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="operating-window" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0c1a12 0%, #0b1410 100%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">04 · OPERATING WINDOW</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            June 21, 2026 — <span className="text-mint">06:30 AM</span>
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            Rainy season, Pacific slope. Clear mornings, wind calm until 9:00 AM.
            Sunrise at 5:22 AM — by 6:30 the light is soft and stable, which is exactly what the Neo 2 needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 glass hud-border rounded p-5"
          >
            <div className="font-mono-hud text-mint/70 text-xs tracking-widest mb-5">
              SCHEDULE — 21 JUN 2026
            </div>

            {/* Visual bar */}
            <div className="mb-6">
              <div className="flex h-7 rounded overflow-hidden text-xs">
                <div className="relative flex items-center justify-center" style={{ flex: 1, background: 'rgba(232,196,122,0.2)' }}>
                  <span className="font-mono-hud text-gold/70" style={{ fontSize: 9 }}>SETUP</span>
                </div>
                <div className="relative flex items-center justify-center" style={{ flex: 3, background: 'linear-gradient(90deg, rgba(95,227,161,0.3), rgba(95,227,161,0.15))' }}>
                  <span className="font-mono-hud text-mint font-semibold" style={{ fontSize: 10 }}>FLIGHT WINDOW ≈ 2h</span>
                </div>
                <div className="relative flex items-center justify-center" style={{ flex: 1.5, background: 'rgba(232,196,122,0.12)' }}>
                  <span className="font-mono-hud text-gold/50" style={{ fontSize: 9 }}>REVIEW</span>
                </div>
                <div className="relative flex items-center justify-center" style={{ flex: 2.5, background: 'rgba(201,72,91,0.1)' }}>
                  <span className="font-mono-hud text-red-400/50" style={{ fontSize: 9 }}>THERMALS · AVOID</span>
                </div>
              </div>
              <div className="flex justify-between mt-1 font-mono-hud text-white/25" style={{ fontSize: 8 }}>
                <span>06:30</span><span>07:00</span><span>08:20</span><span>09:30</span><span>→</span>
              </div>
            </div>

            {/* Step list */}
            <div className="space-y-1">
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className={`flex items-start gap-3 py-2 px-2 rounded text-xs ${
                    step.phase === 'fly' ? 'bg-mint/5' : step.phase === 'bad' ? 'opacity-40' : ''
                  }`}
                >
                  <div className="font-mono-hud font-semibold w-11 shrink-0 mt-0.5" style={{ color: PHASE_COLOR[step.phase] }}>
                    {step.t}
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: PHASE_COLOR[step.phase] }} />
                  <div className="flex-1">
                    <div className={`font-mono-hud ${step.phase === 'fly' ? 'text-mint font-semibold' : step.phase === 'warn' ? 'text-gold/80' : 'text-white/70'}`}>
                      {step.label}
                    </div>
                    <div className="text-white/35 mt-0.5">{step.detail}</div>
                  </div>
                  {step.phase === 'fly' && (
                    <div className="font-mono-hud text-mint/50 shrink-0">~12 min</div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Key time */}
            <div className="glass hud-border rounded p-4" style={{ borderColor: 'rgba(95,227,161,0.4)' }}>
              <div className="font-mono-hud text-mint/60 text-xs tracking-widest mb-2">WHEELS-UP TIME</div>
              <div className="font-orbitron text-5xl font-black text-mint glow-mint">07:00</div>
              <p className="font-body text-white/50 text-xs mt-3 leading-relaxed">
                Sunrise was at 5:22. By 7:00 the light is soft and settled — ideal for the Neo 2's sensor without needing extreme ND filters.
                Losing this window means shooting in harsh light or cloud cover.
              </p>
            </div>

            {/* Expected conditions */}
            <div className="glass hud-border rounded p-4">
              <div className="font-mono-hud text-gold/60 text-xs tracking-widest mb-3">EXPECTED CONDITIONS · JUN 21 2026</div>
              <div className="space-y-2 text-xs">
                {[
                  { label: 'Sunrise', val: '5:22 AM', ok: true },
                  { label: 'Wind 7–9 AM', val: '~5–15 km/h', ok: true },
                  { label: 'Sky 7–9 AM', val: 'Partly cloudy', ok: true },
                  { label: 'Temp. on-site', val: '~22°C during flight', ok: true },
                  { label: 'Afternoon rain', val: 'From ~14:00–16:00', ok: null },
                  { label: 'Wind after 9 AM', val: 'Thermal updraughts', ok: false },
                ].map((c, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/50">{c.label}</span>
                    <span className={`font-mono-hud ${c.ok === true ? 'text-mint' : c.ok === false ? 'text-red-400/70' : 'text-gold/70'}`}>
                      {c.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Abort criteria */}
            <div className="rounded p-4" style={{ background: 'rgba(50,20,20,0.35)', border: '1px solid rgba(201,72,91,0.25)' }}>
              <div className="font-mono-hud text-red-400/70 text-xs tracking-widest mb-2">ABORT CRITERIA</div>
              <p className="font-body text-white/55 text-xs leading-relaxed">
                Sustained gusts &gt;30 km/h, active rain, or fully overcast sky = reschedule to the <strong className="text-gold/70">weather reserve session</strong>. Never fly in marginal conditions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
