import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Syringe, Activity, CheckCircle2, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const BIORECEPTORS = [
  {
    id: 'enzymes',
    label: 'Enzymes',
    badge: null,
    stat1: 'Catalytic Turnover: High',
    stat2: 'Size: ~5–8 nm',
    stat3: 'Trade-off: pH/Thermal sensitivity',
  },
  {
    id: 'antibodies',
    label: 'Antibodies',
    badge: null,
    stat1: 'Specificity: Ultra-High',
    stat2: 'Size: ~10–15 nm',
    stat3: 'Trade-off: Costly, bulky for BioFET',
  },
  {
    id: 'aptamers',
    label: 'Aptamers',
    badge: 'NANO-FAVORITE',
    stat1: 'Synthetic DNA/RNA',
    stat2: 'Size: ~2 nm',
    stat3: 'Advantage: High stability & compact BioFET fit',
  },
];

const TARGET_LANES = [
  { id: 't1', startY: 112, dockY: 96, delay: 0.05 },
  { id: 't2', startY: 146, dockY: 145, delay: 0.16 },
  { id: 't3', startY: 180, dockY: 194, delay: 0.27 },
];

const INTERFERENT_LANES = [
  { id: 'i1', startY: 92, deflectY: 42, delay: 0.08 },
  { id: 'i2', startY: 164, deflectY: 236, delay: 0.2 },
  { id: 'i3', startY: 198, deflectY: 248, delay: 0.3 },
];

function TargetShape({ type, fill = 'url(#targetSphere)' }) {
  if (type === 'enzymes') {
    // Exact 16 : 6.5 wedge key with tip at (0,0) matching enzyme notch apex at x=445
    return (
      <polygon
        points="-16,-6.2 0,0 -16,6.2 -12.5,0"
        fill={fill}
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    );
  }
  if (type === 'antibodies') {
    // Complementary kite/diamond antigen with tip at (0,0) seated flush inside Y-cleft (445)
    return (
      <polygon
        points="-15,0 -8,-6.0 0,0 -8,6.0"
        fill={fill}
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    );
  }
  // Aptamer complementary spherical biomarker centered cleanly inside C-hairpin pocket
  return (
    <circle
      cx="0"
      cy="0"
      r="7.5"
      fill={fill}
      stroke="#FFFFFF"
      strokeWidth="1.2"
    />
  );
}

function InterferentShape({ variant = 0 }) {
  if (variant % 2 === 0) {
    // Bulky square mismatch
    return (
      <rect
        x="-6.5"
        y="-6.5"
        width="13"
        height="13"
        rx="2"
        fill="#64748B"
        stroke="#FFFFFF"
        strokeWidth="1.1"
      />
    );
  }
  // Wide hexagon mismatch
  return (
    <polygon
      points="-4,-7 4,-7 8,0 4,7 -4,7 -8,0"
      fill="#64748B"
      stroke="#FFFFFF"
      strokeWidth="1.1"
    />
  );
}

function ReceptorGlyph({ type, x, y, docked }) {
  const strokeColor = docked ? '#0D9488' : type === 'aptamers' ? '#0D9488' : '#4338CA';

  if (type === 'enzymes') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        {/* Globular enzyme with deep wedge-shaped catalytic notch opening left */}
        <path
          d="M 4 -15 C 16 -15, 22 -7, 22 0 C 22 7, 16 15, 4 15 C -5 15, -11 10, -11 6.5 L 5 0 L -11 -6.5 C -11 -10, -5 -15, 4 -15 Z"
          fill={docked ? 'rgba(13, 148, 136, 0.18)' : 'rgba(67, 56, 202, 0.12)'}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="22" y1="0" x2="32" y2="0" stroke={strokeColor} strokeWidth="1.8" />
      </g>
    );
  }

  if (type === 'antibodies') {
    return (
      <g transform={`translate(${x}, ${y})`} stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" fill="none">
        {/* Classic Y-shaped antibody V-cleft opening left */}
        <line x1="32" y1="0" x2="6" y2="0" />
        <path d="M -10 -12 L 6 0 L -10 12" />
        <line x1="-14" y1="-15" x2="-4" y2="-7.5" strokeWidth="1.7" opacity="0.7" />
        <line x1="-14" y1="15" x2="-4" y2="7.5" strokeWidth="1.7" opacity="0.7" />
      </g>
    );
  }

  // Aptamers (compact ~2 nm C-shaped folded DNA/RNA hairpin pocket opening left)
  return (
    <g transform={`translate(${x}, ${y})`} stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" fill="none">
      <line x1="32" y1="0" x2="10" y2="0" />
      <path
        d="M -9 -8 C -4 -14, 10 -12, 10 0 C 10 12, -4 14, -9 8"
        fill="rgba(13, 148, 136, 0.14)"
      />
    </g>
  );
}

export default function ArchitecturePipeline() {
  const [activeReceptor, setActiveReceptor] = useState('aptamers');
  const [pulsePhase, setPulsePhase] = useState('idle'); // 'idle' | 'traveling' | 'detected'
  const [pulseKey, setPulseKey] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleInjectPulse = (e) => {
    e.stopPropagation();
    clearTimers();
    setPulseKey((k) => k + 1);
    setPulsePhase('traveling');

    const t1 = setTimeout(() => {
      setPulsePhase('detected');
    }, 1050);

    timersRef.current.push(t1);
  };

  const receptorMeta = BIORECEPTORS.find((b) => b.id === activeReceptor) || BIORECEPTORS[2];
  const isDetected = pulsePhase === 'detected';
  const isTraveling = pulsePhase === 'traveling';

  return (
    <div className="flex flex-1 flex-col justify-between gap-3 lg:min-h-0">
      {/* Main 4-Stage Pipeline Card */}
      <GlassCard className="flex flex-1 flex-col justify-between gap-2.5 p-4 lg:min-h-0">
        {/* Top Control & Status Strip */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleInjectPulse}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
              style={{
                backgroundColor: isDetected ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                boxShadow: '0 4px 14px -4px rgba(67, 56, 202, 0.35)',
              }}
            >
              <Syringe size={14} />
              {pulsePhase === 'idle' ? 'Inject Sample Pulse' : 'Re-Inject Sample Pulse'}
            </button>

            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              Active Receptor:{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{receptorMeta.label}</strong>
            </span>
          </div>

          <span
            className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-300"
            style={{
              backgroundColor: isDetected ? 'rgba(13, 148, 136, 0.12)' : 'var(--bg-elevated)',
              border: isDetected
                ? '1px solid rgba(13, 148, 136, 0.45)'
                : '1px solid var(--border-subtle)',
              color: isDetected ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          >
            {isDetected ? <CheckCircle2 size={13} /> : <Activity size={13} />}
            {pulsePhase === 'idle'
              ? 'STANDBY · BASELINE NOISE'
              : isTraveling
              ? 'SELECTIVITY FILTERING...'
              : 'SIGNAL DETECTED · SNR +42 dB'}
          </span>
        </div>

        {/* Crisp 4-Stage Vector SVG Pipeline (Scrollable on Narrow Mobile · Locked Fit on sm+) */}
        <div className="w-full overflow-x-auto pb-1 sm:flex sm:min-h-0 sm:flex-1 sm:items-center sm:justify-center sm:overflow-visible sm:pb-0">
          <svg
            viewBox="0 0 1160 276"
            className="min-w-[740px] w-full sm:h-full sm:max-h-[300px] sm:min-w-0"
            role="img"
            aria-label="4-stage nanobiosensor signal chain: Analyte, Bioreceptor, Nano-Transducer, and Signal Readout"
          >
            <defs>
              <linearGradient id="stageCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#EEF2FF" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="transducerWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0D9488" stopOpacity="0" />
                <stop offset="50%" stopColor="#0D9488" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="targetSphere" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#99F6E4" />
                <stop offset="60%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#0F766E" />
              </radialGradient>
            </defs>

            {/* Connecting Flow Arrows between the 4 stages */}
            {[248, 528, 822].map((xPos) => (
              <g key={xPos} opacity="0.55">
                <line
                  x1={xPos}
                  y1="145"
                  x2={xPos + 36}
                  y2="145"
                  stroke="#4338CA"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />
                <polygon points={`${xPos + 36},140 ${xPos + 45},145 ${xPos + 36},150`} fill="#4338CA" />
              </g>
            ))}

            {/* ================= STAGE 1: ANALYTE (SAMPLE) ================= */}
            <g>
              <rect
                x="16"
                y="18"
                width="230"
                height="242"
                rx="16"
                fill="url(#stageCardBg)"
                stroke="#DDD6FE"
                strokeWidth="1.4"
              />
              <text x="34" y="45" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                01 · ANALYTE (SAMPLE)
              </text>
              <text x="34" y="63" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="11.5">
                Target + serum interferents
              </text>

              {/* Micro-droplet fluidic reservoir */}
              <rect
                x="34"
                y="80"
                width="194"
                height="136"
                rx="14"
                fill="rgba(238, 242, 255, 0.72)"
                stroke="#C7D2FE"
                strokeWidth="1.2"
              />

              {/* Sample molecules inside fluidic reservoir (ambient background stays visible during pulse) */}
              <g opacity={pulsePhase === 'idle' ? 1 : 0.35}>
                {TARGET_LANES.map((t) => (
                  <motion.g
                    key={t.id}
                    initial={{ x: 84, y: t.startY }}
                    animate={{ y: [t.startY - 3, t.startY + 3, t.startY - 3] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: t.delay, ease: 'easeInOut' }}
                  >
                    <TargetShape type={activeReceptor} />
                  </motion.g>
                ))}
                {INTERFERENT_LANES.map((inf, idx) => (
                  <motion.g
                    key={inf.id}
                    initial={{ x: 158, y: inf.startY }}
                    animate={{ opacity: [0.55, 0.85, 0.55] }}
                    transition={{ duration: 3.1, repeat: Infinity, delay: inf.delay }}
                  >
                    <InterferentShape variant={idx} />
                  </motion.g>
                ))}
              </g>

              {/* Legend pills */}
              <g transform="translate(50, 237) scale(0.75)">
                <TargetShape type={activeReceptor} fill="#0D9488" />
              </g>
              <text x="59" y="241" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                Target
              </text>
              <rect x="118" y="232" width="10" height="10" rx="1.5" fill="#64748B" />
              <text x="134" y="241" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="10">
                Interferent
              </text>
            </g>

            {/* ================= STAGE 2: BIORECEPTOR ================= */}
            <g>
              <rect
                x="294"
                y="18"
                width="234"
                height="242"
                rx="16"
                fill="url(#stageCardBg)"
                stroke={isDetected ? '#0D9488' : '#DDD6FE'}
                strokeWidth={isDetected ? '1.8' : '1.4'}
              />
              <text x="312" y="45" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                02 · BIORECEPTOR
              </text>
              <text x="312" y="63" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="11.5">
                Selective lock-and-key capture
              </text>

              {/* Immobilization Interface Layer */}
              <rect
                x="472"
                y="78"
                width="16"
                height="144"
                rx="6"
                fill="rgba(67, 56, 202, 0.14)"
                stroke="#4338CA"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />

              {/* 3 Surface-immobilized receptors */}
              {TARGET_LANES.map((lane) => (
                <ReceptorGlyph
                  key={`${activeReceptor}-${lane.id}`}
                  type={activeReceptor}
                  x={440}
                  y={lane.dockY}
                  docked={isDetected}
                />
              ))}

              {/* Binding Ripples when docked (GPU scale transform to avoid SVG r warnings) */}
              {isDetected && (
                <g key={`ripples-${pulseKey}`}>
                  {TARGET_LANES.map((lane) => (
                    <motion.circle
                      key={lane.id}
                      cx={441}
                      cy={lane.dockY}
                      r="10"
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="1.6"
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                      initial={{ scale: 0.8, opacity: 0.85 }}
                      animate={{ scale: 2.7, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: lane.delay, ease: EASE_SCI }}
                    />
                  ))}
                </g>
              )}

              <text x="312" y="241" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                MODE: {receptorMeta.label.toUpperCase()}
              </text>
            </g>

            {/* ================= STAGE 3: NANO-TRANSDUCER ================= */}
            <g>
              <rect
                x="574"
                y="18"
                width="248"
                height="242"
                rx="16"
                fill="url(#stageCardBg)"
                stroke={isDetected ? '#0D9488' : '#DDD6FE'}
                strokeWidth={isDetected ? '1.8' : '1.4'}
              />
              <text x="592" y="45" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                03 · NANO-TRANSDUCER
              </text>
              <text x="592" y="63" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="11.5">
                AuNP / Nanowire / BioFET channel
              </text>

              {/* Silicon / Dielectric Base & Nanowire Channel */}
              <rect
                x="594"
                y="92"
                width="208"
                height="112"
                rx="12"
                fill="rgba(255, 255, 255, 0.85)"
                stroke="#C7D2FE"
                strokeWidth="1.2"
              />

              {/* Nanowire / FET Channel Lines */}
              {[118, 148, 178].map((cy, idx) => (
                <g key={cy}>
                  <line
                    x1="612"
                    y1={cy}
                    x2="784"
                    y2={cy}
                    stroke={isDetected ? '#0D9488' : '#818CF8'}
                    strokeWidth={isDetected ? '3.5' : '2.5'}
                    strokeLinecap="round"
                    opacity={isDetected ? 0.9 : 0.45}
                  />
                  {/* AuNP Nodes along channel */}
                  {[646, 698, 750].map((cx) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy={cy}
                      r={isDetected ? 7 : 5.5}
                      fill={isDetected ? '#0D9488' : '#6366F1'}
                      opacity={isDetected ? 0.9 : 0.4}
                    />
                  ))}
                  {/* Electron / Photon Carrier Pulses on detection */}
                  {pulsePhase !== 'idle' && (
                    <motion.circle
                      key={`carrier-${pulseKey}-${idx}`}
                      cx={612}
                      cy={cy}
                      r="4.5"
                      fill="#0D9488"
                      initial={{ x: 0, opacity: 0 }}
                      animate={
                        isDetected
                          ? { x: [0, 172], opacity: [0, 1, 1, 0] }
                          : { x: [0, 68], opacity: [0, 0.7] }
                      }
                      transition={{
                        duration: isDetected ? 0.95 : 0.7,
                        repeat: isDetected ? Infinity : 0,
                        delay: idx * 0.18,
                        ease: 'linear',
                      }}
                    />
                  )}
                </g>
              ))}

              {/* Traveling Illumination Wave across Stage 3 */}
              {pulsePhase !== 'idle' && (
                <motion.rect
                  key={`wave-${pulseKey}`}
                  y="92"
                  width="64"
                  height="112"
                  rx="8"
                  fill="url(#transducerWave)"
                  initial={{ x: 594, opacity: 0 }}
                  animate={{ x: [594, 738], opacity: [0, 0.95, 0] }}
                  transition={{ duration: 1.1, delay: isTraveling ? 0.65 : 0, ease: EASE_SCI }}
                />
              )}

              <text x="592" y="241" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                CONVERSION: ΔG / Δλ / ΔI
              </text>
            </g>

            {/* ================= STAGE 4: SIGNAL READOUT ================= */}
            <g>
              <rect
                x="868"
                y="18"
                width="276"
                height="242"
                rx="16"
                fill="url(#stageCardBg)"
                stroke={isDetected ? '#0D9488' : '#DDD6FE'}
                strokeWidth={isDetected ? '1.8' : '1.4'}
              />
              <text x="886" y="45" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                04 · SIGNAL READOUT
              </text>
              <text x="886" y="63" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="11.5">
                Amplified digital output
              </text>

              {/* Oscilloscope Screen */}
              <rect
                x="886"
                y="84"
                width="240"
                height="126"
                rx="12"
                fill="#1E1B4B"
                stroke="#4338CA"
                strokeWidth="1.4"
              />
              {/* Subtle grid inside oscilloscope */}
              <line x1="886" y1="147" x2="1126" y2="147" stroke="rgba(221, 214, 254, 0.16)" strokeDasharray="3 4" />
              <line x1="946" y1="84" x2="946" y2="210" stroke="rgba(221, 214, 254, 0.12)" strokeDasharray="3 4" />
              <line x1="1006" y1="84" x2="1006" y2="210" stroke="rgba(221, 214, 254, 0.12)" strokeDasharray="3 4" />
              <line x1="1066" y1="84" x2="1066" y2="210" stroke="rgba(221, 214, 254, 0.12)" strokeDasharray="3 4" />

              {/* Baseline noise path (always visible in idle/traveling) */}
              {!isDetected && (
                <path
                  d="M 896 184 L 920 182 L 942 186 L 966 183 L 990 185 L 1018 182 L 1046 186 L 1076 183 L 1116 184"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}

              {/* Sharp Detection Peak Trace (kept below top status pill) */}
              {isDetected && (
                <motion.path
                  key={`trace-${pulseKey}`}
                  d="M 896 184 L 944 184 C 958 184, 970 124, 988 122 C 1004 120, 1014 158, 1032 154 C 1052 150, 1074 134, 1116 132"
                  fill="none"
                  stroke="#2DD4BF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: EASE_SCI }}
                />
              )}

              {/* Readout Badge inside screen */}
              <rect
                x="896"
                y="92"
                width={isDetected ? 124 : 104}
                height="20"
                rx="5"
                fill={isDetected ? 'rgba(13, 148, 136, 0.28)' : 'rgba(148, 163, 184, 0.18)'}
              />
              <text
                x="904"
                y="106"
                fill={isDetected ? '#5EEAD4' : '#CBD5E1'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                fontWeight="700"
              >
                {isDetected ? 'SIGNAL DETECTED' : 'NOISE FLOOR'}
              </text>

              <text
                x="886"
                y="241"
                fill={isDetected ? '#0D9488' : '#4B5563'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fontWeight="700"
              >
                {isDetected ? 'SNR: +42 dB · QUANTIFIED' : 'SNR: 0 dB · AWAITING BINDING'}
              </text>
            </g>

            {/* ================= ANIMATED TRAVELING MOLECULES (OVERLAY) ================= */}
            {pulsePhase !== 'idle' && (
              <g key={`pulse-particles-${pulseKey}`}>
                {/* Target Analytes travel from Stage 1 -> Dock flush into Stage 2 Receptors */}
                {TARGET_LANES.map((t) => {
                  const dockX =
                    activeReceptor === 'enzymes'
                      ? 445
                      : activeReceptor === 'antibodies'
                        ? 445
                        : 441.5;
                  return (
                    <motion.g
                      key={`${activeReceptor}-${t.id}`}
                      initial={{ x: 84, y: t.startY, scale: 1, opacity: 1 }}
                      animate={{ x: dockX, y: t.dockY, scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.95,
                        delay: t.delay,
                        ease: EASE_SCI,
                      }}
                    >
                      <circle cx={activeReceptor === 'aptamers' ? 0 : -8} cy="0" r="10.5" fill="#0D9488" opacity="0.2" />
                      <TargetShape type={activeReceptor} />
                    </motion.g>
                  );
                })}

                {/* Mismatched Interferents collide with pocket mouth and bounce/deflect away */}
                {INTERFERENT_LANES.map((inf, idx) => (
                  <motion.g
                    key={inf.id}
                    initial={{ x: 158, y: inf.startY, opacity: 0.85, rotate: 0 }}
                    animate={{
                      x: [158, 422, 344],
                      y: [inf.startY, inf.startY, inf.deflectY],
                      opacity: [0.85, 0.95, 0],
                      rotate: [0, 35, 165],
                    }}
                    transition={{
                      duration: 1.05,
                      times: [0, 0.52, 1],
                      delay: inf.delay,
                      ease: 'easeOut',
                    }}
                  >
                    <InterferentShape variant={idx} />
                  </motion.g>
                ))}
              </g>
            )}
          </svg>
        </div>
        <div className="text-center font-mono-sci text-[10px] font-medium sm:hidden" style={{ color: 'var(--text-secondary)' }}>
          ← Swipe diagram horizontally to view all 4 stages →
        </div>
      </GlassCard>

      {/* Bottom Bioreceptor Switcher + Compact Spec Strip */}
      <GlassCard className="flex shrink-0 flex-col gap-2.5 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        {/* 3 Switcher Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {BIORECEPTORS.map((item) => {
            const isSelected = item.id === activeReceptor;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveReceptor(item.id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-primary)',
                  border: isSelected
                    ? '1px solid var(--accent-primary)'
                    : '1px solid var(--border-subtle)',
                  boxShadow: isSelected ? '0 4px 12px -4px rgba(67, 56, 202, 0.35)' : 'none',
                }}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className="font-mono-sci inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[9.5px] font-bold"
                    style={{
                      backgroundColor: isSelected
                        ? 'rgba(255, 255, 255, 0.2)'
                        : 'rgba(13, 148, 136, 0.14)',
                      color: isSelected ? '#FFFFFF' : 'var(--accent-secondary)',
                    }}
                  >
                    <Sparkles size={9} />
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Fixed-height Horizontal Spec Readout Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={receptorMeta.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="flex flex-wrap items-center gap-2 text-[11.5px]"
          >
            <span
              className="font-mono-sci rounded-lg px-2.5 py-1 font-semibold"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {receptorMeta.stat1}
            </span>
            <span
              className="font-mono-sci rounded-lg px-2.5 py-1 font-semibold"
              style={{
                backgroundColor: 'rgba(13, 148, 136, 0.10)',
                color: 'var(--accent-secondary)',
                border: '1px solid rgba(13, 148, 136, 0.3)',
              }}
            >
              {receptorMeta.stat2}
            </span>
            <span
              className="rounded-lg px-2.5 py-1 font-medium"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {receptorMeta.stat3}
            </span>
          </motion.div>
        </AnimatePresence>
      </GlassCard>
    </div>
  );
}
