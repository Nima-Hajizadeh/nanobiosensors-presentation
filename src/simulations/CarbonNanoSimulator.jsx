import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Zap, AlertTriangle, CheckCircle2, Cpu } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

// Generate crisp 2D hexagonal honeycomb rings across x=92..486, y=148..174
const HONEYCOMB_CELLS = (() => {
  const cells = [];
  const r = 11;
  const dx = r * 1.732;
  const dy = r * 1.5;
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 19; col += 1) {
      const cx = 104 + col * dx + (row % 2 === 1 ? dx / 2 : 0);
      const cy = 152 + row * dy;
      if (cx > 478) continue;
      const pts = [];
      for (let k = 0; k < 6; k += 1) {
        const a = (Math.PI / 180) * (60 * k - 30);
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
      cells.push({ id: `${row}-${col}`, points: pts.join(' ') });
    }
  }
  return cells;
})();

const RGO_SITES = [
  { x: 132, label: '-COOH' },
  { x: 196, label: '-OH' },
  { x: 260, label: '-COOH' },
  { x: 324, label: '-OH' },
  { x: 388, label: '-COOH' },
  { x: 450, label: '-OH' },
];

const ELECTRON_STREAMS = [0, 0.35, 0.7, 1.05];

export default function CarbonNanoSimulator() {
  const [activeTab, setActiveTab] = useState('cnt'); // 'cnt' | 'graphene'
  const [cntInserted, setCntInserted] = useState(false);
  const [sheetMode, setSheetMode] = useState('rgo'); // 'pristine' | 'rgo'

  const isRgo = sheetMode === 'rgo';

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top Segmented Tab Switcher */}
      <div
        className="grid shrink-0 grid-cols-2 gap-1 rounded-xl p-1"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveTab('cnt');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'cnt' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'cnt' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow: activeTab === 'cnt' ? '0 2px 8px -2px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          1D CNT · Direct Electron Transfer
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveTab('graphene');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'graphene' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'graphene' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow: activeTab === 'graphene' ? '0 2px 8px -2px rgba(13, 148, 136, 0.18)' : 'none',
          }}
        >
          2D Graphene vs. rGO · BioFET
        </button>
      </div>

      {/* Tab Body */}
      <AnimatePresence mode="wait">
        {activeTab === 'cnt' ? (
          <motion.div
            key="tab-cnt"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* CNT Controls + Readout Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCntInserted((prev) => !prev);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
                style={{
                  backgroundColor: cntInserted ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                  boxShadow: '0 4px 14px -4px rgba(67, 56, 202, 0.3)',
                }}
              >
                <Zap size={14} />
                {cntInserted ? 'Remove CNT (Bare Electrode)' : 'Insert CNT Nano-Wire'}
              </button>

              <div
                className="font-mono-sci inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-semibold transition-colors duration-300"
                style={{
                  backgroundColor: cntInserted ? 'rgba(13, 148, 136, 0.11)' : 'var(--danger-soft)',
                  border: cntInserted
                    ? '1px solid rgba(13, 148, 136, 0.4)'
                    : '1px solid rgba(217, 119, 6, 0.42)',
                  color: cntInserted ? 'var(--accent-secondary)' : '#B45309',
                }}
              >
                {cntInserted ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                {cntInserted
                  ? 'DET ACTIVE · BALLISTIC PATH · 48.5 µA'
                  : 'ELECTRON TRANSFER: BLOCKED · 0.2 µA'}
              </div>
            </div>

            {/* CNT DET SVG Stage */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 580 318"
                className="h-full max-h-[360px] w-full"
                role="img"
                aria-label="CNT nano-wire bridging enzyme Redox Site to electrode"
              >
                <defs>
                  <radialGradient id="enzymeShell" cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="68%" stopColor="#E0E7FF" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#C7D2FE" stopOpacity="0.72" />
                  </radialGradient>
                  <radialGradient id="fadCore" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="65%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </radialGradient>
                  <linearGradient id="cntWall" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1E1B4B" />
                    <stop offset="48%" stopColor="#4338CA" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                  </linearGradient>
                  <linearGradient id="electrodeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#312E81" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                  </linearGradient>
                </defs>

                {/* Enzyme Title Cleanly Above Outer Shell (Zero Ellipse Overlap) */}
                <text x="290" y="22" textAnchor="middle" fill="#1E1B4B" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
                  Enzyme (Insulating Glycoprotein Shell)
                </text>
                <text x="290" y="38" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                  e.g., FAD-GDH / HRP / Wired GOx
                </text>

                {/* Conductive Electrode Substrate */}
                <rect x="44" y="262" width="492" height="44" rx="10" fill="url(#electrodeGrad)" />
                <text x="290" y="289" textAnchor="middle" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                  CONDUCTIVE ELECTRODE (Au / GCE)
                </text>

                {/* Insulating Gap Annotation when bare */}
                {!cntInserted && (
                  <g>
                    <line x1="205" y1="202" x2="205" y2="260" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
                    <text x="195" y="235" textAnchor="end" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">
                      Insulating Gap (~8 nm)
                    </text>
                  </g>
                )}

                {/* Globular Enzyme Protein Shell */}
                <ellipse
                  cx="290"
                  cy="132"
                  rx="118"
                  ry="74"
                  fill="url(#enzymeShell)"
                  stroke="#6366F1"
                  strokeOpacity="0.55"
                  strokeWidth="1.8"
                />
                <ellipse
                  cx="290"
                  cy="132"
                  rx="100"
                  ry="58"
                  fill="none"
                  stroke="#818CF8"
                  strokeOpacity="0.4"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />

                {/* Inserted 1D CNT Nano-Wire (grows smoothly via GPU scaleY from electrode up into Redox Site) */}
                <motion.g
                  initial={false}
                  animate={{
                    scaleY: cntInserted ? 1 : 0,
                    opacity: cntInserted ? 1 : 0,
                  }}
                  transition={{ duration: 0.45, ease: EASE_SCI }}
                  style={{ transformOrigin: '290px 262px' }}
                >
                  <rect x="275" y="148" width="30" height="114" rx="4" fill="url(#cntWall)" />
                  {/* Carbon sidewall lattice cross-hatch */}
                  <g stroke="#A5B4FC" strokeOpacity="0.45" strokeWidth="1">
                    {[158, 174, 190, 206, 222, 238, 254].map((yPos) => (
                      <path
                        key={yPos}
                        d={`M 276 ${yPos} L 290 ${yPos - 7} L 304 ${yPos}`}
                        fill="none"
                      />
                    ))}
                  </g>
                  <text x="322" y="236" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                    1D CNT NANO-WIRE
                  </text>
                </motion.g>

                {/* Buried Redox Active Center */}
                <circle cx="290" cy="132" r="27" fill="url(#fadCore)" stroke="#FFFFFF" strokeWidth="2" />
                <text x="290" y="129" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  <tspan x="290" dy="0">Redox</tspan>
                  <tspan x="290" dy="11">Site</tspan>
                </text>

                {/* Animated Electron Pulses (e⁻) — strictly GPU x/y/opacity transforms */}
                {!cntInserted ? (
                  /* Blocked electrons bounce off insulating shell & fade */
                  <g>
                    {ELECTRON_STREAMS.map((delay, idx) => (
                      <motion.g
                        key={`blocked-${idx}`}
                        initial={{ y: 0, opacity: 0 }}
                        animate={{
                          y: [0, 54, 34],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay,
                          ease: 'easeOut',
                        }}
                      >
                        <circle cx={280 + idx * 7} cy={150} r="6.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
                        <text x={280 + idx * 7} y={153} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                          e⁻
                        </text>
                      </motion.g>
                    ))}
                  </g>
                ) : (
                  /* Ballistic DET electron stream straight down CNT into electrode */
                  <g>
                    {ELECTRON_STREAMS.map((delay, idx) => (
                      <motion.g
                        key={`det-${idx}`}
                        initial={{ y: 0, opacity: 0 }}
                        animate={{
                          y: [0, 118],
                          opacity: [0, 1, 1, 0],
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: delay * 0.85,
                          ease: 'linear',
                        }}
                      >
                        <circle cx={290} cy={148} r="7" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.2" />
                        <text x={290} y={151} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                          e⁻
                        </text>
                      </motion.g>
                    ))}
                  </g>
                )}
              </svg>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-graphene"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* Graphene Toggle + Mode Pill */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <div
                className="inline-flex rounded-xl p-1"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSheetMode('pristine');
                  }}
                  className="cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: !isRgo ? '#FFFFFF' : 'transparent',
                    color: !isRgo ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    boxShadow: !isRgo ? '0 2px 6px -2px rgba(67, 56, 202, 0.16)' : 'none',
                  }}
                >
                  Pristine Graphene
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSheetMode('rgo');
                  }}
                  className="cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: isRgo ? '#FFFFFF' : 'transparent',
                    color: isRgo ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                    boxShadow: isRgo ? '0 2px 6px -2px rgba(13, 148, 136, 0.18)' : 'none',
                  }}
                >
                  Reduced Graphene Oxide (rGO)
                </button>
              </div>

              <span
                className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-semibold"
                style={{
                  backgroundColor: isRgo ? 'rgba(13, 148, 136, 0.11)' : 'var(--bg-elevated)',
                  color: isRgo ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                  border: isRgo
                    ? '1px solid rgba(13, 148, 136, 0.38)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                <Cpu size={12} />
                {isRgo ? 'Optimal Biosensor Balance' : 'Harder Functionalization'}
              </span>
            </div>

            {/* 2D Honeycomb BioFET SVG */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 580 226"
                className="h-full max-h-[245px] w-full"
                role="img"
                aria-label="2D Graphene vs rGO honeycomb BioFET lattice"
              >
                {/* SiO2 / Si Gate Dielectric Substrate */}
                <rect x="26" y="180" width="528" height="32" rx="8" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.2" />
                <text x="290" y="200" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                  SiO₂ / Si BACK-GATE DIELECTRIC
                </text>

                {/* Source & Drain Contacts */}
                <rect x="26" y="140" width="64" height="40" rx="6" fill="#F59E0B" opacity="0.88" />
                <text x="58" y="164" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                  SOURCE
                </text>
                <rect x="490" y="140" width="64" height="40" rx="6" fill="#F59E0B" opacity="0.88" />
                <text x="522" y="164" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                  DRAIN
                </text>

                {/* 2D sp2 Honeycomb Lattice */}
                <g fill="none" stroke={isRgo ? '#0D9488' : '#4338CA'} strokeWidth="1.5" opacity="0.72">
                  {HONEYCOMB_CELLS.map((cell) => (
                    <polygon key={cell.id} points={cell.points} />
                  ))}
                </g>

                {/* Streaming Charge Carriers across Channel (GPU x transform) */}
                {[0, 0.38, 0.76, 1.14].map((delay, idx) => (
                  <motion.circle
                    key={`${sheetMode}-carrier-${idx}`}
                    cx={94}
                    cy={idx % 2 === 0 ? 152 : 168}
                    r="4.5"
                    fill={isRgo ? '#0D9488' : '#4338CA'}
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: [0, 390], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: isRgo ? 1.85 : 1.25,
                      repeat: Infinity,
                      delay,
                      ease: 'linear',
                    }}
                  />
                ))}

                {/* Surface Functionalization: Sparse π-π vs Dense Covalent rGO */}
                {!isRgo ? (
                  <g>
                    {[200, 372].map((rx) => (
                      <g key={rx} transform={`translate(${rx}, 98)`}>
                        <line x1="0" y1="42" x2="0" y2="14" stroke="#64748B" strokeWidth="1.6" strokeDasharray="3 2" />
                        <path d="M -8 4 L 0 14 L 8 4" fill="none" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
                      </g>
                    ))}
                    <text x="290" y="42" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                      Weak π–π Stacking Only (Low Receptor Density)
                    </text>
                  </g>
                ) : (
                  <g>
                    {RGO_SITES.map((site) => (
                      <g key={site.x} transform={`translate(${site.x}, 86)`}>
                        {/* Warm Amber Oxygen Functional Anchor (-COOH / -OH) */}
                        <circle cx="0" cy="54" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.1" />
                        {/* Continuous covalent tether + Y-antibody */}
                        <line x1="0" y1="49" x2="0" y2="14" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
                        <path d="M -8 4 L 0 14 L 8 4" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
                        {/* Clean pill badge next to anchor without breaking line */}
                        <rect x="6" y="34" width="32" height="13" rx="4" fill="rgba(255,255,255,0.92)" stroke="#F59E0B" strokeOpacity="0.45" />
                        <text x="22" y="43.5" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                          {site.label}
                        </text>
                      </g>
                    ))}
                    <text x="290" y="42" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                      Dense Covalent Anchoring via Oxygen Groups
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Live Comparison Bars (Scientifically Accurate Relative Index) */}
            <div className="grid shrink-0 grid-cols-2 gap-2.5">
              <div
                className="rounded-xl px-3 py-2"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="shrink-0 font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Carrier Mobility
                  </span>
                  <span
                    className="font-mono-sci truncate text-[10px] font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {isRgo ? 'Moderate–High (Defect-Tuned)' : 'Ultra-High (Intact sp²)'}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    initial={false}
                    animate={{ width: isRgo ? '62%' : '96%' }}
                    transition={{ duration: 0.45, ease: EASE_SCI }}
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                </div>
              </div>

              <div
                className="rounded-xl px-3 py-2"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="shrink-0 font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Bioreceptor Anchoring
                  </span>
                  <span
                    className="font-mono-sci truncate text-[10px] font-bold"
                    style={{ color: isRgo ? 'var(--accent-secondary)' : '#B45309' }}
                  >
                    {isRgo ? 'High Covalent (-COOH / -OH)' : 'Non-Covalent (π–π / PBASE)'}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    initial={false}
                    animate={{ width: isRgo ? '92%' : '35%' }}
                    transition={{ duration: 0.45, ease: EASE_SCI }}
                    style={{
                      backgroundColor: isRgo ? 'var(--accent-secondary)' : 'var(--accent-danger)',
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
