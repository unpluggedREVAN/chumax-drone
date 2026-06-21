import NavBar from './components/NavBar';
import Hero from './components/Hero';
import SiteIntelligence from './components/SiteIntelligence';
import Aircraft from './components/Aircraft';
import OperatingWindow from './components/OperatingWindow';
import Strategy from './components/Strategy';
import Compliance from './components/Compliance';
import MissionSequence from './components/MissionSequence';

function Footer() {
  return (
    <footer className="relative py-12 border-t border-mint/10">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-orbitron text-xl font-bold text-white mb-1">
              CHUMAX <span className="text-mint">ECO LAND</span>
            </div>
            <div className="font-body text-white/40 text-sm">
              A sustainable residential community that protects its natural reserve.
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono-hud text-xs text-white/30">Chumax Sociedad Anónima</div>
            <div className="font-mono-hud text-xs text-white/20">Cédula Jurídica 3-101-050733</div>
            <div className="font-mono-hud text-xs text-mint/30 mt-1">Quebradas, Pérez Zeledón, Costa Rica</div>
            <div className="font-mono-hud text-xs text-white/20">9.435712°N · 83.703298°W</div>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="font-mono-hud text-xs text-white/20">
            Aerial Production Briefing · DJI Neo 2 · DGAC RAC-RPAS Compliant
          </div>
          <div className="font-mono-hud text-xs text-white/15">
            Material subject to confidentiality per contract.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-white overflow-x-hidden">
      <NavBar />
      <Hero />
      <SiteIntelligence />
      <Aircraft />
      <OperatingWindow />
      <Strategy />
      <Compliance />
      <MissionSequence />
      <Footer />
    </div>
  );
}
