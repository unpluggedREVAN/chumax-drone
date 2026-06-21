import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LOT_POLYGONS, ZONE_META, ZONE_FLIGHT_PATHS,
  PROTECTION_AREA_POINTS, UNREGISTERED_POINTS,
  type LotPolygon,
} from '../data/lotMapData';
import data from '../data/chumax_data.json';

type LayerKey = 'zones' | 'protection' | 'paths';

interface Tooltip {
  lot: LotPolygon;
  // screen pixel coords relative to SVG container (for CSS tooltip)
  screenX: number;
  screenY: number;
  // SVG viewBox coords (for reticle inside the SVG)
  svgX: number;
  svgY: number;
}

interface Props {
  activeSession?: string | null;
  sessionZones?: string[];
}

export default function LotMap({ activeSession, sessionZones }: Props) {
  const [activeLayer, setActiveLayer] = useState<Record<LayerKey, boolean>>({
    zones: true, protection: true, paths: false,
  });
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);

  const highlightZones = sessionZones && sessionZones.length > 0 ? sessionZones : (selectedZone ? [selectedZone] : null);

  const handleLotHover = useCallback((lot: LotPolygon, e: React.MouseEvent<SVGPolygonElement>) => {
    const svg = (e.currentTarget as SVGElement).closest('svg')!;
    const rect = svg.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;
    // Scale screen pixels → SVG viewBox coordinates (viewBox is 620×720)
    const svgX = screenX * (620 / rect.width);
    const svgY = screenY * (720 / rect.height);
    setTooltip({ lot, screenX, screenY, svgX, svgY });
  }, []);

  const handleLotLeave = useCallback(() => setTooltip(null), []);

  const handleLotClick = useCallback((lot: LotPolygon) => {
    setSelectedZone(prev => prev === lot.zone ? null : lot.zone);
    setActiveLayer(l => ({ ...l, paths: true }));
  }, []);

  const toggleLayer = (key: LayerKey) =>
    setActiveLayer(l => ({ ...l, [key]: !l[key] }));

  const zoneForLot = (lotId: string) =>
    data.lots.find(l => l.id === lotId)?.zone ?? '';

  const zoneName = (zoneId: string) => ZONE_META[zoneId]?.name ?? zoneId;

  return (
    <div className="relative w-full">
      {/* Layer toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(['zones', 'protection', 'paths'] as LayerKey[]).map(key => (
          <button
            key={key}
            onClick={() => toggleLayer(key)}
            className={`font-mono-hud text-xs px-3 py-1.5 rounded hud-border transition-all duration-200 ${
              activeLayer[key]
                ? 'bg-mint/20 text-mint border-mint/50'
                : 'bg-transparent text-mint/40 border-mint/20'
            }`}
          >
            [{activeLayer[key] ? '■' : '□'}] {key.toUpperCase()}
          </button>
        ))}
        {selectedZone && (
          <button
            onClick={() => setSelectedZone(null)}
            className="font-mono-hud text-xs px-3 py-1.5 rounded border border-gold/40 text-gold/80 hover:text-gold transition-colors"
          >
            ✕ CLEAR {selectedZone}
          </button>
        )}
        {activeSession && (
          <span className="font-mono-hud text-xs px-3 py-1.5 rounded bg-gold/20 text-gold border border-gold/30">
            SESSION: {activeSession}
          </span>
        )}
      </div>

      {/* SVG Map */}
      <div className="relative w-full hud-border box-glow-mint overflow-hidden rounded" style={{ background: 'rgba(8,18,12,0.9)' }}>
        <div className="scanline absolute inset-0 pointer-events-none z-10" />

        <svg
          viewBox="0 0 620 720"
          className="w-full h-auto"
          style={{ maxHeight: '70vh' }}
        >
          {/* Grid background */}
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(95,227,161,0.06)" strokeWidth="0.5" />
            </pattern>
            <radialGradient id="protectionGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1b4332" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0d2418" stopOpacity="0.7" />
            </radialGradient>
            <filter id="glow-mint">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-gold">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <rect width="620" height="720" fill="url(#grid)" />

          {/* Topographic contour lines */}
          {[0.3, 0.5, 0.7].map((op, i) => (
            <ellipse key={i} cx="330" cy="380" rx={220 - i * 50} ry={280 - i * 60}
              fill="none" stroke={`rgba(95,227,161,${op * 0.06})`} strokeWidth="1"
              transform={`rotate(-15 330 380)`} />
          ))}

          {/* Unregistered northern area */}
          <polygon
            points={UNREGISTERED_POINTS}
            fill="rgba(30,45,35,0.4)"
            stroke="rgba(95,227,161,0.12)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text x="340" y="295" fill="rgba(95,227,161,0.35)" fontSize="9"
            fontFamily="'JetBrains Mono'" textAnchor="middle" letterSpacing="2">
            ÁREA SIN INSCRIBIR
          </text>

          {/* Lot polygons */}
          {activeLayer.zones && LOT_POLYGONS.map(lot => {
            const zone = zoneForLot(lot.id);
            const meta = ZONE_META[zone];
            if (!meta) return null;
            const isHighlighted = highlightZones ? highlightZones.includes(zone) : false;
            const isDimmed = highlightZones ? !highlightZones.includes(zone) : false;

            return (
              <g key={lot.id}>
                <polygon
                  points={lot.points}
                  fill={isHighlighted ? meta.color.replace('0.45', '0.75') : meta.color}
                  stroke={meta.strokeColor}
                  strokeWidth={isHighlighted ? 1.5 : 0.8}
                  opacity={isDimmed ? 0.35 : 1}
                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseMove={e => handleLotHover(lot, e)}
                  onMouseLeave={handleLotLeave}
                  onClick={() => handleLotClick(lot)}
                />
                {/* Reticle corner brackets on hover would be too complex in pure SVG, done via tooltip */}
                <text
                  x={lot.labelX} y={lot.labelY}
                  fill={isDimmed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.9)'}
                  fontSize="9"
                  fontFamily="'JetBrains Mono'"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {lot.id}
                </text>
              </g>
            );
          })}

          {/* Protection Area */}
          {activeLayer.protection && (
            <g>
              <polygon
                points={PROTECTION_AREA_POINTS}
                fill="url(#protectionGrad)"
                stroke="#5fe3a1"
                strokeWidth="1.5"
                strokeOpacity="0.6"
                style={{ pointerEvents: 'none' }}
              />
              {/* River squiggle */}
              <path
                d="M 248,400 C 255,420 245,450 252,475 S 265,520 260,555 S 250,590 255,620"
                fill="none"
                stroke="#4ecdc4"
                strokeWidth="2.5"
                strokeOpacity="0.7"
                strokeLinecap="round"
                style={{ pointerEvents: 'none' }}
              />
              <text x="210" y="510" fill="rgba(95,227,161,0.7)" fontSize="7.5"
                fontFamily="'JetBrains Mono'" textAnchor="middle" letterSpacing="1.5"
                transform="rotate(-70 210 510)" style={{ pointerEvents: 'none' }}>
                ÁREA DE PROTECCIÓN
              </text>
            </g>
          )}

          {/* Flight paths */}
          {activeLayer.paths && Object.entries(ZONE_FLIGHT_PATHS).map(([zoneId, pathD]) => {
            const isActive = highlightZones ? highlightZones.includes(zoneId) : selectedZone === zoneId;
            if (!isActive && highlightZones) return null;
            const meta = ZONE_META[zoneId];
            return (
              <path
                key={zoneId}
                d={pathD}
                fill="none"
                stroke={meta.strokeColor}
                strokeWidth="1.5"
                strokeDasharray="6 4"
                strokeOpacity={isActive ? 0.9 : 0.4}
                style={{ animation: 'dash-flow 1.5s linear infinite', pointerEvents: 'none' }}
              />
            );
          })}

          {/* Zone labels */}
          {activeLayer.zones && Object.entries(ZONE_META).map(([zoneId, meta]) => {
            const zoneData = data.zones.find(z => z.id === zoneId);
            if (!zoneData) return null;
            const cx = zoneData.centroid.x * 6.2;
            const cy = zoneData.centroid.y * 7.2;
            const isHighlighted = highlightZones ? highlightZones.includes(zoneId) : false;
            return (
              <g key={zoneId} style={{ pointerEvents: 'none' }}>
                <rect x={cx - 18} y={cy - 10} width="36" height="14"
                  rx="2" fill="rgba(11,20,16,0.85)" stroke={meta.strokeColor}
                  strokeWidth={isHighlighted ? 1.5 : 0.8} strokeOpacity="0.7" />
                <text x={cx} y={cy}
                  fill={meta.strokeColor}
                  fontSize="7" fontFamily="'JetBrains Mono'"
                  textAnchor="middle" dominantBaseline="middle"
                  fontWeight={isHighlighted ? '600' : '400'}>
                  {zoneId}
                </text>
              </g>
            );
          })}

          {/* Compass rose */}
          <g transform="translate(572, 42)">
            <circle cx="0" cy="0" r="16" fill="rgba(11,20,16,0.8)" stroke="rgba(95,227,161,0.3)" strokeWidth="1" />
            <text x="0" y="-4" fill="#5fe3a1" fontSize="8" fontFamily="'JetBrains Mono'" textAnchor="middle" fontWeight="600">N</text>
            <path d="M0,-12 L3,-2 L0,0 L-3,-2 Z" fill="#5fe3a1" fillOpacity="0.8" />
            <path d="M0,12 L3,2 L0,0 L-3,2 Z" fill="rgba(95,227,161,0.3)" />
          </g>

          {/* Scale bar */}
          <g transform="translate(30, 700)">
            <line x1="0" y1="0" x2="60" y2="0" stroke="rgba(95,227,161,0.5)" strokeWidth="1" />
            <line x1="0" y1="-4" x2="0" y2="4" stroke="rgba(95,227,161,0.5)" strokeWidth="1" />
            <line x1="60" y1="-4" x2="60" y2="4" stroke="rgba(95,227,161,0.5)" strokeWidth="1" />
            <text x="30" y="-8" fill="rgba(95,227,161,0.5)" fontSize="6.5"
              fontFamily="'JetBrains Mono'" textAnchor="middle">~200m</text>
          </g>

          {/* Coordinates watermark */}
          <text x="310" y="712" fill="rgba(95,227,161,0.25)" fontSize="7"
            fontFamily="'JetBrains Mono'" textAnchor="middle" letterSpacing="1">
            9.435712°N · 83.703298°W · QUEBRADAS, PÉREZ ZELEDÓN
          </text>

          {/* Tooltip highlight reticle */}
          {tooltip && (
            <g style={{ pointerEvents: 'none' }}>
              <circle cx={tooltip.svgX} cy={tooltip.svgY} r="12" fill="none"
                stroke="#5fe3a1" strokeWidth="1" strokeDasharray="3 2" opacity="0.8"
                style={{ animation: 'reticle-rotate 3s linear infinite', transformOrigin: `${tooltip.svgX}px ${tooltip.svgY}px` }} />
              <circle cx={tooltip.svgX} cy={tooltip.svgY} r="3" fill="#5fe3a1" opacity="0.8" />
            </g>
          )}
        </svg>

        {/* Floating tooltip */}
        <AnimatePresence>
          {tooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.1 }}
              className="absolute z-20 pointer-events-none"
              style={{ left: tooltip.screenX + 16, top: tooltip.screenY - 10, maxWidth: 200 }}
            >
              <div className="glass-dark rounded p-3 text-xs" style={{ minWidth: 160 }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: ZONE_META[tooltip.lot.zone]?.strokeColor }} />
                  <span className="font-orbitron text-mint text-xs font-semibold">LOT {tooltip.lot.id}</span>
                </div>
                <div className="font-mono-hud text-gold/80 text-xs">{(tooltip.lot.area).toLocaleString()} m²</div>
                <div className="font-mono-hud text-mint/60 text-xs mt-0.5">
                  {tooltip.lot.zone} · {zoneName(tooltip.lot.zone)}
                </div>
                <div className="font-mono-hud text-white/40 text-xs mt-0.5">
                  {(tooltip.lot.area / 10000).toFixed(2)} ha
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Zone legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
        {Object.entries(ZONE_META).map(([zoneId, meta]) => {
          const zoneData = data.zones.find(z => z.id === zoneId);
          const isSelected = selectedZone === zoneId;
          return (
            <button
              key={zoneId}
              onClick={() => {
                setSelectedZone(prev => prev === zoneId ? null : zoneId);
                setActiveLayer(l => ({ ...l, paths: true }));
              }}
              className={`flex items-center gap-2 p-2 rounded text-left transition-all duration-200 hud-border ${
                isSelected ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: meta.color, border: `1px solid ${meta.strokeColor}` }} />
              <div>
                <div className="font-mono-hud text-xs" style={{ color: meta.strokeColor }}>{zoneId}</div>
                <div className="font-body text-white/60" style={{ fontSize: '10px' }}>{meta.name}</div>
                {zoneData && (
                  <div className="font-mono-hud text-white/30" style={{ fontSize: '9px' }}>
                    {(zoneData.area / 10000).toFixed(1)} ha · {zoneData.lots.length} lots
                  </div>
                )}
              </div>
            </button>
          );
        })}
        <button
          onClick={() => setActiveLayer(l => ({ ...l, protection: !l.protection }))}
          className="flex items-center gap-2 p-2 rounded text-left transition-all duration-200 hud-border hover:bg-white/5"
        >
          <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: 'rgba(45,106,79,0.7)', border: '1px solid #5fe3a1' }} />
          <div>
            <div className="font-mono-hud text-xs text-mint">RESERVA</div>
            <div className="font-body text-white/60" style={{ fontSize: '10px' }}>Área Protección</div>
            <div className="font-mono-hud text-white/30" style={{ fontSize: '9px' }}>Río + quebradas</div>
          </div>
        </button>
      </div>
    </div>
  );
}
