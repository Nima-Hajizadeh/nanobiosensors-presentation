import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Radio, Target } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const SIZE_PRESETS = [
  { size: 2.2, label: '2.2 nm Blue' },
  { size: 3.5, label: '3.5 nm Green' },
  { size: 5.2, label: '5.2 nm Amber' },
  { size: 7.2, label: '7.2 nm Red' },
];

// Piecewise-linear physics mapping matching exact preset wavelengths
function computeQdPhysics(sizeNm) {
  const pts = [
    { s: 2.0, l: 451, h: 226 },
    { s: 2.2, l: 460, h: 222 },
    { s: 3.5, l: 520, h: 156 },
    { s: 5.2, l: 580, h: 35 },
    { s: 7.2, l: 645, h: 2 },
    { s: 8.0, l: 670, h: 356 },
  ];

  let lambda = 520;
  let hue = 156;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    if (sizeNm >= a.s && sizeNm <= b.s) {
      const f = (sizeNm - a.s) / (b.s - a.s);
      lambda = Math.round(a.l + f * (b.l - a.l));
      // Smooth hue interpolation
      let hDiff = b.h - a.h;
      if (hDiff > 180) hDiff -= 360;
      if (hDiff < -180) hDiff += 360;
      hue = (a.h + f * hDiff + 360) % 360;
      break;
    }
  }

  const bandgap = (1240 / lambda).toFixed(2);
  const color = `hsl(${Math.round(hue)}, 82%, 44%)`;
  const softGlow = `hsla(${Math.round(hue)}, 86%, 52%, 0.24)`;

  // Normalized scale 0..1 across 2.0..8.0 nm
  const norm = (sizeNm - 2.0) / 6.0;
  const crystalScale = 0.62 + norm * 0.66; // 0.62 -> 1.28
  const bandShiftPx = norm * 20; // CB moves down & VB moves up as crystal grows (leaves room for Eg pill)

  // Spectrum X coordinate across 350..700 nm mapped to x=48..524
  const specX = 48 + ((lambda - 350) / 350) * (524 - 48);

  return { lambda, bandgap, color, softGlow, crystalScale, bandShiftPx, specX };
}

const SPECTRUM_AXIS = [350, 400, 450, 500, 550, 600, 650, 700];

export default function QuantumDotSimulator() {
  const [activeTab, setActiveTab] = useState('confinement'); // 'confinement' | 'fret'
  const [sizeNm, setSizeNm] = useState(3.5);
  const [targetBound, setTargetBound] = useState(false);

  const qd = computeQdPhysics(sizeNm);

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top Segmented Mode Switcher */}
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
            setActiveTab('confinement');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'confinement' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'confinement' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow:
              activeTab === 'confinement' ? '0 2px 8px -2px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          Quantum Confinement · Size Tuner
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setActiveTab('fret');
          }}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: activeTab === 'fret' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'fret' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow:
              activeTab === 'fret' ? '0 2px 8px -2px rgba(13, 148, 136, 0.18)' : 'none',
          }}
        >
          FRET · Distance-Gated Assay
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'confinement' ? (
          <motion.div
            key="tab-confinement"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Slider + 4 Quick Preset Pills */}
            <div className="flex shrink-0 flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <span className="font-mono-sci shrink-0 text-[10.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  2.0 nm
                </span>
                <input
                  type="range"
                  min="2.0"
                  max="8.0"
                  step="0.1"
                  value={sizeNm}
                  aria-label="Quantum dot diameter in nanometers"
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) => setSizeNm(parseFloat(e.target.value))}
                  className="h-2 flex-1 cursor-pointer accent-[#4338CA]"
                />
                <span className="font-mono-sci shrink-0 text-[10.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  8.0 nm
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {SIZE_PRESETS.map((preset) => {
                  const isMatch = Math.abs(sizeNm - preset.size) < 0.08;
                  return (
                    <button
                      key={preset.size}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSizeNm(preset.size);
                      }}
                      className="font-mono-sci cursor-pointer rounded-lg px-2 py-1 text-[10px] font-semibold transition-all"
                      style={{
                        backgroundColor: isMatch ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                        color: isMatch ? '#FFFFFF' : 'var(--text-primary)',
                        border: isMatch
                          ? '1px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Physics Stage: 55% Nanocrystal SVG + 45% Bandgap Diagram */}
            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[55fr_45fr] lg:min-h-0">
              {/* Left: Core/Shell Nanocrystal */}
              <div
                className="flex min-h-0 flex-col items-center justify-between rounded-xl p-2"
                style={{
                  backgroundColor: 'rgba(238, 242, 255, 0.45)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex w-full items-center justify-between px-1">
                  <span className="font-mono-sci text-[9.5px] font-semibold uppercase" style={{ color: 'var(--text-secondary)' }}>
                    Core / ZnS Shell
                  </span>
                  <span className="font-mono-sci text-[10px] font-bold" style={{ color: qd.color }}>
                    {sizeNm.toFixed(1)} nm
                  </span>
                </div>

                <div className="flex min-h-0 w-full flex-1 items-center justify-center">
                  <svg viewBox="0 0 240 164" className="h-full max-h-[210px] w-full" role="img" aria-label="Size-tunable quantum dot nanocrystal">
                    {/* Outer glowing halo & crystal scaled via GPU scale transform */}
                    <motion.g
                      style={{ transformOrigin: '120px 82px' }}
                      animate={{ scale: qd.crystalScale }}
                      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                    >
                      <circle cx="120" cy="82" r="56" fill={qd.softGlow} />
                      <motion.circle
                        cx="120"
                        cy="82"
                        r="44"
                        fill="none"
                        stroke={qd.color}
                        strokeOpacity="0.38"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        style={{ transformOrigin: '120px 82px' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                      />
                      {/* ZnS Passivating Shell */}
                      <circle
                        cx="120"
                        cy="82"
                        r="33"
                        fill="#FFFFFF"
                        fillOpacity="0.55"
                        stroke={qd.color}
                        strokeOpacity="0.55"
                        strokeWidth="1.5"
                      />
                      {/* Semiconductor Core */}
                      <circle
                        cx="120"
                        cy="82"
                        r="25"
                        fill={qd.color}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      {/* Subtle specular sheen */}
                      <ellipse cx="111" cy="72" rx="8" ry="5" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 111 72)" />
                    </motion.g>

                    {/* Emitted photon wave indicators */}
                    <g stroke={qd.color} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.72">
                      <path d="M 184 62 Q 192 54, 200 62 T 216 62" />
                      <polygon points="216,58 223,62 216,66" fill={qd.color} stroke="none" />
                      <path d="M 184 102 Q 192 94, 200 102 T 216 102" />
                      <polygon points="216,98 223,102 216,106" fill={qd.color} stroke="none" />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Right: Animated Bandgap Diagram + Readouts */}
              <div
                className="flex min-h-0 flex-col justify-between rounded-xl p-2.5"
                style={{
                  backgroundColor: 'rgba(238, 242, 255, 0.45)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span className="font-mono-sci text-[9.5px] font-semibold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Bandgap Energy (Eg)
                </span>

                <div className="flex min-h-0 flex-1 items-center justify-center">
                  <svg viewBox="0 0 190 116" className="h-full max-h-[140px] w-full" role="img" aria-label="Quantum dot conduction and valence bandgap diagram">
                    {/* Conduction Band (moves down as size grows) */}
                    <motion.g
                      initial={false}
                      animate={{ y: qd.bandShiftPx }}
                      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                    >
                      <rect x="24" y="8" width="142" height="12" rx="4" fill="#4338CA" opacity="0.85" />
                      <text x="95" y="17" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                        CONDUCTION BAND (CB)
                      </text>
                    </motion.g>

                    {/* Valence Band (moves up as size grows) */}
                    <motion.g
                      initial={false}
                      animate={{ y: -qd.bandShiftPx }}
                      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                    >
                      <rect x="24" y="96" width="142" height="12" rx="4" fill="#1E1B4B" opacity="0.85" />
                      <text x="95" y="105" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                        VALENCE BAND (VB)
                      </text>
                    </motion.g>

                    {/* Center Eg Photon Indicator */}
                    <line x1="95" y1="30" x2="95" y2="86" stroke={qd.color} strokeWidth="2" strokeDasharray="3 3" />
                    <rect x="64" y="49" width="62" height="18" rx="5" fill="#FFFFFF" stroke={qd.color} strokeWidth="1.2" />
                    <text x="95" y="61" textAnchor="middle" fill={qd.color} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                      Eg {qd.bandgap} eV
                    </text>
                  </svg>
                </div>

                {/* 3 Crisp Mono Readouts */}
                <div className="grid grid-cols-3 gap-1">
                  <div className="rounded-lg bg-white/85 px-1.5 py-1 text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                    <div className="text-[8.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>DIAMETER</div>
                    <div className="font-mono-sci text-[10.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
                      {sizeNm.toFixed(1)} nm
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/85 px-1.5 py-1 text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                    <div className="text-[8.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>EMISSION λ</div>
                    <div className="font-mono-sci text-[10.5px] font-bold" style={{ color: qd.color }}>
                      {qd.lambda} nm
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/85 px-1.5 py-1 text-center" style={{ border: '1px solid var(--border-subtle)' }}>
                    <div className="text-[8.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>BANDGAP Eg</div>
                    <div className="font-mono-sci text-[10.5px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {qd.bandgap} eV
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Mini Spectrum Strip (350-700 nm) */}
            <div
              className="shrink-0 rounded-xl px-3 py-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  Single-UV Multiplexed Emission (FWHM ~28 nm)
                </span>
                <span className="font-mono-sci text-[10px] font-bold" style={{ color: qd.color }}>
                  λ_em = {qd.lambda} nm
                </span>
              </div>

              <svg viewBox="0 0 560 92" className="mt-1 h-[76px] w-full" role="img" aria-label="QD UV excitation and narrow tunable emission spectrum">
                <defs>
                  <clipPath id="specClip">
                    <rect x="44" y="6" width="484" height="66" />
                  </clipPath>
                </defs>

                {/* Axes */}
                <line x1="44" y1="72" x2="528" y2="72" stroke="#CBD5E1" strokeWidth="1.2" />

                {/* Fixed Broad UV Excitation Band (~365 nm) */}
                <path
                  d="M 46 71 C 54 66, 62 30, 82 28 C 102 26, 122 66, 148 71"
                  fill="rgba(67, 56, 202, 0.10)"
                  stroke="#6366F1"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <text x="92" y="21" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
                  UV Exc. 365 nm
                </text>

                {/* Gliding Narrow Gaussian Emission Peak (GPU x transform) */}
                <g clipPath="url(#specClip)">
                  <motion.g
                    initial={false}
                    animate={{ x: qd.specX }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  >
                    <path
                      d="M -30 71 C -15 70, -10 14, 0 14 C 10 14, 15 70, 30 71 Z"
                      fill={qd.softGlow}
                      stroke={qd.color}
                      strokeWidth="2.4"
                    />
                    <line x1="0" y1="14" x2="0" y2="72" stroke={qd.color} strokeWidth="1.2" strokeDasharray="3 3" />
                  </motion.g>
                </g>

                {/* Axis Ticks */}
                {SPECTRUM_AXIS.map((wl) => {
                  const tx = 48 + ((wl - 350) / 350) * (524 - 48);
                  return (
                    <text
                      key={wl}
                      x={tx}
                      y="86"
                      textAnchor="middle"
                      fill="#4B5563"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                    >
                      {wl}
                    </text>
                  );
                })}
              </svg>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-fret"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* FRET Toggle & Live Efficiency Pill */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTargetBound((prev) => !prev);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
                style={{
                  backgroundColor: targetBound ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                  boxShadow: '0 4px 14px -4px rgba(67, 56, 202, 0.3)',
                }}
              >
                <Target size={14} />
                {targetBound
                  ? 'Target Bound (r = 12 nm · Reset)'
                  : '+ Add Target (r = 12 nm · Turn ON)'}
              </button>

              <span
                className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-semibold transition-colors duration-300"
                style={{
                  backgroundColor: targetBound ? 'rgba(13, 148, 136, 0.12)' : 'var(--danger-soft)',
                  border: targetBound
                    ? '1px solid rgba(13, 148, 136, 0.42)'
                    : '1px solid rgba(217, 119, 6, 0.42)',
                  color: targetBound ? 'var(--accent-secondary)' : '#B45309',
                }}
              >
                <Radio size={12} />
                {targetBound
                  ? 'FRET EFF: ~0.9% (< 1%) · SIGNAL: ON'
                  : 'FRET EFF: ~94% · FLUORESCENCE: OFF'}
              </span>
            </div>

            {/* FRET Animated Distance-Gated SVG */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 560 220" className="h-full max-h-[260px] w-full" role="img" aria-label="FRET distance-gated donor QD and quencher assay">
                <defs>
                  <radialGradient id="quencherGrad" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="65%" stopColor="#1E1B4B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </radialGradient>
                  <radialGradient id="qdGreenCore" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#A7F3D0" />
                    <stop offset="55%" stopColor="#0D9488" />
                    <stop offset="100%" stopColor="#065F46" />
                  </radialGradient>
                </defs>

                {/* Distance Ruler Track */}
                <line x1="120" y1="176" x2={targetBound ? 415 : 210} y2="176" stroke="#4338CA" strokeWidth="1.5" strokeDasharray="3 3" />
                <text
                  x={targetBound ? 268 : 165}
                  y="194"
                  textAnchor="middle"
                  fill="#4338CA"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {targetBound ? 'r = 12.0 nm (r > R₀)' : 'r = 3.5 nm (r < R₀)'}
                </text>

                {/* Aptamer / Hairpin Tether */}
                <motion.path
                  initial={false}
                  animate={{
                    d: targetBound
                      ? 'M 148 110 L 280 110 L 385 110'
                      : 'M 148 110 Q 176 74, 188 110',
                  }}
                  transition={{ duration: 0.55, ease: EASE_SCI }}
                  fill="none"
                  stroke="#4338CA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Bound Target Biomarker sitting on opened probe */}
                <motion.g
                  initial={false}
                  animate={{
                    opacity: targetBound ? 1 : 0,
                    scale: targetBound ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.35, delay: targetBound ? 0.15 : 0 }}
                  style={{ transformOrigin: '280px 110px' }}
                >
                  <rect x="252" y="99" width="56" height="22" rx="11" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.8" />
                  <text x="280" y="113" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                    TARGET
                  </text>
                </motion.g>

                {/* Acceptor Quencher (Fixed Left) */}
                <g>
                  <circle cx="118" cy="110" r="32" fill="url(#quencherGrad)" stroke="#CBD5E1" strokeWidth="2" />
                  <text x="118" y="107" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    <tspan x="118" dy="0">AuNP / GO</tspan>
                    <tspan x="118" dy="12">Quencher</tspan>
                  </text>
                </g>

                {/* Non-radiative FRET Energy Transfer Waves when Quenched */}
                {!targetBound && (
                  <g>
                    {[0, 0.45].map((delay, idx) => (
                      <motion.circle
                        key={`fret-wave-${idx}`}
                        cx="188"
                        cy="110"
                        r="10"
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="1.8"
                        strokeDasharray="3 3"
                        initial={{ x: 0, opacity: 0.9 }}
                        animate={{ x: [0, -56], opacity: [0.9, 0] }}
                        transition={{ duration: 1.0, repeat: Infinity, delay, ease: 'easeOut' }}
                      />
                    ))}
                    <text x="165" y="58" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                      Non-Radiative Transfer
                    </text>
                  </g>
                )}

                {/* Donor QD (Translates via GPU x transform from x=210 to x=415) */}
                <motion.g
                  initial={false}
                  animate={{ x: targetBound ? 205 : 0 }}
                  transition={{ duration: 0.55, ease: EASE_SCI }}
                >
                  {/* UV Excitation arrow entering from top */}
                  <line x1="210" y1="24" x2="210" y2="66" stroke="#6366F1" strokeWidth="1.8" strokeDasharray="3 2" />
                  <polygon points="205,64 210,72 215,64" fill="#6366F1" />
                  <text x="210" y="16" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                    UV 365 nm
                  </text>

                  {/* Bright Green Luminescence Halos when Target Bound (GPU scale + opacity) */}
                  {targetBound && (
                    <>
                      <motion.circle
                        cx="210"
                        cy="110"
                        r="34"
                        fill="rgba(13, 148, 136, 0.25)"
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        animate={{ scale: [0.95, 1.38, 0.95], opacity: [0.7, 0.15, 0.7] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <text x="210" y="156" textAnchor="middle" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                        525 nm EMISSION ON
                      </text>
                    </>
                  )}

                  {/* Donor QD Sphere */}
                  <circle
                    cx="210"
                    cy="110"
                    r="26"
                    fill="url(#qdGreenCore)"
                    opacity={targetBound ? 1 : 0.62}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text x="210" y="107" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    <tspan x="210" dy="0">Donor</tspan>
                    <tspan x="210" dy="12">QD</tspan>
                  </text>
                </motion.g>
              </svg>
            </div>

            {/* FRET Formula Strip */}
            <div
              className="flex shrink-0 items-center justify-between rounded-xl px-3.5 py-2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <span className="font-mono-sci flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                <Sparkles size={13} style={{ color: 'var(--accent-secondary)' }} />
                E = 1 / [1 + (r / R₀)⁶]
              </span>
              <span className="font-mono-sci text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Förster Radius: R₀ ≈ 5.5 nm
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
