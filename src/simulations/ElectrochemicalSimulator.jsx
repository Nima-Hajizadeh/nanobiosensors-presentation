import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Cpu, Plus, RotateCcw, Zap } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

// Identical cubic-bezier + Warburg tail command structure for smooth 60fps SVG interpolation
const NYQUIST_BASELINE = 'M 75.4 164 C 75.4 141.2, 109.6 141.2, 109.6 164 L 151.6 122';
const NYQUIST_BOUND = 'M 75.4 164 C 75.4 1.9, 318.6 1.9, 318.6 164 L 370.6 112';

const AMP_STEPS = [
  { mM: 0, uA: '0.5', label: '0 mM (Baseline)' },
  { mM: 2, uA: '8.2', label: '2 mM' },
  { mM: 5, uA: '19.8', label: '5 mM' },
  { mM: 10, uA: '39.1', label: '10 mM' },
];

// Chronoamperometry staircase paths (same segment structure for clean display per step)
const AMP_PATHS = [
  'M 56 144 L 496 144',
  'M 56 144 L 160 144 L 160 116 L 496 116',
  'M 56 144 L 160 144 L 160 116 L 270 116 L 270 80 L 496 80',
  'M 56 144 L 160 144 L 160 116 L 270 116 L 270 80 L 380 80 L 380 28 L 496 28',
];

const RECEPTOR_X = [132, 224, 316, 408];

export default function ElectrochemicalSimulator() {
  const [activeTab, setActiveTab] = useState('eis'); // 'eis' | 'biofet' | 'amp'
  const [eisBound, setEisBound] = useState(false);
  const [fetBound, setFetBound] = useState(false);
  const [ampStep, setAmpStep] = useState(0); // 0..3

  const currentAmp = AMP_STEPS[ampStep];

  return (
    <GlassCard className="flex flex-col justify-between gap-2 p-4 lg:h-full lg:min-h-0">
      {/* Top 3-Tab Segmented Switcher */}
      <div
        className="grid shrink-0 grid-cols-3 gap-1 rounded-xl p-1"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {[
          { id: 'eis', label: 'EIS · Impedance' },
          { id: 'biofet', label: 'Nano-BioFET' },
          { id: 'amp', label: 'Amperometric' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab(tab.id);
              }}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
              style={{
                backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                boxShadow: isActive ? '0 2px 8px -2px rgba(67, 56, 202, 0.16)' : 'none',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Shared Compact Action Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        {activeTab === 'eis' && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setEisBound((v) => !v);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
              style={{
                backgroundColor: eisBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            >
              {eisBound ? <RotateCcw size={13} /> : <Plus size={13} />}
              {eisBound ? 'Reset Baseline' : 'Bind Target Analyte'}
            </button>
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: eisBound ? 'rgba(13, 148, 136, 0.11)' : 'var(--bg-elevated)',
                color: eisBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                border: eisBound
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              {eisBound ? 'TARGET BOUND · Rct = 3.20 kΩ (ΔRct ↑)' : 'BASELINE · Rct = 0.45 kΩ'}
            </span>
          </>
        )}

        {activeTab === 'biofet' && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFetBound((v) => !v);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
              style={{
                backgroundColor: fetBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            >
              {fetBound ? <RotateCcw size={13} /> : <Plus size={13} />}
              {fetBound ? 'Reset Baseline' : 'Bind Target Analyte'}
            </button>
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: fetBound ? 'rgba(13, 148, 136, 0.11)' : 'var(--bg-elevated)',
                color: fetBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                border: fetBound
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              {fetBound ? 'Ids: 28.4 µA · Conductance ↑' : 'Ids: 12.0 µA · Baseline'}
            </span>
          </>
        )}

        {activeTab === 'amp' && (
          <>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setAmpStep((s) => (s + 1) % AMP_STEPS.length);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <Plus size={13} />
                {ampStep === 3 ? 'Cycle to 0 mM' : 'Inject Analyte Step'}
              </button>
              {ampStep > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAmpStep(0);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: ampStep > 0 ? 'rgba(13, 148, 136, 0.11)' : 'var(--bg-elevated)',
                color: ampStep > 0 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                border: ampStep > 0
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              {currentAmp.mM} mM → I = {currentAmp.uA} µA
            </span>
          </>
        )}
      </div>

      {/* Tab Stage */}
      <AnimatePresence mode="wait">
        {activeTab === 'eis' && (
          <motion.div
            key="eis"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Top 44%: Electrode / Redox Probe Interface */}
            <div
              className="flex min-h-0 flex-[44] items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.48)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 540 144" className="h-full max-h-[155px] w-full" role="img" aria-label="EIS electrode interface with redox probe blocking">
                {/* Working Electrode */}
                <rect x="34" y="110" width="472" height="26" rx="7" fill="#1E1B4B" />
                <text x="270" y="127" textAnchor="middle" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  WORKING ELECTRODE · [Fe(CN)₆]³⁻/⁴⁻ PROBE SOLUTION
                </text>

                {/* Immobilized Receptors */}
                {RECEPTOR_X.map((rx) => (
                  <g key={rx} transform={`translate(${rx}, 110)`}>
                    <line x1="0" y1="0" x2="0" y2="-16" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
                    <path d="M -8 -25 L 0 -16 L 8 -25" fill="none" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
                  </g>
                ))}

                {/* Bulky Target Biomolecules docking onto receptors when bound */}
                <motion.g
                  initial={false}
                  animate={{ opacity: eisBound ? 1 : 0, scale: eisBound ? 1 : 0.6 }}
                  transition={{ duration: 0.35, ease: EASE_SCI }}
                >
                  {RECEPTOR_X.map((rx) => (
                    <g key={`tgt-${rx}`} transform={`translate(${rx}, 72)`}>
                      <rect x="-24" y="-11" width="48" height="22" rx="11" fill="rgba(13, 148, 136, 0.16)" stroke="#0D9488" strokeWidth="1.8" />
                      <text y="3" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                        TARGET
                      </text>
                    </g>
                  ))}
                </motion.g>

                {/* Approaching Redox Probe Ions (GPU x/y/opacity transforms) */}
                {[92, 178, 270, 362, 448].map((px, idx) => (
                  <motion.g
                    key={`probe-${eisBound}-${idx}`}
                    initial={{ x: 0, y: 0, opacity: 0 }}
                    animate={
                      eisBound
                        ? {
                            x: [0, 0, idx % 2 === 0 ? -24 : 24],
                            y: [0, 42, 14],
                            opacity: [0, 1, 0],
                          }
                        : {
                            x: 0,
                            y: [0, 74],
                            opacity: [0, 1, 1, 0],
                          }
                    }
                    transition={{
                      duration: eisBound ? 1.5 : 1.35,
                      repeat: Infinity,
                      delay: idx * 0.22,
                      ease: 'easeInOut',
                    }}
                  >
                    <circle cx={px} cy={22} r="6.5" fill={eisBound ? '#D97706' : '#4338CA'} stroke="#FFFFFF" strokeWidth="1" />
                    <text x={px} y={25} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
                      Fe
                    </text>
                  </motion.g>
                ))}

                {/* Status Badge inside SVG */}
                <text
                  x="48"
                  y="24"
                  fill={eisBound ? '#B45309' : '#0D9488'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                >
                  {eisBound ? 'BLOCKED INTERFACE (Steric / Electrostatic Barrier)' : 'EASY ELECTRON TRANSFER'}
                </text>
              </svg>
            </div>

            {/* Bottom 56%: Nyquist Plot */}
            <div
              className="flex min-h-0 flex-[56] flex-col justify-between rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-display text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  Nyquist Plot (-Z&apos;&apos; vs Z&apos;)
                </span>
                <span className="font-mono-sci text-[10px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  Rs = 0.15 kΩ · Warburg 45° tail
                </span>
              </div>

              <svg viewBox="0 0 540 186" className="min-h-0 flex-1 w-full" role="img" aria-label="Nyquist impedance plot showing Rct expansion">
                {/* Axes */}
                <line x1="64" y1="14" x2="64" y2="164" stroke="#CBD5E1" strokeWidth="1.4" />
                <line x1="64" y1="164" x2="490" y2="164" stroke="#CBD5E1" strokeWidth="1.4" />

                {/* Subtle grid lines */}
                <line x1="64" y1="88" x2="490" y2="88" stroke="#E2E8F0" strokeDasharray="3 4" />
                <line x1="216" y1="14" x2="216" y2="164" stroke="#E2E8F0" strokeDasharray="3 4" />
                <line x1="368" y1="14" x2="368" y2="164" stroke="#E2E8F0" strokeDasharray="3 4" />

                {/* Ghost Baseline Reference */}
                <path
                  d={NYQUIST_BASELINE}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Smoothly Animated Active Randles Semicircle + Warburg Tail */}
                <path
                  d={eisBound ? NYQUIST_BOUND : NYQUIST_BASELINE}
                  fill="none"
                  stroke={eisBound ? '#0D9488' : '#4338CA'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{
                    transition: 'd 0.65s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.65s ease',
                  }}
                />

                {/* ΔRct Annotation when bound */}
                {eisBound && (
                  <g>
                    <line x1="112" y1="148" x2="314" y2="148" stroke="#0D9488" strokeWidth="1.6" />
                    <polygon points="116,144 109,148 116,152" fill="#0D9488" />
                    <polygon points="310,144 317,148 310,152" fill="#0D9488" />
                    <rect x="176" y="135" width="76" height="17" rx="4" fill="#FFFFFF" />
                    <text x="214" y="147" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                      ΔRct ↑
                    </text>
                  </g>
                )}

                {/* Axis Ticks */}
                {[
                  { label: '0', x: 64 },
                  { label: '1', x: 140 },
                  { label: '2', x: 216 },
                  { label: '3', x: 292 },
                  { label: '4', x: 368 },
                  { label: '5', x: 444 },
                ].map((t) => (
                  <text key={t.label} x={t.x} y="179" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    {t.label}
                  </text>
                ))}
                <text x="506" y="179" textAnchor="end" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  Z&apos; (kΩ)
                </text>
                <text
                  x="24"
                  y="90"
                  textAnchor="middle"
                  transform="rotate(-90 24 90)"
                  fill="#1E1B4B"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  -Z&apos;&apos; (kΩ)
                </text>
              </svg>
            </div>
          </motion.div>
        )}

        {activeTab === 'biofet' && (
          <motion.div
            key="biofet"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Top 48%: p-type BioFET Channel */}
            <div
              className="flex min-h-0 flex-[48] items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.48)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 540 156" className="h-full max-h-[162px] w-full" role="img" aria-label="p-type Nano-BioFET channel modulated by negatively charged target">
                {/* Dielectric Base */}
                <rect x="34" y="120" width="472" height="20" rx="6" fill="#E2E8F0" stroke="#CBD5E1" />
                <text x="270" y="133.5" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
                  SiO₂ / Si BACK-GATE DIELECTRIC
                </text>

                {/* Source & Drain */}
                <rect x="34" y="90" width="66" height="30" rx="5" fill="#F59E0B" opacity="0.9" />
                <text x="67" y="109" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  SOURCE
                </text>
                <rect x="440" y="90" width="66" height="30" rx="5" fill="#F59E0B" opacity="0.9" />
                <text x="473" y="109" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  DRAIN
                </text>

                {/* p-type Channel (clean unobstructed track for h+ carriers) */}
                <rect
                  x="100"
                  y="96"
                  width="340"
                  height="24"
                  fill={fetBound ? 'rgba(13, 148, 136, 0.22)' : 'rgba(67, 56, 202, 0.14)'}
                  stroke={fetBound ? '#0D9488' : '#4338CA'}
                  strokeWidth="1.6"
                />
                <text x="270" y="153" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  p-type channel (Graphene / SiNW)
                </text>

                {/* Aptamers on channel */}
                {[160, 232, 304, 376].map((ax) => (
                  <path
                    key={ax}
                    d={`M ${ax} 96 L ${ax} 80 C ${ax - 6} 72, ${ax + 6} 72, ${ax} 80`}
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ))}

                {/* Negatively Charged Target Molecules docking near channel */}
                <motion.g
                  initial={false}
                  animate={{ opacity: fetBound ? 1 : 0, y: fetBound ? 0 : -14 }}
                  transition={{ duration: 0.35, ease: EASE_SCI }}
                >
                  {[160, 232, 304, 376].map((ax) => (
                    <g key={`neg-${ax}`} transform={`translate(${ax}, 58)`}>
                      <circle r="10" fill="#4338CA" stroke="#FFFFFF" strokeWidth="1.4" />
                      <text y="3.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                        -
                      </text>
                    </g>
                  ))}
                  <text x="270" y="32" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    Negatively charged target (e.g., DNA at pH 7.4) → Accumulates h⁺
                  </text>
                </motion.g>

                {!fetBound && (
                  <text x="270" y="32" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
                    Ambient h⁺ Carrier Flow · Awaiting Charged Target
                  </text>
                )}

                {/* Streaming h+ positive hole carriers (GPU x transform) */}
                {(fetBound ? [0, 0.22, 0.44, 0.66, 0.88, 1.1] : [0, 0.55, 1.1]).map((delay, idx) => (
                  <motion.g
                    key={`hole-${fetBound}-${idx}`}
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: [0, 330], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: fetBound ? 1.1 : 1.9,
                      repeat: Infinity,
                      delay,
                      ease: 'linear',
                    }}
                  >
                    <circle cx={104} cy={idx % 2 === 0 ? 102 : 114} r="5.5" fill={fetBound ? '#0D9488' : '#6366F1'} />
                    <text x={104} y={idx % 2 === 0 ? 104.5 : 116.5} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
                      h⁺
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>

            {/* Bottom 52%: Real-Time Conductance Trace Ids vs Time */}
            <div
              className="flex min-h-0 flex-[52] flex-col justify-between rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-display flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  <Cpu size={13} style={{ color: 'var(--accent-primary)' }} />
                  Real-Time Conductance Trace (Ids vs Time)
                </span>
                <span className="font-mono-sci text-[10px] font-bold" style={{ color: 'var(--accent-secondary)' }}>
                  LABEL-FREE · REAL-TIME GATING
                </span>
              </div>

              <svg viewBox="0 0 540 156" className="min-h-0 flex-1 w-full" role="img" aria-label="BioFET real-time current step-up trace">
                <line x1="60" y1="14" x2="60" y2="132" stroke="#CBD5E1" strokeWidth="1.4" />
                <line x1="60" y1="132" x2="508" y2="132" stroke="#CBD5E1" strokeWidth="1.4" />

                <line x1="60" y1="44" x2="508" y2="44" stroke="#E2E8F0" strokeDasharray="3 4" />
                <line x1="60" y1="98" x2="508" y2="98" stroke="#E2E8F0" strokeDasharray="3 4" />

                <text x="52" y="102" textAnchor="end" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                  12 µA
                </text>
                <text x="52" y="48" textAnchor="end" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  28 µA
                </text>

                {/* Step-up curve */}
                <path
                  d={
                    fetBound
                      ? 'M 64 98 L 210 98 C 232 98, 240 44, 264 44 L 502 44'
                      : 'M 64 98 L 210 98 C 232 98, 240 98, 264 98 L 502 98'
                  }
                  fill="none"
                  stroke={fetBound ? '#0D9488' : '#4338CA'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{
                    transition: 'd 0.55s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.55s ease',
                  }}
                />

                {fetBound && (
                  <text x="380" y="34" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                    TARGET BOUND · Ids = 28.4 µA
                  </text>
                )}

                <text x="284" y="148" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                  TIME (s)
                </text>
              </svg>
            </div>
          </motion.div>
        )}

        {activeTab === 'amp' && (
          <motion.div
            key="amp"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Top 46%: Enzyme Electrode at +0.4 V */}
            <div
              className="flex min-h-0 flex-[46] items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.48)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 540 144" className="h-full max-h-[155px] w-full" role="img" aria-label="Amperometric enzyme electrode poised at +0.4 V">
                <rect x="34" y="108" width="472" height="28" rx="7" fill="#1E1B4B" />
                <text x="270" y="126" textAnchor="middle" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  ENZYME WORKING ELECTRODE (+0.4 V vs Ag/AgCl)
                </text>

                {/* Immobilized Enzyme Layer */}
                {[115, 218, 322, 425].map((ex, i) => (
                  <g key={ex}>
                    <circle cx={ex} cy="90" r="16" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.8" />
                    <text x={ex} y="93" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                      ENZ
                    </text>

                    {/* Active analyte molecules & e- flux proportional to step */}
                    {ampStep > i && (
                      <>
                        <motion.circle
                          cx={ex}
                          cy={32}
                          r="7"
                          fill="#0D9488"
                          stroke="#FFFFFF"
                          strokeWidth="1.2"
                          animate={{ y: [0, 36, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                        />
                        <motion.circle
                          cx={ex}
                          cy={96}
                          r="4"
                          fill="#F59E0B"
                          animate={{ y: [0, 22], opacity: [1, 0] }}
                          transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.15, ease: 'linear' }}
                        />
                      </>
                    )}
                  </g>
                ))}

                <text x="270" y="22" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  {ampStep === 0
                    ? '0 mM ANALYTE · BACKGROUND CURRENT ONLY'
                    : `${currentAmp.mM} mM ANALYTE · PROPORTIONAL REDOX FLUX (I ∝ [Analyte])`}
                </text>
              </svg>
            </div>

            {/* Bottom 54%: Chronoamperometry Staircase */}
            <div
              className="flex min-h-0 flex-[54] flex-col justify-between rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-display flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  <Activity size={13} style={{ color: 'var(--accent-secondary)' }} />
                  Chronoamperometry Staircase (I vs Time)
                </span>
                <span className="font-mono-sci flex items-center gap-1 text-[10px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                  <Zap size={11} />
                  LINEAR RESPONSE: I ∝ [Analyte]
                </span>
              </div>

              <svg viewBox="0 0 540 160" className="min-h-0 flex-1 w-full" role="img" aria-label="Chronoamperometry staircase plot from 0 to 10 mM">
                <line x1="56" y1="14" x2="56" y2="144" stroke="#CBD5E1" strokeWidth="1.4" />
                <line x1="56" y1="144" x2="508" y2="144" stroke="#CBD5E1" strokeWidth="1.4" />

                {[28, 80, 116].map((gy) => (
                  <line key={gy} x1="56" y1={gy} x2="508" y2={gy} stroke="#E2E8F0" strokeDasharray="3 4" />
                ))}

                {/* Y Ticks */}
                <text x="48" y="146" textAnchor="end" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9">0.5</text>
                <text x="48" y="119" textAnchor="end" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9">8.2</text>
                <text x="48" y="83" textAnchor="end" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9">19.8</text>
                <text x="48" y="32" textAnchor="end" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">39.1 µA</text>

                {/* Active Staircase */}
                <motion.path
                  key={`amp-path-${ampStep}`}
                  d={AMP_PATHS[ampStep]}
                  fill="none"
                  stroke={ampStep > 0 ? '#0D9488' : '#4338CA'}
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.25 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: EASE_SCI }}
                />

                {/* Step labels */}
                {ampStep >= 1 && (
                  <text x="215" y="109" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">2 mM</text>
                )}
                {ampStep >= 2 && (
                  <text x="325" y="73" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">5 mM</text>
                )}
                {ampStep >= 3 && (
                  <text x="438" y="21" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">10 mM (39.1 µA)</text>
                )}

                <text x="284" y="156" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9">
                  TIME (INJECTION STEPS)
                </text>
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
