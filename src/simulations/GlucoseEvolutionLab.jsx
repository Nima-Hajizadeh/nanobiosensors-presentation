import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const STAGES = [
  {
    id: 'gen1',
    tabLabel: '1st Gen · O₂',
    title: '1st Gen: Dissolved O₂ → H₂O₂',
    voltage: '+0.65 V (High Interference)',
    bannerText: 'O₂ DEFICIT + ASCORBATE / URIC ACID INTERFERENCE',
    bannerTone: 'amber',
    specs: {
      potential: '+0.65 V vs Ag/AgCl',
      path: 'O₂ → H₂O₂ Diffusion',
      safety: 'O₂-Limited · Noise',
      status: '1962 Lab Origin',
    },
  },
  {
    id: 'gen2',
    tabLabel: '2nd Gen · Mediators',
    title: '2nd Gen: Free Ferrocene Mediators',
    voltage: '+0.35 V vs Ag/AgCl',
    bannerText: 'FREE MEDIATORS LEACH OUT · IN VIVO TOXICITY RISK',
    bannerTone: 'amber',
    specs: {
      potential: '+0.35 V vs Ag/AgCl',
      path: 'Free Fc Shuttle',
      safety: 'Toxic Leach Risk',
      status: 'Fingerstick Strips',
    },
  },
  {
    id: 'gen3',
    tabLabel: '3rd Gen · Nano DET',
    title: '3rd Gen: Direct CNT/AuNP & Nanozymes',
    voltage: 'Low Potential DET',
    bannerText: 'DIRECT ELECTRON TRANSFER · NO MEDIATOR · DRY STABILITY',
    bannerTone: 'teal',
    specs: {
      potential: 'Direct DET (~0.1 V)',
      path: 'CNT / AuNP Bridge',
      safety: 'Zero Shuttle Leach',
      status: 'Next-Gen Nanozymes',
    },
  },
  {
    id: 'abbott',
    tabLabel: 'Abbott · Wired Os',
    title: 'Abbott FreeStyle Libre: Wired Osmium Hydrogel',
    voltage: '+0.04–0.10 V (Interference-Free)',
    bannerText: 'ZERO LEACHING · INTERFERENCE-FREE · 14-DAY FDA CLEARED',
    bannerTone: 'teal',
    specs: {
      potential: '+0.04–0.10 V Wired',
      path: 'Tethered Os²⁺/³⁺ Polymer',
      safety: 'Zero In Vivo Leach',
      status: 'MARD 7.8–9.2% CGM',
    },
  },
];

const GLUCOSE_MOLECULES = [
  { id: 'g1', startX: 160, endX: 195 },
  { id: 'g2', startX: 290, endX: 290 },
  { id: 'g3', startX: 420, endX: 385 },
];

export default function GlucoseEvolutionLab() {
  const [stageId, setStageId] = useState('abbott'); // Default to concrete commercial benchmark / easy comparison
  const stage = STAGES.find((s) => s.id === stageId) || STAGES[3];

  const stopKeys = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* 4-Stage Interactive Selector */}
      <div
        className="grid shrink-0 grid-cols-2 gap-1.5 rounded-xl p-1 sm:grid-cols-4"
        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        onKeyDown={stopKeys}
      >
        {STAGES.map((item) => {
          const isActive = item.id === stageId;
          const activeColor = item.bannerTone === 'teal' ? '#0F766E' : '#B45309';
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStageId(item.id);
              }}
              className="cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                color: isActive ? activeColor : 'var(--text-secondary)',
                boxShadow: isActive ? '0 2px 6px rgba(67, 56, 202, 0.14)' : 'none',
              }}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Central Electron-Transfer SVG Stage */}
      <div
        className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-xl p-2.5"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.45)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-1">
          <span className="font-display text-xs font-bold sm:text-[13px]" style={{ color: 'var(--text-primary)' }}>
            {stage.title}
          </span>
          <span
            className="font-mono-sci rounded-full px-2.5 py-0.5 text-[9.5px] font-bold"
            style={{
              backgroundColor: stage.bannerTone === 'teal' ? 'rgba(13, 148, 136, 0.12)' : 'var(--danger-soft)',
              color: stage.bannerTone === 'teal' ? '#0F766E' : '#B45309',
              border:
                stage.bannerTone === 'teal'
                  ? '1px solid rgba(13, 148, 136, 0.38)'
                  : '1px solid rgba(217, 119, 6, 0.4)',
            }}
          >
            {stage.bannerText}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center">
          <svg
            viewBox="0 0 580 220"
            className="h-full max-h-[380px] w-full"
            role="img"
            aria-label={`Glucose sensing electron transfer mechanism for ${stage.title}`}
          >
            <rect x="24" y="10" width="532" height="172" rx="10" fill="#FFFFFF" fillOpacity="0.86" stroke="#DDD6FE" strokeWidth="1" />
            <text x="38" y="27" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              INTERSTITIAL FLUID · GLUCOSE (3.9–22 mM / 70–400 mg/dL)
            </text>

            {/* Incoming Glucose Molecules */}
            {GLUCOSE_MOLECULES.map((g, idx) => (
              <motion.g
                key={`${stageId}-${g.id}`}
                animate={{ x: [g.startX, g.endX], y: [36, 82], opacity: [0, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.65, ease: 'linear' }}
              >
                <rect x="-18" y="-9" width="36" height="18" rx="9" fill="#4338CA" fillOpacity="0.14" stroke="#4338CA" strokeWidth="1.2" />
                <text x="0" y="3" textAnchor="middle" fill="#312E81" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  Glc
                </text>
              </motion.g>
            ))}

            {/* Stage 4: Abbott Wired Osmium Hydrogel Mesh */}
            {stageId === 'abbott' && (
              <g>
                <rect
                  x="56"
                  y="76"
                  width="468"
                  height="106"
                  rx="12"
                  fill="rgba(13, 148, 136, 0.1)"
                  stroke="#0D9488"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                {[120, 205, 290, 375, 460].map((cx, i) => (
                  <g key={cx}>
                    <path
                      d={`M ${cx - 20} 118 Q ${cx} 148, ${cx - 10} 182 M ${cx + 20} 118 Q ${cx} 150, ${cx + 10} 182`}
                      fill="none"
                      stroke="#0D9488"
                      strokeOpacity="0.55"
                      strokeWidth="2"
                    />
                    <circle cx={cx} cy="146" r="10" fill="#4338CA" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={cx} y="149.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                      Os
                    </text>
                    <motion.g
                      animate={{ y: [120, 146, 178], opacity: [0, 1, 0] }}
                      transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.22, ease: EASE_SCI }}
                    >
                      <circle cx={cx} cy="0" r="4.5" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1" />
                    </motion.g>
                  </g>
                ))}
                <rect x="116" y="160" width="348" height="16" rx="6" fill="rgba(255,255,255,0.94)" stroke="#0D9488" strokeOpacity="0.4" />
                <text x="290" y="171" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="700">
                  CROSSLINKED Os²⁺/³⁺ HYDROGEL (TETHERED WIRE · ZERO LEACH)
                </text>
              </g>
            )}

            {/* Central Catalytic Enzyme Capsules */}
            {[160, 290, 420].map((ex, i) => (
              <g key={ex}>
                <rect
                  x={ex - 44}
                  y="86"
                  width="88"
                  height="32"
                  rx="14"
                  fill={stageId === 'gen3' ? '#F0FDFA' : '#EEF2FF'}
                  stroke={stageId === 'gen3' || stageId === 'abbott' ? '#0D9488' : '#4338CA'}
                  strokeWidth="1.8"
                />
                <text x={ex} y="105" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  {stageId === 'gen3' ? (i === 1 ? 'CuO Nanozyme' : 'GOx + CNT') : 'GOx Enzyme'}
                </text>
              </g>
            ))}

            {/* Stage 1: O2 -> H2O2 + Interferents */}
            {stageId === 'gen1' && (
              <g>
                {[160, 290, 420].map((ex, idx) => (
                  <g key={ex}>
                    <motion.g
                      animate={{ x: [ex - 36, ex - 6], y: [56, 86], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.0, repeat: Infinity, delay: idx * 0.4 }}
                    >
                      <circle cx="0" cy="0" r="8" fill="#6366F1" fillOpacity="0.22" stroke="#4338CA" strokeWidth="1.2" />
                      <text x="0" y="3" textAnchor="middle" fill="#312E81" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                        O₂
                      </text>
                    </motion.g>
                    <motion.g
                      animate={{ y: [122, 176], opacity: [0, 1, 0.2] }}
                      transition={{ duration: 1.9, repeat: Infinity, delay: idx * 0.45 }}
                    >
                      <rect x={ex - 18} y="-9" width="36" height="18" rx="9" fill="#FFF7ED" stroke="#D97706" strokeWidth="1.5" />
                      <text x={ex} y="3" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fontWeight="700">
                        H₂O₂
                      </text>
                    </motion.g>
                  </g>
                ))}
                <motion.g animate={{ x: [492, 442], y: [152, 178], opacity: [0.45, 1, 0.45] }} transition={{ duration: 2.3, repeat: Infinity }}>
                  <rect x="-48" y="-9" width="96" height="18" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.1" />
                  <text x="0" y="3" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                    Ascorbate Noise
                  </text>
                </motion.g>
              </g>
            )}

            {/* Stage 2: Free Mediators Shuttling & Leaching Out */}
            {stageId === 'gen2' && (
              <g>
                {[160, 290, 420].map((ex, idx) => (
                  <g key={ex}>
                    <motion.g
                      animate={{ y: [126, 172, 126] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: idx * 0.3, ease: 'easeInOut' }}
                    >
                      <circle cx={ex} cy="0" r="9" fill="#4338CA" stroke="#FFFFFF" strokeWidth="1.4" />
                      <text x={ex} y="3" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                        Fc
                      </text>
                    </motion.g>
                    <motion.g
                      animate={{ x: [ex - 64, ex - 82], y: [122, 26], opacity: [0.95, 0] }}
                      transition={{ duration: 2.3, repeat: Infinity, delay: idx * 0.65, ease: 'easeOut' }}
                    >
                      <circle cx="0" cy="0" r="8" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.2" />
                      <text x="0" y="2.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
                        Fc!
                      </text>
                    </motion.g>
                  </g>
                ))}
                <text x="542" y="42" textAnchor="end" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  MEDIATOR LEACHING ↑
                </text>
              </g>
            )}

            {/* Stage 3: Conductive CNT / AuNP Bridges + Direct Electron Transfer */}
            {stageId === 'gen3' && (
              <g>
                {[160, 290, 420].map((ex, idx) => (
                  <g key={ex}>
                    <rect x={ex - 5} y="118" width="10" height="64" rx="3" fill="#0F766E" fillOpacity="0.22" stroke="#0D9488" strokeWidth="1.5" />
                    <circle cx={ex} cy="150" r="6" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
                    {[0, 0.45].map((delayOff, j) => (
                      <motion.g
                        key={j}
                        animate={{ y: [120, 178], opacity: [0, 1, 0.2] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.22 + delayOff, ease: 'linear' }}
                      >
                        <circle cx={ex} cy="0" r="5" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.2" />
                        <text x={ex} y="2.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
                          e⁻
                        </text>
                      </motion.g>
                    ))}
                  </g>
                ))}
                <rect x="310" y="140" width="94" height="26" rx="6" fill="rgba(255,255,255,0.92)" stroke="#0D9488" strokeOpacity="0.35" />
                <text x="357" y="151" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fontWeight="700">
                  CNT / AuNP
                </text>
                <text x="357" y="161" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                  DET BRIDGE
                </text>
              </g>
            )}

            {/* Electrode Surface */}
            <rect x="24" y="182" width="532" height="30" rx="8" fill={stage.bannerTone === 'teal' ? '#0F766E' : '#312E81'} />
            <text x="290" y="201" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
              {`ELECTRODE POTENTIAL: ${stage.voltage}`}
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Concrete Spec Strip */}
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: 'POTENTIAL', val: stage.specs.potential },
          { label: 'ELECTRON PATH', val: stage.specs.path },
          { label: 'IN VIVO SAFETY', val: stage.specs.safety },
          { label: 'BENCHMARK', val: stage.specs.status },
        ].map((spec) => (
          <div
            key={spec.label}
            className="flex flex-col rounded-xl px-3 py-2"
            style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <span className="font-mono-sci text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              {spec.label}
            </span>
            <span
              className="font-mono-sci mt-0.5 text-[11px] font-bold leading-tight"
              style={{ color: stage.bannerTone === 'teal' ? '#0F766E' : 'var(--accent-primary)' }}
            >
              {spec.val}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
