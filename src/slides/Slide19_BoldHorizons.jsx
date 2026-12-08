import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import BoldHorizonsLab from '../simulations/BoldHorizonsLab';
import { fadeUpItem, staggerContainer, EASE_SCI } from '../utils/motion';

export default function Slide19_BoldHorizons() {
  const [ecoMode, setEcoMode] = useState('active'); // 'active' | 'degrade'
  const isDegrade = ecoMode === 'degrade';

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col gap-2.5 lg:h-full lg:min-h-0"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-secondary)' }}
        >
          18 · ACT III · BOLD HORIZONS (5–15 YEARS)
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Autonomous Care: Theranostics, Neuro-Sensing &amp; Green Nano
        </h2>
      </motion.div>

      {/* Main 2-Column Split (60% Left Rich Interactive Lab / 40% Right Green Nano & Paradigm Shift) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[60fr_40fr]">
        {/* Left Column */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <BoldHorizonsLab />
        </motion.div>

        {/* Right Column: 2 Balanced Stacked Cards */}
        <motion.div variants={fadeUpItem} className="flex min-h-0 flex-col justify-between gap-3">
          {/* Top Card (~60%): Green & Biodegradable Paper Microfluidics */}
          <GlassCard className="flex min-h-0 flex-1 flex-col justify-between gap-2 p-4">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Leaf size={14} style={{ color: '#0F766E' }} />
                <h3 className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  Green &amp; Biodegradable Nano-Platforms
                </h3>
              </div>

              <div
                className="inline-grid grid-cols-2 gap-0.5 rounded-lg p-0.5"
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
                    e.stopPropagation();
                  }
                }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEcoMode('active');
                  }}
                  className="cursor-pointer whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-semibold transition-all"
                  style={{
                    backgroundColor: !isDegrade ? '#FFFFFF' : 'transparent',
                    color: !isDegrade ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  Active Assay
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEcoMode('degrade');
                  }}
                  className="cursor-pointer whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-semibold transition-all"
                  style={{
                    backgroundColor: isDegrade ? '#FFFFFF' : 'transparent',
                    color: isDegrade ? '#0F766E' : 'var(--text-secondary)',
                  }}
                >
                  Eco-Degrade
                </button>
              </div>
            </div>

            {/* Cellulose Paper Microfluidic Strip SVG */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{
                backgroundColor: 'rgba(238, 242, 255, 0.4)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 340 150"
                className="h-full max-h-[215px] w-full"
                role="img"
                aria-label="Cellulose paper microfluidic strip with carbon quantum dots dissolving cleanly when composted"
              >
                {/* Paper Microfluidic Strip */}
                <motion.g
                  animate={{
                    opacity: isDegrade ? 0.38 : 1,
                    scale: isDegrade ? 0.94 : 1,
                  }}
                  transition={{ duration: 0.45, ease: EASE_SCI }}
                  style={{ transformOrigin: '170px 75px' }}
                >
                  <rect
                    x="36"
                    y="38"
                    width="268"
                    height="66"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={isDegrade ? '#0D9488' : '#CBD5E1'}
                    strokeDasharray={isDegrade ? '5 4' : 'none'}
                    strokeWidth="1.8"
                  />
                  {/* Wax Channel Flow */}
                  <path
                    d="M 62 71 L 214 71 M 214 71 L 244 54 L 274 54 M 214 71 L 244 88 L 274 88"
                    fill="none"
                    stroke="#0D9488"
                    strokeOpacity="0.45"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Capillary Sample Drop */}
                  <circle cx="62" cy="71" r="10" fill="#4338CA" fillOpacity="0.18" stroke="#4338CA" strokeWidth="1.4" />
                  {/* Carbon Quantum Dot Pads */}
                  <circle cx="274" cy="54" r="9" fill="#0D9488" />
                  <circle cx="274" cy="88" r="9" fill="#0D9488" />
                  <text x="148" y="57" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                    CELLULOSE PAPER + CARBON QDs
                  </text>
                </motion.g>

                {/* Dissolving Organic Cellulose Fiber Fragments in Eco-Degrade Mode */}
                {isDegrade && (
                  <g>
                    {[88, 134, 188, 242].map((fx, i) => (
                      <motion.g
                        key={fx}
                        initial={{ y: 70, opacity: 0 }}
                        animate={{ y: 92 + (i % 2) * 14, opacity: [0, 0.9, 0.4] }}
                        transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
                      >
                        <rect x={fx} y="0" width="14" height="4" rx="2" fill="#0D9488" />
                      </motion.g>
                    ))}
                  </g>
                )}

                {/* Bottom Status Pill inside SVG */}
                <rect
                  x="60"
                  y="116"
                  width="220"
                  height="22"
                  rx="11"
                  fill={isDegrade ? '#F0FDFA' : '#EEF2FF'}
                  stroke={isDegrade ? '#0D9488' : '#6366F1'}
                  strokeOpacity="0.45"
                />
                <text
                  x="170"
                  y="130"
                  textAnchor="middle"
                  fill={isDegrade ? '#0F766E' : '#312E81'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  {isDegrade ? 'COMPOSTABLE · ZERO E-WASTE' : 'ZERO HEAVY METALS · LOW COST'}
                </text>
              </svg>
            </div>
          </GlassCard>

          {/* Bottom Card (~37%): The 15-Year Paradigm Shift */}
          <GlassCard className="flex shrink-0 flex-col justify-center gap-2.5 p-4">
            <span className="font-mono-sci text-[9.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              THE 15-YEAR PARADIGM SHIFT
            </span>

            <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-xl px-2.5 py-2 text-center" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <div className="font-display text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                  Reactive Central Lab
                </div>
                <div className="font-mono-sci mt-0.5 text-[9.5px]" style={{ color: 'var(--text-secondary)' }}>
                  Episodic · Hours · Invasive
                </div>
              </div>

              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto flex h-8 w-8 rotate-90 items-center justify-center rounded-full text-white sm:rotate-0"
                style={{ background: 'linear-gradient(135deg, #4338CA, #0D9488)' }}
              >
                <ArrowRight size={15} />
              </motion.div>

              <div
                className="rounded-xl px-2.5 py-2 text-center"
                style={{
                  backgroundColor: 'rgba(13, 148, 136, 0.12)',
                  border: '1px solid rgba(13, 148, 136, 0.35)',
                }}
              >
                <div className="font-display text-xs font-extrabold" style={{ color: '#0F766E' }}>
                  Autonomous Care
                </div>
                <div className="font-mono-sci mt-0.5 text-[9.5px] font-semibold" style={{ color: '#0F766E' }}>
                  Continuous · Live · Custom
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
