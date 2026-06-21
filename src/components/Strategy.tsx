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

// Layer A: shots that exist to SELL THE DREAM — the reserve, the valley, the light.
// These run at the START of each session with the best available morning light.
const HERO_SHOTS = [
  {
    label: 'Reserve reveal',
    spec: '4K/24',
    note: 'Camera rises from ground level revealing the river corridor and canopy. First shot of every session — it establishes the soul of the project.',
  },
  {
    label: 'Low river flyover',
    spec: '4K/30',
    note: '5–10 m above the water, following the stream through the Protection Area. The shot that proves this land actually protects its nature.',
  },
  {
    label: 'Valley panoramic',
    spec: '4K/24',
    note: 'From the highest accessible point, sweeping 180° toward the Pérez Zeledón valley and mountain range. Puts the property on the map for the buyer.',
  },
  {
    label: 'Internal road follow',
    spec: '4K/30',
    note: 'Flying low along the internal roads. Answers the buyer\'s practical question: can I actually drive to my lot from here?',
  },
];

// Layer B: every lot gets the SAME 4-shot sequence so the client can compare apples to apples.
const LOT_CARD = data.lot_card;

const SHOT_DESCRIPTIONS: Record<string, string> = {
  A: 'Top-down view at 90–100 m. Shows the exact shape, boundaries and real size of the lot. The comparison baseline across all 37 lots.',
  B: 'Camera starts pointing down at the lot and tilts up to reveal the view the future home will have. Answers: what do I actually see from here?',
  C: 'A quarter-turn orbit around the lot. Adds depth, shows terrain relief and connects the lot to its immediate surroundings.',
  D: 'Same shot as B reframed vertically 9:16. Ready for Instagram Reels / Stories with no additional editing.',
};

export default function Strategy() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="strategy" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0b1410 0%, #0d1f14 100%)' }} />
      <div className="absolute inset-0 topo-bg opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">05 · CAPTURE STRATEGY</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            Two Layers of <span className="text-mint">Content</span>
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            Each session produces two types of material: cinematic shots for the brand campaign, and systematic visual documentation of every lot for sales listings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Layer A — Cinematic */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass hud-border rounded p-5"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded border border-gold/40 flex items-center justify-center text-gold text-sm font-mono-hud font-bold shrink-0">A</div>
              <div>
                <div className="font-orbitron text-sm font-bold text-gold">CINEMATIC HERO SHOTS</div>
                <div className="font-body text-xs text-white/45 mt-0.5">
                  Cinematic shots of the overall property. Shot first, with the best available light. Their purpose is to build desire in the buyer — not to show the lot, but to show the lifestyle.
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {HERO_SHOTS.map((shot, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex gap-3 p-3 rounded"
                  style={{ background: 'rgba(232,196,122,0.06)', border: '1px solid rgba(232,196,122,0.12)' }}
                >
                  <div className="font-mono-hud text-gold/50 text-xs w-4 shrink-0 mt-0.5">{i + 1}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono-hud text-xs text-white/80 font-semibold">{shot.label}</span>
                      <span className="font-mono-hud text-xs text-gold/50">{shot.spec}</span>
                    </div>
                    <div className="font-body text-xs text-white/45 leading-relaxed">{shot.note}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Layer B — Documentation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass hud-border rounded p-5"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded border border-mint/40 flex items-center justify-center text-mint text-sm font-mono-hud font-bold shrink-0">B</div>
              <div>
                <div className="font-orbitron text-sm font-bold text-mint">LOT DOCUMENTATION CARD</div>
                <div className="font-body text-xs text-white/45 mt-0.5">
                  A fixed 4-shot sequence repeated for all 37 lots. The result: comparable, ordered footage ready for digital or printed sales listings.
                </div>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              {LOT_CARD.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.09 }}
                  className="flex gap-3 p-3 rounded"
                  style={{ background: 'rgba(95,227,161,0.05)', border: '1px solid rgba(95,227,161,0.12)' }}
                >
                  <div className="w-6 h-6 rounded border border-mint/35 flex items-center justify-center text-mint font-mono-hud font-bold shrink-0 text-xs mt-0.5">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono-hud text-xs text-white/80 font-semibold">{step.shot}</span>
                      <span className="font-mono-hud text-xs text-mint/50">{step.spec}</span>
                      <span className="font-mono-hud text-xs text-white/25 ml-auto">{step.secs}s</span>
                    </div>
                    <div className="font-body text-xs text-white/45 leading-relaxed">
                      {SHOT_DESCRIPTIONS[step.step]}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="rounded p-2.5 font-mono-hud text-xs" style={{ background: 'rgba(95,227,161,0.06)', border: '1px solid rgba(95,227,161,0.15)' }}>
              <span className="text-mint">≈ 2 min of usable material per lot.</span>
              <span className="text-white/40 ml-2">Lock exposure and white balance between lots for color consistency across the full campaign.</span>
            </div>
          </motion.div>
        </div>

        {/* Budget math — clean */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass hud-border rounded p-5 mb-6"
        >
          <div className="font-mono-hud text-aqua/70 text-xs tracking-widest mb-4">WHY 6 SESSIONS INSTEAD OF 3?</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 rounded" style={{ background: 'rgba(138,143,135,0.12)', border: '1px solid rgba(138,143,135,0.2)' }}>
              <div className="font-orbitron text-3xl font-bold text-white/60">36</div>
              <div className="font-mono-hud text-xs text-white/35 mt-1">MIN GROSS</div>
              <div className="font-body text-xs text-white/25 mt-0.5">3 batteries × 12 min</div>
            </div>
            <div className="text-center p-3 rounded" style={{ background: 'rgba(232,196,122,0.1)', border: '1px solid rgba(232,196,122,0.25)' }}>
              <div className="font-orbitron text-3xl font-bold text-gold">28.8</div>
              <div className="font-mono-hud text-xs text-gold/50 mt-1">MIN USABLE</div>
              <div className="font-body text-xs text-white/25 mt-0.5">After takeoffs and repositioning</div>
            </div>
            <div className="text-center p-3 rounded" style={{ background: 'rgba(95,227,161,0.1)', border: '1px solid rgba(95,227,161,0.25)' }}>
              <div className="font-orbitron text-3xl font-bold text-mint">6–8</div>
              <div className="font-mono-hud text-xs text-mint/50 mt-1">LOTS / SESSION</div>
              <div className="font-body text-xs text-white/25 mt-0.5">Technical max is 14 — running at half capacity</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-gold text-lg shrink-0">→</div>
            <p className="font-body text-white/55 text-sm leading-relaxed">
              Technically ~14 lots could be shot per morning. We choose 6–8 so every shot is executed without rushing, with correct composition. That extra margin becomes visible quality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
