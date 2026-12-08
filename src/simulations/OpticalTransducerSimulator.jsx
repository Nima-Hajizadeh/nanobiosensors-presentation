import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Plus, RotateCcw, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

// Matching cubic-bezier command structures for smooth 60fps SPR angle shift (68.2° -> 69.8°)
const SPR_BASELINE_CURVE =
  'M 58 34 C 125 35, 178 44, 206 102 C 218 128, 226 142, 234 142 C 242 142, 250 128, 262 102 C 290 44, 360 35, 498 34';
const SPR_BOUND_CURVE =
  'M 58 34 C 155 34, 245 42, 294 102 C 306 128, 314 142, 322 142 C 330 142, 338 128, 350 102 C 378 44, 430 35, 498 34';

// Matching 21-point polyline paths for smooth Raman fingerprint peak eruption (1004, 1340, 1610 cm⁻¹)
const RAMAN_NOISE_PATH =
  'M 56 138 L 96 136 L 138 139 L 184 137 L 198 138 L 205.5 135 L 213 138 L 248 137 L 288 139 L 321 137 L 329.8 135 L 338 138 L 376 136 L 418 138 L 422 137 L 429.7 134 L 437 138 L 468 137 L 500 138';
const SERS_FINGERPRINT_PATH =
  'M 56 138 L 96 137 L 138 138 L 184 136 L 198 128 L 205.5 34 L 213 128 L 248 137 L 288 136 L 321 126 L 329.8 48 L 338 127 L 376 137 L 418 136 L 422 126 L 429.7 26 L 437 127 L 468 137 L 500 138';

const SPR_TICKS = [
  { label: '65°', x: 58 },
  { label: '67°', x: 168 },
  { label: '68.2°', x: 234, peak: 'base' },
  { label: '69.8°', x: 322, peak: 'bound' },
  { label: '71°', x: 388 },
  { label: '73°', x: 498 },
];

const RAMAN_TICKS = [
  { label: '600', x: 56 },
  { label: '900', x: 167 },
  { label: '1200', x: 278 },
  { label: '1500', x: 389 },
  { label: '1800 cm⁻¹', x: 500 },
];

export default function OpticalTransducerSimulator() {
  const [activeTab, setActiveTab] = useState('spr'); // 'spr' | 'sers'
  const [sprBound, setSprBound] = useState(false);
  const [sersActive, setSersActive] = useState(false);

  return (
    <GlassCard className="flex flex-col justify-between gap-2 p-4 lg:h-full lg:min-h-0">
      {/* Top 2-Tab Segmented Switcher */}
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
            setActiveTab('spr');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'spr' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'spr' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow: activeTab === 'spr' ? '0 2px 8px -2px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          SPR · Label-Free Angle Shift
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveTab('sers');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'sers' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'sers' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow: activeTab === 'sers' ? '0 2px 8px -2px rgba(13, 148, 136, 0.18)' : 'none',
          }}
        >
          SERS · Raman Hotspot Fingerprint
        </button>
      </div>

      {/* Action Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        {activeTab === 'spr' ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSprBound((v) => !v);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
              style={{
                backgroundColor: sprBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            >
              {sprBound ? <RotateCcw size={13} /> : <Plus size={13} />}
              {sprBound ? 'Reset Buffer Baseline' : 'Bind Target Biomarker'}
            </button>
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: sprBound ? 'rgba(13, 148, 136, 0.11)' : 'var(--bg-elevated)',
                color: sprBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                border: sprBound
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              {sprBound ? 'θ_SPR = 69.8° (Δθ = +1.6° · Δn > 0)' : 'θ_SPR = 68.2° · Buffer Baseline'}
            </span>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSersActive((v) => !v);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
              style={{
                backgroundColor: sersActive ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            >
              {sersActive ? <RotateCcw size={13} /> : <Sparkles size={13} />}
              {sersActive ? 'Normal Raman (Flat Surface)' : 'Activate Au/Ag Nanogap Hotspot'}
            </button>
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: sersActive ? 'rgba(13, 148, 136, 0.11)' : 'var(--danger-soft)',
                color: sersActive ? 'var(--accent-secondary)' : '#B45309',
                border: sersActive
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid rgba(217, 119, 6, 0.38)',
              }}
            >
              {sersActive ? 'EF: 10⁸–10¹²× · |E|⁴ HOTSPOT' : 'EF: 1× · SIGNAL BURIED IN NOISE'}
            </span>
          </>
        )}
      </div>

      {/* Tab Stage */}
      <AnimatePresence mode="wait">
        {activeTab === 'spr' ? (
          <motion.div
            key="spr"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Top 48%: Kretschmann Prism + 50 nm Au Film + Photodetector */}
            <div
              className="flex min-h-0 flex-[48] items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.48)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 540 162" className="h-full max-h-[158px] w-full" role="img" aria-label="SPR Kretschmann optical prism and 50 nm gold film">
                <defs>
                  <linearGradient id="prismGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#C7D2FE" stopOpacity="0.52" />
                  </linearGradient>
                  <linearGradient id="auFilmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="50%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                </defs>

                {/* Microfluidic Flow Channel below Au film */}
                <rect x="96" y="109" width="348" height="44" rx="8" fill="rgba(255, 255, 255, 0.78)" stroke="#C7D2FE" strokeWidth="1.2" />
                <text x="270" y="146" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
                  MICROFLUIDIC FLOW CHANNEL
                </text>

                {/* 50 nm Au Film */}
                <rect x="116" y="100" width="308" height="9" rx="2" fill="url(#auFilmGrad)" />
                <text x="108" y="108" textAnchor="end" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  50 nm Au Film
                </text>

                {/* Kretschmann Optical Prism */}
                <polygon
                  points="140,100 270,18 400,100"
                  fill="url(#prismGlass)"
                  stroke="#6366F1"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <text x="270" y="64" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  KRETSCHMANN PRISM
                </text>

                {/* Incident Polarized Laser Beam */}
                <line x1="94" y1="22" x2="270" y2="100" stroke="#DC2626" strokeWidth="2.4" />
                <motion.circle
                  cx="94"
                  cy="22"
                  r="3.5"
                  fill="#FCA5A5"
                  animate={{ x: [0, 176], y: [0, 78], opacity: [1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
                <text x="86" y="18" textAnchor="end" fill="#B91C1C" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  p-Polarized Laser
                </text>

                {/* Evanescent Plasmon Wave along Au interface */}
                <motion.line
                  x1="210"
                  y1="104"
                  x2="330"
                  y2="104"
                  stroke="#0D9488"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  animate={{ opacity: [0.35, 0.95, 0.35] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Reflected Beam to Photodetector Array */}
                <line x1="270" y1="100" x2="446" y2="22" stroke="#DC2626" strokeWidth="2.2" opacity="0.82" />
                <rect x="434" y="14" width="68" height="32" rx="6" fill="#1E1B4B" />
                <text x="468" y="28" textAnchor="middle" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  DETECTOR
                </text>
                {/* Dark resonance dip bar sliding inside Photodetector */}
                <rect x="442" y="34" width="52" height="5" rx="2" fill="#475569" />
                <motion.rect
                  x="454"
                  y="33"
                  width="10"
                  height="7"
                  rx="2"
                  fill={sprBound ? '#2DD4BF' : '#F87171'}
                  initial={false}
                  animate={{ x: sprBound ? 18 : 0 }}
                  transition={{ duration: 0.55, ease: EASE_SCI }}
                />

                {/* Receptors under Au Film */}
                {[210, 250, 290, 330].map((rx) => (
                  <g key={rx}>
                    <line x1={rx} y1="109" x2={rx} y2="119" stroke="#4338CA" strokeWidth="1.6" />
                    {sprBound && (
                      <motion.circle
                        cx={rx}
                        cy="125"
                        r="5.5"
                        fill="#0D9488"
                        stroke="#FFFFFF"
                        strokeWidth="1"
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: `${rx}px 125px` }}
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>

            {/* Bottom 52%: Reflectivity vs Incidence Angle (65°–73°) */}
            <div
              className="flex min-h-0 flex-[52] flex-col justify-between rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-display flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  <Eye size={13} style={{ color: 'var(--accent-primary)' }} />
                  Reflectivity vs. Incidence Angle (65°–73°)
                </span>
                <span className="font-mono-sci text-[10px] font-bold" style={{ color: 'var(--accent-secondary)' }}>
                  {sprBound ? 'Δθ = +1.6° · REAL-TIME KINETICS' : 'REAL-TIME KINETICS'}
                </span>
              </div>

              <svg viewBox="0 0 540 164" className="min-h-0 flex-1 w-full" role="img" aria-label="SPR reflectivity dip shifting from 68.2 to 69.8 degrees">
                <line x1="56" y1="16" x2="56" y2="144" stroke="#CBD5E1" strokeWidth="1.4" />
                <line x1="56" y1="144" x2="508" y2="144" stroke="#CBD5E1" strokeWidth="1.4" />

                {/* Ghost Baseline Reference Curve (68.2°) */}
                <path
                  d={SPR_BASELINE_CURVE}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Sliding Vertical θ_SPR Marker */}
                <motion.g
                  initial={false}
                  animate={{ x: sprBound ? 322 : 234 }}
                  transition={{ duration: 0.6, ease: EASE_SCI }}
                >
                  <line x1="0" y1="20" x2="0" y2="144" stroke={sprBound ? '#0D9488' : '#4338CA'} strokeWidth="1.4" strokeDasharray="3 3" />
                </motion.g>

                {/* Active Animated SPR Curve */}
                <path
                  d={sprBound ? SPR_BOUND_CURVE : SPR_BASELINE_CURVE}
                  fill="none"
                  stroke={sprBound ? '#0D9488' : '#4338CA'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{
                    transition: 'd 0.6s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.6s ease',
                  }}
                />

                {/* Shift Annotation */}
                {sprBound && (
                  <g>
                    <line x1="238" y1="120" x2="318" y2="120" stroke="#0D9488" strokeWidth="1.6" />
                    <polygon points="314,116 321,120 314,124" fill="#0D9488" />
                    <text x="278" y="112" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                      +1.6°
                    </text>
                  </g>
                )}

                {/* Angle Ticks */}
                {SPR_TICKS.map((t) => {
                  const highlight =
                    (t.peak === 'base' && !sprBound) || (t.peak === 'bound' && sprBound);
                  return (
                    <text
                      key={t.label}
                      x={t.x}
                      y="158"
                      textAnchor="middle"
                      fill={highlight ? (sprBound ? '#0D9488' : '#4338CA') : '#4B5563'}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      fontWeight={highlight ? '700' : '500'}
                    >
                      {t.label}
                    </text>
                  );
                })}

                <text
                  x="22"
                  y="80"
                  textAnchor="middle"
                  transform="rotate(-90 22 80)"
                  fill="#1E1B4B"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fontWeight="700"
                >
                  REFLECTIVITY
                </text>
              </svg>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="sers"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Top 46%: 785 nm Laser + ~2 nm Nanogap Hotspot */}
            <div
              className="flex min-h-0 flex-[46] items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.48)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 540 150" className="h-full max-h-[156px] w-full" role="img" aria-label="SERS Au/Ag nanogap electromagnetic hotspot">
                <defs>
                  <radialGradient id="sersGold" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="55%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </radialGradient>
                  <radialGradient id="hotspotGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.65" />
                    <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Flat Substrate */}
                <rect x="64" y="120" width="412" height="22" rx="6" fill="#CBD5E1" />
                <text x="270" y="135" textAnchor="middle" fill="#1E293B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  {sersActive ? 'Au / Ag NANOGAP SERS SUBSTRATE (~2 nm GAP)' : 'FLAT BARE SUBSTRATE (NO HOTSPOT)'}
                </text>

                {/* 785 nm Excitation Laser descending */}
                <line x1="270" y1="10" x2="270" y2="82" stroke="#BE123C" strokeWidth="2.4" strokeDasharray="5 3" />
                <polygon points="265,78 270,86 275,78" fill="#BE123C" />
                <text x="284" y="24" fill="#BE123C" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                  785 nm NIR Laser
                </text>

                {/* Intense Electromagnetic Hotspot Glow when Active */}
                {sersActive && (
                  <motion.circle
                    cx="270"
                    cy="94"
                    r="42"
                    fill="url(#hotspotGlow)"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                {/* Left & Right Au/Ag Nanoparticles converging into 2 nm nanogap */}
                <motion.g
                  initial={false}
                  animate={{ x: sersActive ? 0 : -85, opacity: sersActive ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE_SCI }}
                >
                  <circle cx="232" cy="94" r="26" fill="url(#sersGold)" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="232" y="97" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    AuNP
                  </text>
                </motion.g>

                <motion.g
                  initial={false}
                  animate={{ x: sersActive ? 0 : 85, opacity: sersActive ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE_SCI }}
                >
                  <circle cx="308" cy="94" r="26" fill="url(#sersGold)" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="308" y="97" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    AuNP
                  </text>
                </motion.g>

                {/* Target Molecule inside Hotspot / on Surface */}
                <circle
                  cx="270"
                  cy={sersActive ? 94 : 108}
                  r="8"
                  fill="#0D9488"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />

                {/* Label positioned cleanly left of the 785 nm laser line */}
                <text
                  x="252"
                  y="44"
                  textAnchor="end"
                  fill={sersActive ? '#0D9488' : '#B45309'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  {sersActive ? '|E|⁴ LOCAL FIELD AMPLIFICATION' : 'WEAK RAMAN SCATTERING (1×)'}
                </text>
              </svg>
            </div>

            {/* Bottom 54%: Raman Shift Spectrum 600–1800 cm⁻¹ */}
            <div
              className="flex min-h-0 flex-[54] flex-col justify-between rounded-xl p-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-display text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  Raman Shift Spectrum (600–1800 cm⁻¹)
                </span>
                <span
                  className="font-mono-sci text-[10px] font-bold"
                  style={{ color: sersActive ? 'var(--accent-secondary)' : '#B45309' }}
                >
                  {sersActive ? 'UNIQUE MOLECULAR FINGERPRINT' : 'NOISE FLOOR'}
                </span>
              </div>

              <svg viewBox="0 0 540 162" className="min-h-0 flex-1 w-full" role="img" aria-label="Raman shift spectrum showing fingerprint peaks at 1004, 1340, and 1610 cm-1">
                <line x1="56" y1="14" x2="56" y2="140" stroke="#CBD5E1" strokeWidth="1.4" />
                <line x1="56" y1="140" x2="508" y2="140" stroke="#CBD5E1" strokeWidth="1.4" />

                {/* Active Raman Curve */}
                <path
                  d={sersActive ? SERS_FINGERPRINT_PATH : RAMAN_NOISE_PATH}
                  fill="none"
                  stroke={sersActive ? '#0D9488' : '#94A3B8'}
                  strokeWidth={sersActive ? '2.8' : '2'}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{
                    transition: 'd 0.6s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s ease',
                  }}
                />

                {/* Peak Labels when SERS Active */}
                {sersActive && (
                  <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#0D9488">
                    <text x="205.5" y="25" textAnchor="middle">1004 cm⁻¹</text>
                    <text x="329.8" y="39" textAnchor="middle">1340 cm⁻¹</text>
                    <text x="429.7" y="18" textAnchor="middle">1610 cm⁻¹</text>
                  </g>
                )}

                {RAMAN_TICKS.map((t) => (
                  <text key={t.label} x={t.x} y="155" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9">
                    {t.label}
                  </text>
                ))}

                <text
                  x="22"
                  y="78"
                  textAnchor="middle"
                  transform="rotate(-90 22 78)"
                  fill="#1E1B4B"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fontWeight="700"
                >
                  INTENSITY
                </text>
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
