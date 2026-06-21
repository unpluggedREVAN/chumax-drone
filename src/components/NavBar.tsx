import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { id: 'hero', label: 'BRIEF' },
  { id: 'site-intelligence', label: 'SITE' },
  { id: 'aircraft', label: 'AIRCRAFT' },
  { id: 'operating-window', label: 'WINDOW' },
  { id: 'strategy', label: 'STRATEGY' },
  { id: 'compliance', label: 'COMPLY' },
  { id: 'mission-sequence', label: 'MISSION' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // Detect active section
      for (const link of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(link.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,18,12,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(95,227,161,0.12)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
            <div className="w-6 h-6 rounded border border-mint/40 flex items-center justify-center group-hover:border-mint/70 transition-colors">
              <svg viewBox="0 0 12 12" className="w-3 h-3 text-mint" fill="currentColor">
                <polygon points="6,1 11,10 1,10" />
              </svg>
            </div>
            <div className="font-orbitron text-xs font-bold">
              <span className="text-mint">CHUMAX</span>
              <span className="text-white/50 ml-1">ECO</span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`font-mono-hud text-xs px-3 py-1.5 rounded transition-all duration-200 ${
                  active === link.id
                    ? 'text-mint bg-mint/10'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden font-mono-hud text-xs text-mint/60 hover:text-mint px-2 py-1"
          >
            {menuOpen ? '✕' : '≡'}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-12 left-0 right-0 z-40 glass-dark border-b border-mint/15 py-3"
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`w-full text-left font-mono-hud text-xs px-6 py-2.5 transition-colors ${
                  active === link.id ? 'text-mint bg-mint/8' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
