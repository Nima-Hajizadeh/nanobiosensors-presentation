import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Layers, Play, RotateCcw, Clock, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const BIO_MARKERS = [
  { id: 'ctdna', name: 'ctDNA', platform: 'Graphene-FET', color: '#4338CA', pct: 0.91, label: '91% ΔG/G₀', y: 42 },
  { id: 'mirna', name: 'miRNA', platform: 'AuNP-SERS', color: '#0D9488', pct: 0.86, label: '86% SERS', y: 95 },
  { id: 'exosome', name: 'Exosomes', platform: 'Aptamer-EIS', color: '#D97706', pct: 0.79, label: '79% ΔRct', y: 148 },
];

export default function POCTriageSimulator() {
  const [tab, setTab] = useState('race'); // 'race' | 'multiplex'
  const [raceStatus, setRaceStatus] = useState('idle'); // 'idle' | 'running' | 'done'
  const [plasmaStatus, setPlasmaStatus] = useState('idle'); // 'idle' | 'flowing' | 'done'

  useEffect(() => {
    if (raceStatus !== 'running') return undefined;
    const t = window.setTimeout(() => setRaceStatus('done'), 1400);
    return () => window.clearTimeout(t);
  }, [raceStatus]);

  useEffect(() => {
    if (plasmaStatus !== 'flowing') return undefined;
    const t = window.setTimeout(() => setPlasmaStatus('done'), 1350);
    return () => window.clearTimeout(t);
  }, [plasmaStatus]);

  const stopArrowAndSpace = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top Tab Switcher */}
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
            setTab('race');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'race' ? '#FFFFFF' : 'transparent',
            color: tab === 'race' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow: tab === 'race' ? '0 2px 6px rgba(13, 148, 136, 0.16)' : 'none',
          }}
        >
          <Activity size={13} />
          Bedside POC vs. Central Lab
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTab('multiplex');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'multiplex' ? '#FFFFFF' : 'transparent',
            color: tab === 'multiplex' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow: tab === 'multiplex' ? '0 2px 6px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          <Layers size={13} />
          Multiplex Liquid Biopsy Chip
        </button>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'race' ? (
          <motion.div
            key="race-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* Action Header */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onKeyDown={stopArrowAndSpace}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (raceStatus === 'idle') {
                      setRaceStatus('running');
                    } else {
                      setRaceStatus('idle');
                    }
                  }}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-all"
                  style={{
                    backgroundColor: raceStatus === 'idle' ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                    boxShadow: '0 3px 10px -3px rgba(13, 148, 136, 0.35)',
                  }}
                >
                  {raceStatus === 'idle' ? <Play size={12} /> : <RotateCcw size={12} />}
                  {raceStatus === 'idle' ? 'Run Emergency Assay (cTnI / Sepsis)' : 'Reset Triage'}
                </button>
              </div>

              <span
                className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase"
                style={{
                  backgroundColor:
                    raceStatus === 'done'
                      ? 'rgba(13, 148, 136, 0.14)'
                      : raceStatus === 'running'
                        ? 'var(--bg-elevated)'
                        : 'rgba(148, 163, 184, 0.12)',
                  color:
                    raceStatus === 'done'
                      ? '#0F766E'
                      : raceStatus === 'running'
                        ? 'var(--accent-primary)'
                        : 'var(--text-secondary)',
                  border:
                    raceStatus === 'done'
                      ? '1px solid rgba(13, 148, 136, 0.42)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                {raceStatus === 'done'
                  ? 'HIGH-SENSITIVITY POSITIVE · 11 MIN'
                  : raceStatus === 'running'
                    ? 'MICROFLUIDIC FLOW ACTIVE...'
                    : 'READY · DROPLET INLET'}
              </span>
            </div>

            {/* Microfluidic Cartridge Cross-Section SVG */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl px-3 py-1.5"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 560 156"
                className="h-full max-h-[290px] w-full"
                role="img"
                aria-label="Microfluidic POC cartridge separating whole blood plasma onto CNT and AuNP sensing array"
              >
                {/* Translucent Cartridge Housing */}
                <rect x="16" y="18" width="528" height="120" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
                <rect x="34" y="54" width="492" height="48" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />

                {/* Stage Labels */}
                <text x="64" y="38" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  BLOOD INLET
                </text>
                <text x="172" y="38" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  PLASMA FILTER
                </text>
                <text x="336" y="38" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  CNT / AuNP ARRAY
                </text>
                <text x="478" y="38" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  READOUT LOCK
                </text>

                {/* Inlet Blood Droplet */}
                <circle cx="64" cy="78" r="13" fill="#D97706" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="2" />
                <text x="64" y="81" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  WB
                </text>

                {/* On-Chip Micropillar Plasma Filter */}
                {[152, 166, 180, 194].map((px) => (
                  <g key={px}>
                    <rect x={px} y="59" width="4" height="14" rx="2" fill="#94A3B8" />
                    <rect x={px} y="83" width="4" height="14" rx="2" fill="#94A3B8" />
                  </g>
                ))}

                {/* CNT / AuNP Sensing Pads */}
                {[276, 336, 396].map((sx, idx) => (
                  <g key={sx}>
                    <rect
                      x={sx - 20}
                      y="64"
                      width="40"
                      height="28"
                      rx="6"
                      fill={raceStatus === 'done' ? 'rgba(13, 148, 136, 0.18)' : '#EEF2FF'}
                      stroke={raceStatus === 'done' ? '#0D9488' : '#6366F1'}
                      strokeWidth="1.4"
                    />
                    <text x={sx} y="114" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                      {idx === 0 ? 'cTnI' : idx === 1 ? 'PCT' : 'CRP'}
                    </text>
                  </g>
                ))}

                {/* Flowing Sample Bolus + Separated Plasma Stream (GPU x transform + opacity) */}
                {raceStatus !== 'idle' && (
                  <>
                    <motion.g
                      initial={{ x: 64, opacity: 0.95 }}
                      animate={{ x: 154, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE_SCI }}
                    >
                      <circle cx="0" cy="78" r="9" fill="#D97706" />
                    </motion.g>

                    <motion.g
                      initial={{ x: 196, opacity: 0 }}
                      animate={{ x: [196, 410], opacity: [0, 1, 0.25] }}
                      transition={{ duration: 0.95, delay: 0.3, ease: EASE_SCI }}
                    >
                      <rect x="-18" y="69" width="36" height="18" rx="9" fill="#0D9488" fillOpacity="0.35" stroke="#0D9488" strokeWidth="1.2" />
                    </motion.g>

                    {/* Docked Biomarkers & Electrochemical Waves */}
                    {[276, 336, 396].map((sx, idx) => (
                      <motion.g
                        key={sx}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.35, delay: 0.65 + idx * 0.14, ease: EASE_SCI }}
                        style={{ transformOrigin: `${sx}px 78px` }}
                      >
                        <circle cx={sx} cy="78" r="7" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.5" />
                        <motion.circle
                          cx={sx}
                          cy="78"
                          r="12"
                          fill="none"
                          stroke="#0D9488"
                          strokeWidth="1.5"
                          animate={{ scale: [0.8, 1.35], opacity: [0.85, 0] }}
                          transition={{ duration: 1.3, repeat: Infinity, delay: idx * 0.2 }}
                          style={{ transformOrigin: `${sx}px 78px` }}
                        />
                      </motion.g>
                    ))}
                  </>
                )}

                {/* Readout Lock Chip */}
                <rect
                  x="440"
                  y="60"
                  width="76"
                  height="36"
                  rx="8"
                  fill={raceStatus === 'done' ? '#0F766E' : '#F1F5F9'}
                  stroke={raceStatus === 'done' ? '#0D9488' : '#CBD5E1'}
                  strokeWidth="1.5"
                />
                <text
                  x="478"
                  y="76"
                  textAnchor="middle"
                  fill={raceStatus === 'done' ? '#FFFFFF' : '#64748B'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  {raceStatus === 'done' ? 'LOCKED' : 'STANDBY'}
                </text>
                <text
                  x="478"
                  y="88"
                  textAnchor="middle"
                  fill={raceStatus === 'done' ? '#CCFBF1' : '#94A3B8'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                  fontWeight="700"
                >
                  {raceStatus === 'done' ? '11 MIN' : '-- MIN'}
                </text>
              </svg>
            </div>

            {/* Synchronized Time-to-Result Race Bars */}
            <div
              className="flex shrink-0 flex-col gap-2 rounded-xl px-3.5 py-2.5"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-sci flex items-center gap-1.5 text-[10px] font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                  <Clock size={12} style={{ color: 'var(--accent-secondary)' }} />
                  LIVE TIME-TO-RESULT RACE
                </span>
                <span
                  className="font-mono-sci rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: 'rgba(13, 148, 136, 0.12)',
                    color: '#0F766E',
                  }}
                >
                  10× FASTER TRIAGE
                </span>
              </div>

              {/* Track A: Nano-POC Bedside Chip */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Nano-POC Bedside Chip <span className="text-[10px] font-normal text-slate-500">(Sample → Nano-Sense → Result)</span>
                  </span>
                  <span className="font-mono-sci font-bold" style={{ color: '#0F766E' }}>
                    {raceStatus === 'done' ? '11 min · CRITICAL INTERVENTION SAVED' : raceStatus === 'running' ? 'Sensing...' : '11 min'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #4338CA, #0D9488)',
                      transformOrigin: 'left center',
                    }}
                    initial={{ scaleX: 0.08 }}
                    animate={{ scaleX: raceStatus === 'idle' ? 0.08 : 1 }}
                    transition={{ duration: raceStatus === 'running' ? 1.15 : 0.35, ease: EASE_SCI }}
                  />
                </div>
              </div>

              {/* Track B: Central Hospital Lab */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Central Hospital Lab <span className="text-[10px] font-normal text-slate-400">(Draw → Courier → Centrifuge → ELISA)</span>
                  </span>
                  <span className="font-mono-sci font-bold" style={{ color: '#B45309' }}>
                    {raceStatus === 'done' ? '120 min · DELAYED TRIAGE' : raceStatus === 'running' ? 'In Courier...' : '120 min'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-amber-500/75"
                    style={{ transformOrigin: 'left center' }}
                    initial={{ scaleX: 0.04 }}
                    animate={{ scaleX: raceStatus === 'idle' ? 0.04 : raceStatus === 'running' ? 0.38 : 0.84 }}
                    transition={{ duration: raceStatus === 'running' ? 2.4 : 0.4, ease: 'linear' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="multiplex-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* Action Header */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onKeyDown={stopArrowAndSpace}
                onClick={(e) => {
                  e.stopPropagation();
                  setPlasmaStatus((prev) => (prev === 'idle' ? 'flowing' : 'idle'));
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-all"
                style={{
                  backgroundColor: plasmaStatus === 'idle' ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                }}
              >
                {plasmaStatus === 'idle' ? <Play size={12} /> : <RotateCcw size={12} />}
                {plasmaStatus === 'idle' ? 'Flow Patient Plasma' : 'Reset Chip'}
              </button>

              <span
                className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase"
                style={{
                  backgroundColor:
                    plasmaStatus === 'done' ? 'rgba(13, 148, 136, 0.14)' : 'var(--bg-elevated)',
                  color: plasmaStatus === 'done' ? '#0F766E' : 'var(--text-secondary)',
                  border:
                    plasmaStatus === 'done'
                      ? '1px solid rgba(13, 148, 136, 0.42)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                {plasmaStatus === 'done' && <CheckCircle2 size={12} />}
                {plasmaStatus === 'done'
                  ? '3-MARKER SIGNATURE CONFIRMED · FALSE POSITIVES ↓'
                  : plasmaStatus === 'flowing'
                    ? 'SPLITTING ACROSS 3 SENSORS...'
                    : 'MULTIPLEX PANEL READY'}
              </span>
            </div>

            {/* 3-Channel Splitter SVG + Live Signal Bar Gauges */}
            <div
              className="grid min-h-0 flex-1 grid-cols-1 gap-3 rounded-xl p-3 sm:grid-cols-[56fr_44fr]"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.45)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {/* 3-Channel Microfluidic Chip SVG */}
              <div className="flex min-h-0 items-center justify-center rounded-xl bg-white/90 p-2">
                <svg
                  viewBox="0 0 340 190"
                  className="h-full max-h-[320px] w-full"
                  role="img"
                  aria-label="3-channel microfluidic splitter separating ctDNA, miRNA, and exosomes"
                >
                  {/* Main Plasma Inlet & Splitter Paths */}
                  <path
                    d="M 28 95 L 92 95 M 92 95 L 136 42 L 314 42 M 92 95 L 314 95 M 92 95 L 136 148 L 314 148"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 28 95 L 92 95 M 92 95 L 136 42 L 314 42 M 92 95 L 314 95 M 92 95 L 136 148 L 314 148"
                    fill="none"
                    stroke="#EEF2FF"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <circle cx="28" cy="95" r="18" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.6" />
                  <text x="28" y="97.5" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="700">
                    PLASMA
                  </text>

                  {/* 3 Distinct Nano-Sensing Pads */}
                  {BIO_MARKERS.map((bm, idx) => (
                    <g key={bm.id}>
                      <rect
                        x="212"
                        y={bm.y - 16}
                        width="88"
                        height="32"
                        rx="7"
                        fill="#FFFFFF"
                        stroke={bm.color}
                        strokeWidth={plasmaStatus === 'done' ? '2' : '1.3'}
                      />
                      <text
                        x="256"
                        y={bm.y - 2}
                        textAnchor="middle"
                        fill={bm.color}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                        fontWeight="700"
                      >
                        {bm.name}
                      </text>
                      <text
                        x="256"
                        y={bm.y + 10}
                        textAnchor="middle"
                        fill="#4B5563"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.5"
                      >
                        {bm.platform}
                      </text>

                      {/* Flowing Biomarker Particles */}
                      {plasmaStatus !== 'idle' && (
                        <>
                          <motion.g
                            initial={{ x: 28, y: 95, opacity: 0 }}
                            animate={{
                              x: [28, 92, 136, 200],
                              y: [95, 95, bm.y, bm.y],
                              opacity: [0, 1, 1, 0],
                            }}
                            transition={{ duration: 1.0, delay: idx * 0.1, ease: EASE_SCI }}
                          >
                            <circle cx="0" cy="0" r="5" fill={bm.color} stroke="#FFFFFF" strokeWidth="1.2" />
                          </motion.g>

                          <motion.g
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.35, delay: 0.75 + idx * 0.14 }}
                            style={{ transformOrigin: `204px ${bm.y}px` }}
                          >
                            <circle cx="204" cy={bm.y} r="5.5" fill={bm.color} stroke="#FFFFFF" strokeWidth="1.2" />
                          </motion.g>
                        </>
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              {/* 3 Synchronized Live Bar Gauges */}
              <div className="flex flex-col justify-center gap-3 rounded-xl bg-white/95 p-3.5" style={{ border: '1px solid var(--border-subtle)' }}>
                <span className="font-mono-sci text-[9.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  MULTIPLEX ARRAY READOUT
                </span>

                {BIO_MARKERS.map((bm, idx) => (
                  <div key={bm.id} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {bm.name}{' '}
                        <span className="font-mono-sci text-[10px] font-normal" style={{ color: 'var(--text-secondary)' }}>
                          ({bm.platform})
                        </span>
                      </span>
                      <span className="font-mono-sci text-[11px] font-bold" style={{ color: bm.color }}>
                        {plasmaStatus === 'idle' ? '0%' : bm.label}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: bm.color,
                          transformOrigin: 'left center',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: plasmaStatus === 'idle' ? 0.04 : bm.pct }}
                        transition={{ duration: 0.8, delay: plasmaStatus === 'idle' ? 0 : 0.4 + idx * 0.12, ease: EASE_SCI }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
