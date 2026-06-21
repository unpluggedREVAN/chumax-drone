import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const SESSION_COLORS: Record<string, string> = {
  S1: '#1B4332', S2: '#34A0A4', S3: '#C9485B',
  S4: '#E9C46A', S5: '#2D6A4F', S6: '#D4A373', R: '#8A8F87',
};

export default function MissionSequence() {
  const { ref, inView } = useInView();
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [runningPlan, setRunningPlan] = useState(false);
  const [completedSessions, setCompletedSessions] = useState<string[]>([]);
  const runRef = useRef(false);

  const sessionZones = activeSession
    ? (data.sessions.find(s => s.id === activeSession)?.zones.filter(z => z !== '__all__') ?? [])
    : [];

  const runFullPlan = useCallback(async () => {
    if (runningPlan) return;
    setRunningPlan(true);
    setCompletedSessions([]);
    setActiveSession(null);
    runRef.current = true;

    const coreSessions = data.sessions.filter(s => s.id !== 'R');
    for (const session of coreSessions) {
      if (!runRef.current) break;
      setActiveSession(session.id);
      await new Promise(r => setTimeout(r, 2200));
      setCompletedSessions(prev => [...prev, session.id]);
    }

    setActiveSession(null);
    setRunningPlan(false);
    runRef.current = false;
  }, [runningPlan]);

  const stopPlan = useCallback(() => {
    runRef.current = false;
    setRunningPlan(false);
    setActiveSession(null);
  }, []);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="mission-sequence" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0b1410 0%, #080f0c 100%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="font-mono-hud text-mint/50 text-xs tracking-widest mb-2">07 · MISSION SEQUENCE</div>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
            6 Sessions + <span className="text-gold">1 Reserve</span>
          </h2>
          <p className="font-body text-white/50 mt-2 max-w-2xl">
            Sessions follow geographic logic — starting at the site entrance and sweeping outward.
            Each session covers 6–8 lots plus cinematic HERO shots of the overall property.
          </p>
        </motion.div>

        {/* Run full plan button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex gap-3 mb-8"
        >
          <button
            onClick={runningPlan ? stopPlan : runFullPlan}
            className={`font-orbitron text-sm font-semibold tracking-widest px-6 py-3 rounded transition-all duration-300 ${
              runningPlan
                ? 'bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30'
                : 'bg-mint/15 border border-mint/50 text-mint hover:bg-mint/25'
            }`}
          >
            {runningPlan ? '■ STOP' : '▶ RUN FULL PLAN'}
          </button>
          {(activeSession || completedSessions.length > 0) && !runningPlan && (
            <button
              onClick={() => { setActiveSession(null); setCompletedSessions([]); }}
              className="font-mono-hud text-xs px-4 py-3 rounded border border-white/20 text-white/40 hover:text-white/60 transition-colors"
            >
              RESET
            </button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Session list */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-2"
          >
            {data.sessions.map((session, i) => {
              const isActive = activeSession === session.id;
              const isDone = completedSessions.includes(session.id);
              const isReserve = session.id === 'R';
              const color = SESSION_COLORS[session.id];

              return (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  onClick={() => !runningPlan && setActiveSession(prev => prev === session.id ? null : session.id)}
                  className={`relative p-4 rounded cursor-pointer transition-all duration-300 hud-border overflow-hidden ${
                    isActive ? 'scale-[1.02]' : 'hover:scale-[1.01]'
                  }`}
                  style={{
                    background: isActive
                      ? `${color}25`
                      : isDone
                      ? `${color}12`
                      : isReserve
                      ? 'rgba(15,25,18,0.5)'
                      : 'rgba(12,20,15,0.7)',
                    borderColor: isActive ? color : isDone ? `${color}60` : 'rgba(95,227,161,0.12)',
                  }}
                >
                  {/* Active pulse */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded"
                      animate={{ opacity: [0.15, 0.3, 0.15] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      style={{ background: color }}
                    />
                  )}

                  <div className="relative z-10 flex items-start gap-3">
                    {/* Session ID badge */}
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center font-orbitron text-xs font-bold shrink-0"
                      style={{ background: `${color}30`, border: `1px solid ${color}60`, color }}
                    >
                      {isDone ? '✓' : session.id}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="font-orbitron text-sm font-bold text-white/90">{session.title}</div>
                        {session.lots > 0 && (
                          <div className="font-mono-hud text-xs px-1.5 py-0.5 rounded" style={{ background: `${color}20`, color }}>
                            {session.lots} lots
                          </div>
                        )}
                        {isReserve && (
                          <div className="font-mono-hud text-xs text-white/30 px-1.5 py-0.5 rounded border border-white/10">
                            WILDCARD
                          </div>
                        )}
                      </div>
                      <div className="font-body text-white/50 text-xs mt-0.5">{session.desc}</div>
                      {session.zones.length > 0 && !session.zones.includes('__all__') && (
                        <div className="flex gap-1 mt-1.5 flex-wrap">
                          {session.zones.map(z => (
                            <span key={z} className="font-mono-hud text-xs px-1 rounded" style={{ background: 'rgba(95,227,161,0.08)', color: '#5fe3a1' }}>{z}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Running indicator */}
                    {isActive && runningPlan && (
                      <div className="flex items-center gap-1 shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
                        <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Summary */}
            <div className="mt-2 p-3 rounded glass text-xs">
              <div className="font-mono-hud text-white/30 tracking-wider mb-2">PLAN SUMMARY</div>
              <div className="space-y-1 font-mono-hud text-white/50">
                <div className="flex justify-between"><span>Core sessions</span><span className="text-mint">6</span></div>
                <div className="flex justify-between"><span>Reserve session</span><span className="text-gold">1</span></div>
                <div className="flex justify-between"><span>Total lots covered</span><span className="text-mint">37</span></div>
                <div className="flex justify-between"><span>Usable min/session</span><span className="text-mint">~28.8</span></div>
                <div className="flex justify-between"><span>Lots/session</span><span className="text-gold">6–8</span></div>
              </div>
            </div>
          </motion.div>

          {/* Map with active session zones */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {activeSession && (
                <motion.div
                  key={activeSession}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-3 p-3 rounded font-mono-hud text-xs flex items-center gap-3"
                  style={{
                    background: `${SESSION_COLORS[activeSession]}20`,
                    border: `1px solid ${SESSION_COLORS[activeSession]}50`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: SESSION_COLORS[activeSession] }} />
                  <span style={{ color: SESSION_COLORS[activeSession] }}>
                    SESSION {activeSession} ACTIVE
                  </span>
                  <span className="text-white/50">—</span>
                  <span className="text-white/60">
                    {data.sessions.find(s => s.id === activeSession)?.title}
                  </span>
                  {runningPlan && (
                    <span className="ml-auto text-white/30">Advancing in 2.2s...</span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <LotMap
              activeSession={activeSession}
              sessionZones={sessionZones}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
