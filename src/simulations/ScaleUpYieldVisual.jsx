import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Cpu, Factory } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const CONVEYOR_STRIPS = [
  { id: 1, x: 40, drift: false },
  { id: 2, x: 120, drift: false },
  { id: 3, x: 200, drift: true },
  { id: 4, x: 280, drift: false },
  { id: 5, x: 360, drift: false },
  { id: 6, x: 440, drift: true },
];

export default function ScaleUpYieldVisual() {
  const [mode, setMode] = useState('factory'); // 'lab' | 'factory'
  const isFactory = mode === 'factory';

  const stopKeys = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-3 p-4 lg:h-full lg:min-h-0">
      {/* Mode Toggle Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <span className="font-mono-sci text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          LAB-TO-FACTORY SCALE-UP SIMULATOR
        </span>

        <div
          className="inline-grid grid-cols-2 gap-1 rounded-xl p-1"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          onKeyDown={stopKeys}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('lab');
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
            style={{
              backgroundColor: !isFactory ? '#FFFFFF' : 'transparent',
              color: !isFactory ? 'var(--accent-secondary)' : 'var(--text-secondary)',
              boxShadow: !isFactory ? '0 2px 6px rgba(13, 148, 136, 0.16)' : 'none',
            }}
          >
            <Cpu size={13} />
            Lab Craftsmanship (1 Chip)
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('factory');
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
            style={{
              backgroundColor: isFactory ? '#FFFFFF' : 'transparent',
              color: isFactory ? 'var(--accent-primary)' : 'var(--text-secondary)',
              boxShadow: isFactory ? '0 2px 6px rgba(67, 56, 202, 0.18)' : 'none',
            }}
          >
            <Factory size={13} />
            Roll-to-Roll Factory Line
          </button>
        </div>
      </div>

      {/* Interactive Stage */}
      <div
        className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-3"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.45)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <AnimatePresence mode="wait">
          {!isFactory ? (
            <motion.div
              key="lab-craft"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_SCI }}
              className="flex h-full w-full flex-col items-center justify-center gap-4"
            >
              <svg viewBox="0 0 540 200" className="h-full max-h-[260px] w-full" role="img" aria-label="Single hand-calibrated e-beam laboratory sensor chip">
                <rect x="110" y="24" width="320" height="150" rx="20" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.2" />
                <rect x="144" y="54" width="252" height="90" rx="12" fill="#F0FDFA" stroke="#0D9488" strokeOpacity="0.4" />
                <line x1="168" y1="99" x2="235" y2="99" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" />
                <line x1="305" y1="99" x2="372" y2="99" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" />
                <motion.g
                  animate={{ scale: [0.95, 1.06, 0.95] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '270px 99px' }}
                >
                  <rect x="235" y="75" width="70" height="48" rx="10" fill="rgba(13, 148, 136, 0.22)" stroke="#0D9488" strokeWidth="2.2" />
                  <circle cx="270" cy="99" r="10" fill="#0D9488" />
                </motion.g>
                <text x="270" y="43" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                  E-BEAM LITHOGRAPHY · SINGLE CALIBRATED PROTOTYPE
                </text>
                <text x="270" y="162" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  INDIVIDUALLY TESTED · 1 CHIP / HOUR
                </text>
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="factory-line"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_SCI }}
              className="flex h-full w-full flex-col items-center justify-center"
            >
              <svg viewBox="0 0 560 210" className="h-full max-h-[270px] w-full" role="img" aria-label="Animated roll-to-roll factory printing and optical QC inspection line">
                <defs>
                  <clipPath id="beltClip">
                    <rect x="114" y="88" width="414" height="60" rx="8" />
                  </clipPath>
                </defs>

                {/* Web Supply Reel + Feeder Web */}
                <line x1="90" y1="118" x2="108" y2="118" stroke="#4338CA" strokeWidth="3" />
                <circle cx="56" cy="118" r="32" fill="#EEF2FF" stroke="#4338CA" strokeWidth="2.4" />
                <circle cx="56" cy="118" r="11" fill="#4338CA" />
                <text x="56" y="166" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  SUBSTRATE REEL
                </text>

                {/* Screen-Print / Nano-Ink Roller */}
                <rect x="128" y="34" width="84" height="34" rx="8" fill="#4338CA" />
                <text x="170" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  ROLL PRINT
                </text>
                <line x1="170" y1="68" x2="170" y2="86" stroke="#4338CA" strokeWidth="2" strokeDasharray="3 2" />

                {/* Optical QC Laser Gate */}
                <rect x="336" y="34" width="106" height="34" rx="8" fill="#0F766E" />
                <text x="389" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  LASER QC (&lt;5% CV)
                </text>
                <line x1="389" y1="68" x2="389" y2="86" stroke="#0D9488" strokeWidth="2.2" />

                {/* Conveyor Web Track */}
                <rect x="108" y="86" width="426" height="64" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />

                {/* Moving Printed Strips Along Conveyor Belt (GPU x transform) */}
                <g clipPath="url(#beltClip)">
                  <motion.g
                    animate={{ x: [0, 80] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  >
                    {CONVEYOR_STRIPS.map((strip) => (
                      <g key={strip.id} transform={`translate(${strip.x}, 95)`}>
                        <rect
                          x="0"
                          y="0"
                          width="56"
                          height="46"
                          rx="8"
                          fill={strip.drift ? '#FFF7ED' : '#F0FDFA'}
                          stroke={strip.drift ? '#D97706' : '#0D9488'}
                          strokeWidth="1.8"
                        />
                        <rect x="10" y="10" width="36" height="8" rx="3" fill={strip.drift ? '#D97706' : '#0D9488'} opacity="0.75" />
                        <text
                          x="28"
                          y="34"
                          textAnchor="middle"
                          fill={strip.drift ? '#B45309' : '#0F766E'}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.5"
                          fontWeight="700"
                        >
                          {strip.drift ? 'DRIFT' : 'ON-SPEC'}
                        </text>
                      </g>
                    ))}
                  </motion.g>
                </g>

                {/* Active Laser QC Scan Line Inside Track */}
                <motion.line
                  x1="389"
                  y1="88"
                  x2="389"
                  y2="148"
                  stroke="#0D9488"
                  strokeWidth="2.5"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />

                {/* Bottom Yield & Drift Readout */}
                <text x="312" y="180" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                  RAW NANO-PRINT LINE: ~67% YIELD · ±18% DRIFT WITHOUT INLINE CALIBRATION
                </text>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4 Crisp Live Metrics Bar */}
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          {
            label: 'BATCH VARIANCE',
            value: isFactory ? '±18% (Target <5%)' : '±1.2% (Hand-Tuned)',
            warn: isFactory,
          },
          {
            label: 'UNIT COST',
            value: isFactory ? '<$1 / strip' : '~$120 / chip',
            warn: false,
          },
          {
            label: 'THROUGHPUT',
            value: isFactory ? '10,000+ / hr' : '1 chip / hr',
            warn: false,
          },
          {
            label: 'SHELF STABILITY',
            value: isFactory ? '12–24 mo (Dry)' : '4°C Wet Lab',
            warn: false,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="flex flex-col rounded-xl px-3 py-2"
            style={{
              backgroundColor: kpi.warn ? 'var(--danger-soft)' : 'var(--bg-elevated)',
              border: kpi.warn ? '1px solid rgba(217, 119, 6, 0.4)' : '1px solid var(--border-subtle)',
            }}
          >
            <span className="font-mono-sci flex items-center gap-1 text-[9.5px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
              {kpi.warn ? <AlertTriangle size={10} style={{ color: '#B45309' }} /> : <CheckCircle2 size={10} style={{ color: '#0F766E' }} />}
              {kpi.label}
            </span>
            <span
              className="font-mono-sci mt-0.5 text-[11.5px] font-bold"
              style={{ color: kpi.warn ? '#B45309' : 'var(--text-primary)' }}
            >
              {kpi.value}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
