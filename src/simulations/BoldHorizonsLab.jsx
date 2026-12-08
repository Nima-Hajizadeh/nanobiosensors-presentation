import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Brain, Play, RotateCcw } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const SPIKE_BIOMARKERS = [
  { id: 'b1', x: 110, y: 34 },
  { id: 'b2', x: 148, y: 98 },
  { id: 'b3', x: 186, y: 40 },
  { id: 'b4', x: 215, y: 88 },
  { id: 'b5', x: 132, y: 66 },
  { id: 'b6', x: 174, y: 108 },
];

const PAYLOAD_CARRIERS = [
  { id: 'p1', startX: 300, startY: 50, endX: 118, endY: 36 },
  { id: 'p2', startX: 300, startY: 72, endX: 152, endY: 94 },
  { id: 'p3', startX: 300, startY: 60, endX: 186, endY: 44 },
  { id: 'p4', startX: 300, startY: 86, endX: 214, endY: 84 },
];

const DOPAMINE_VESICLES = [
  { id: 'd1', sy: 44, ty: 54 },
  { id: 'd2', sy: 62, ty: 64 },
  { id: 'd3', sy: 80, ty: 74 },
  { id: 'd4', sy: 52, ty: 60 },
  { id: 'd5', sy: 72, ty: 70 },
];

export default function BoldHorizonsLab() {
  const [tab, setTab] = useState('theranostics'); // 'theranostics' | 'neuro'
  const [loopPhase, setLoopPhase] = useState('homeostasis'); // 'homeostasis' | 'sense' | 'release' | 'closed'
  const [burstActive, setBurstActive] = useState(false);

  useEffect(() => {
    if (loopPhase === 'sense') {
      const t = window.setTimeout(() => setLoopPhase('release'), 700);
      return () => window.clearTimeout(t);
    }
    if (loopPhase === 'release') {
      const t = window.setTimeout(() => setLoopPhase('closed'), 1150);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [loopPhase]);

  const stopArrowAndSpace = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  const statusBadgeText =
    loopPhase === 'sense'
      ? 'SPIKE DETECTED · OPENING GATES'
      : loopPhase === 'release'
        ? 'RELEASING NANOCARRIER DOSE'
        : loopPhase === 'closed'
          ? 'LOOP CLOSED · AUTONOMOUS DOSE DELIVERED'
          : 'HOMEOSTASIS · MONITORING';

  const isLoopActive = loopPhase !== 'homeostasis';
  const poresOpen = loopPhase === 'release';

  return (
    <GlassCard className="flex flex-col justify-between gap-2 p-4 lg:h-full lg:min-h-0">
      {/* Top 2-Tab Selector */}
      <div
        className="grid shrink-0 grid-cols-2 gap-1.5 rounded-xl p-1"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
        onKeyDown={stopArrowAndSpace}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTab('theranostics');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'theranostics' ? '#FFFFFF' : 'transparent',
            color: tab === 'theranostics' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow: tab === 'theranostics' ? '0 2px 6px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          <Cpu size={13} />
          Closed-Loop Theranostics
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTab('neuro');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'neuro' ? '#FFFFFF' : 'transparent',
            color: tab === 'neuro' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow: tab === 'neuro' ? '0 2px 6px rgba(13, 148, 136, 0.16)' : 'none',
          }}
        >
          <Brain size={13} />
          In Vivo Neuro-Sensing
        </button>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'theranostics' ? (
          <motion.div
            key="theranostics-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onKeyDown={stopArrowAndSpace}
                onClick={(e) => {
                  e.stopPropagation();
                  if (loopPhase === 'homeostasis') {
                    setLoopPhase('sense');
                  } else {
                    setLoopPhase('homeostasis');
                  }
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-all"
                style={{
                  backgroundColor: isLoopActive ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                }}
              >
                {isLoopActive ? <RotateCcw size={12} /> : <Play size={12} />}
                {isLoopActive ? 'Reset Homeostasis' : 'Trigger Biomarker Spike'}
              </button>

              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[9.5px] font-bold uppercase"
                style={{
                  backgroundColor:
                    loopPhase === 'closed'
                      ? 'rgba(13, 148, 136, 0.14)'
                      : isLoopActive
                        ? 'var(--danger-soft)'
                        : 'var(--bg-elevated)',
                  color:
                    loopPhase === 'closed'
                      ? '#0F766E'
                      : isLoopActive
                        ? '#B45309'
                        : 'var(--text-secondary)',
                  border:
                    loopPhase === 'closed'
                      ? '1px solid rgba(13, 148, 136, 0.4)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                {statusBadgeText}
              </span>
            </div>

            {/* 3-Step Visual Progress Track */}
            <div className="grid shrink-0 grid-cols-1 gap-1.5 sm:grid-cols-3">
              {[
                { key: 'sense', label: '1. Sense Spike', active: loopPhase === 'sense', done: loopPhase === 'release' || loopPhase === 'closed' },
                { key: 'release', label: '2. Open Pores & Release', active: loopPhase === 'release', done: loopPhase === 'closed' },
                { key: 'closed', label: '3. Restore & Reseal', active: loopPhase === 'closed', done: loopPhase === 'closed' },
              ].map((st) => (
                <div
                  key={st.key}
                  className="rounded-lg px-2 py-1 text-center font-mono-sci text-[9.5px] font-bold transition-all"
                  style={{
                    backgroundColor: st.active || st.done ? 'rgba(13, 148, 136, 0.14)' : 'var(--bg-elevated)',
                    color: st.active || st.done ? '#0F766E' : 'var(--text-secondary)',
                    border: st.active ? '1px solid #0D9488' : '1px solid var(--border-subtle)',
                  }}
                >
                  {st.label}
                </div>
              ))}
            </div>

            {/* Top Visual: Implantable Smart Hydrogel / Nano-Capsule + Transducer Node */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl px-2.5 py-1.5"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 560 138"
                className="h-full max-h-[195px] w-full"
                role="img"
                aria-label="Implantable closed-loop theranostic capsule sensing biomarker spike and releasing payload nanocarriers"
              >
                <rect x="14" y="8" width="532" height="122" rx="10" fill="#FFFFFF" fillOpacity="0.9" stroke="#DDD6FE" strokeWidth="1.2" />

                {/* Left Biofluid Zone & Sensing Transducer Node */}
                <text x="112" y="24" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  PHYSIOLOGICAL FLUID + SENSOR NODE
                </text>

                {/* Sensing Transducer Node */}
                <circle
                  cx="70"
                  cy="74"
                  r="20"
                  fill={loopPhase === 'sense' ? '#FFF7ED' : '#F0FDFA'}
                  stroke={loopPhase === 'sense' ? '#D97706' : '#0D9488'}
                  strokeWidth="2"
                />
                <text x="70" y="77" textAnchor="middle" fill={loopPhase === 'sense' ? '#B45309' : '#0F766E'} fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  SENSE
                </text>

                {/* Signal Decision Wire to Capsule */}
                <path d="M 90 74 L 274 74" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.65" />
                <rect x="198" y="64" width="54" height="18" rx="6" fill="#EEF2FF" stroke="#6366F1" strokeOpacity="0.5" />
                <text x="225" y="75.5" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                  DECIDE
                </text>

                {/* Biomarker Dots (surge in sense phase, neutralized by release/closed) */}
                {SPIKE_BIOMARKERS.map((dot, idx) => (
                  <motion.g
                    key={dot.id}
                    animate={{
                      opacity:
                        loopPhase === 'sense'
                          ? 0.95
                          : loopPhase === 'release'
                            ? 0.45
                            : idx < 2
                              ? 0.45
                              : 0,
                      scale: loopPhase === 'sense' ? 1.15 : 0.85,
                    }}
                    transition={{ duration: 0.35 }}
                    style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
                  >
                    <circle cx={dot.x} cy={dot.y} r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
                  </motion.g>
                ))}

                {/* Right Smart Polymer Capsule Depot */}
                <rect
                  x="294"
                  y="24"
                  width="228"
                  height="90"
                  rx="24"
                  fill="#EEF2FF"
                  stroke="#4338CA"
                  strokeWidth="2"
                />
                <text x="414" y="42" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  SMART POLYMER DRUG DEPOT
                </text>

                {/* Stored Nanocarriers inside depot */}
                {[360, 405, 450, 485].map((cx, i) => (
                  <g key={cx}>
                    <circle cx={cx} cy={66 + (i % 2) * 20} r="7.5" fill="#4338CA" stroke="#FFFFFF" strokeWidth="1.3" />
                    <circle cx={cx} cy={66 + (i % 2) * 20} r="2.5" fill="#CCFBF1" />
                  </g>
                ))}

                {/* Responsive Polymer Gate Shutters (GPU y open/close) */}
                <motion.rect
                  x="291"
                  y="40"
                  width="7"
                  height="26"
                  rx="3"
                  fill={poresOpen ? '#0D9488' : '#4338CA'}
                  animate={{ y: poresOpen ? -12 : 0 }}
                  transition={{ duration: 0.35, ease: EASE_SCI }}
                />
                <motion.rect
                  x="291"
                  y="74"
                  width="7"
                  height="26"
                  rx="3"
                  fill={poresOpen ? '#0D9488' : '#4338CA'}
                  animate={{ y: poresOpen ? 12 : 0 }}
                  transition={{ duration: 0.35, ease: EASE_SCI }}
                />
                <text x="414" y="104" textAnchor="middle" fill={poresOpen ? '#0F766E' : '#4338CA'} fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  {poresOpen ? 'NANOPORES OPEN · RELEASING' : 'NANOPORES SEALED'}
                </text>

                {/* Released Therapeutic Payload Nanocarriers */}
                {(loopPhase === 'release' || loopPhase === 'closed') &&
                  PAYLOAD_CARRIERS.map((p, i) => (
                    <motion.g
                      key={p.id}
                      initial={{ x: p.startX, y: p.startY, opacity: 0 }}
                      animate={{
                        x: p.endX,
                        y: p.endY,
                        opacity: loopPhase === 'release' ? 1 : 0,
                      }}
                      transition={{ duration: 0.75, delay: i * 0.1, ease: EASE_SCI }}
                    >
                      <circle cx="0" cy="0" r="6" fill="#4338CA" stroke="#FFFFFF" strokeWidth="1.2" />
                    </motion.g>
                  ))}
              </svg>
            </div>

            {/* Bottom Visual: Live Closed-Loop Telemetry Chart */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-white/95 px-2.5 py-1.5"
              style={{ border: '1px solid var(--border-subtle)' }}
            >
              <div className="relative h-full max-h-[155px] w-full">
                <svg viewBox="0 0 560 118" className="h-full w-full" aria-label="Closed-loop biomarker telemetry chart">
                  <text x="16" y="16" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                    CLOSED-LOOP BIOMARKER TELEMETRY
                  </text>

                  {/* Healthy Target Band */}
                  <rect x="20" y="64" width="520" height="36" rx="4" fill="rgba(13, 148, 136, 0.1)" />
                  <text x="534" y="75" textAnchor="end" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                    HEALTHY BAND
                  </text>

                  {/* Upper Amber Threshold Dashed Line */}
                  <line x1="20" y1="46" x2="540" y2="46" stroke="#D97706" strokeWidth="1.4" strokeDasharray="5 4" />
                  <text x="26" y="40" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                    AUTO-DOSE THRESHOLD
                  </text>

                  {/* Baseline curve when idle */}
                  {loopPhase === 'homeostasis' && (
                    <path
                      d="M 24 88 L 536 88"
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  )}
                </svg>

                {/* Animated Spike -> Auto-Dose Window -> Recovery Curve */}
                {isLoopActive && (
                  <motion.div
                    initial={{ clipPath: 'inset(0 82% 0 0)' }}
                    animate={{
                      clipPath:
                        loopPhase === 'sense'
                          ? 'inset(0 54% 0 0)'
                          : loopPhase === 'release'
                            ? 'inset(0 28% 0 0)'
                            : 'inset(0 0% 0 0)',
                    }}
                    transition={{ duration: 0.75, ease: EASE_SCI }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <svg viewBox="0 0 560 118" className="h-full w-full" aria-hidden="true">
                      {/* Shaded AUTO-DOSE Window */}
                      <rect x="235" y="20" width="128" height="90" rx="6" fill="rgba(67, 56, 202, 0.09)" />
                      <path
                        d="M 24 88 L 145 88 C 185 88, 200 28, 240 28 C 280 28, 330 30, 365 86 L 536 86"
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <text x="299" y="106" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                        AUTO-DOSE PULSE
                      </text>
                    </svg>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="neuro-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2"
          >
            {/* Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onKeyDown={stopArrowAndSpace}
                onClick={(e) => {
                  e.stopPropagation();
                  setBurstActive((v) => !v);
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-all"
                style={{
                  backgroundColor: burstActive ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                }}
              >
                {burstActive ? <RotateCcw size={12} /> : <Play size={12} />}
                {burstActive ? 'Baseline Tonic State' : 'Trigger Phasic Dopamine Burst'}
              </button>

              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[9.5px] font-bold uppercase"
                style={{
                  backgroundColor: burstActive ? 'rgba(13, 148, 136, 0.14)' : 'var(--bg-elevated)',
                  color: burstActive ? '#0F766E' : 'var(--text-secondary)',
                  border: burstActive
                    ? '1px solid rgba(13, 148, 136, 0.42)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                {burstActive ? 'PHASIC BURST: 240 nM · 150 ms' : 'TONIC: 20 nM'}
              </span>
            </div>

            {/* Top Visual: Synaptic Cleft & ~7 µm Carbon-Fiber / Graphene-Aptamer Probe */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl px-2.5 py-1.5"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 560 132"
                className="h-full max-h-[175px] w-full"
                role="img"
                aria-label="Sub-second dopamine synaptic release sensed by a 7-micrometer carbon-fiber graphene probe"
              >
                <rect x="14" y="8" width="532" height="116" rx="10" fill="#FFFFFF" fillOpacity="0.9" stroke="#DDD6FE" strokeWidth="1.2" />

                {/* Presynaptic Axon Terminal */}
                <path
                  d="M 42 28 C 120 24, 150 42, 150 66 C 150 90, 120 108, 42 104 Z"
                  fill="#EEF2FF"
                  stroke="#4338CA"
                  strokeWidth="1.8"
                />
                <text x="90" y="62" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  PRESYNAPTIC
                </text>
                <text x="90" y="74" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  TERMINAL
                </text>

                {/* Synaptic Cleft Label */}
                <text x="220" y="24" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                  SYNAPTIC CLEFT
                </text>

                {/* Dopamine Vesicles Crossing Cleft to Nano-Probe */}
                {DOPAMINE_VESICLES.map((v, i) => (
                  <motion.g
                    key={v.id}
                    animate={
                      burstActive
                        ? { x: [152, 276], y: [v.sy, v.ty], opacity: [0, 1, 0.2] }
                        : { x: [152, 215], y: [v.sy, v.ty], opacity: i < 2 ? [0.2, 0.65, 0.2] : 0 }
                    }
                    transition={{ duration: burstActive ? 0.85 : 2.2, repeat: Infinity, delay: i * 0.16, ease: 'easeOut' }}
                  >
                    <circle cx="0" cy="0" r={burstActive ? '5' : '3.8'} fill="#0D9488" stroke="#FFFFFF" strokeWidth="1" />
                    {burstActive && i === 0 && (
                      <text x="0" y="-8" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
                        DA
                      </text>
                    )}
                  </motion.g>
                ))}

                {/* Ultra-Thin Carbon-Fiber / Graphene-Aptamer Nano-Probe (~7 µm tip) */}
                <path
                  d="M 526 52 L 320 56 L 284 62 L 284 70 L 320 76 L 526 80 Z"
                  fill="#312E81"
                />
                <circle cx="284" cy="66" r="8" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="415" y="69" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  CNT / GRAPHENE PROBE (~7 µm TIP)
                </text>
                <text x="415" y="100" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                  MINIMAL TISSUE GLIOSIS · APTAMER-FUNCTIONALIZED
                </text>
              </svg>
            </div>

            {/* Bottom Visual: Real-Time Millisecond Oxidation Trace */}
            <div
              className="flex min-h-0 flex-1 flex-col justify-between rounded-xl bg-white/95 px-3 py-2"
              style={{ border: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-sci text-[8.5px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  SUB-SECOND OXIDATION CURRENT (nA)
                </span>
                <span className="font-mono-sci text-[8.5px] font-bold" style={{ color: '#0F766E' }}>
                  SUB-SECOND RESOLUTION · nM SENSITIVITY
                </span>
              </div>

              <svg viewBox="0 0 540 84" className="h-full max-h-[96px] w-full" aria-label="Sub-second dopamine FSCV spike trace">
                <line x1="16" y1="68" x2="524" y2="68" stroke="#E2E8F0" strokeWidth="1" />
                <motion.path
                  d={
                    burstActive
                      ? 'M 16 66 L 140 66 L 172 14 L 204 66 L 270 66 L 302 18 L 334 66 L 524 66'
                      : 'M 16 66 L 160 65 L 180 62 L 200 66 L 340 65 L 360 63 L 380 66 L 524 66'
                  }
                  fill="none"
                  stroke={burstActive ? '#0D9488' : '#6366F1'}
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="text-center font-mono-sci text-[9.5px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                Target: Parkinson&apos;s DBS · Mood &amp; Epilepsy Neuromodulation
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
