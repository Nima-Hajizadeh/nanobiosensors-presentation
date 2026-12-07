import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ImageHUD from '../components/ImageHUD';
import NanoporeMiniVisual from '../simulations/NanoporeMiniVisual';
import { fadeUpItem, staggerContainer } from '../utils/motion';

export default function Slide15_IndustryLeaders1() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex h-full min-h-0 w-full flex-col gap-2.5"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-secondary)' }}
        >
          14 · ACT III · INDUSTRY PIONEERS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Real-World Pioneers: Oxford Nanopore &amp; Paragraf
        </h2>
      </motion.div>

      {/* Main Symmetrical 2-Column Showcase */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Left Card: Oxford Nanopore */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <GlassCard className="flex h-full min-h-0 flex-col justify-between gap-3 p-4">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <h3 className="font-display text-xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Oxford Nanopore
              </h3>
              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(13, 148, 136, 0.12)',
                  color: '#0F766E',
                  border: '1px solid rgba(13, 148, 136, 0.35)',
                }}
              >
                CLINICAL &amp; FIELD READY
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-[48fr_52fr] items-stretch gap-3">
              <div className="flex min-h-0 items-center justify-center">
                <ImageHUD
                  src="/assets/images/oxford_minion.jpg"
                  alt="Oxford Nanopore MinION USB-sized DNA sequencer hardware"
                  badge="HARDWARE · MINION"
                  caption="USB-sized real-time sequencer"
                  aspectRatio="4 / 4.4"
                  className="w-full"
                />
              </div>
              <NanoporeMiniVisual />
            </div>

            <div
              className="flex shrink-0 flex-col gap-1 rounded-xl px-4 py-2.5"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Mechanism:
                </strong>{' '}
                Ionic current shifts read single-molecule DNA/RNA live.
              </p>
              <p className="text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                <strong className="font-semibold" style={{ color: '#0F766E' }}>
                  Impact:
                </strong>{' '}
                Pocket-sized pathogen &amp; outbreak ID outside central labs.
              </p>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Card: Paragraf (UK) */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <GlassCard className="flex h-full min-h-0 flex-col justify-between gap-3 p-4">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <h3 className="font-display text-xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Paragraf (UK)
              </h3>
              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                SOLVING ACT II SCALE
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-[48fr_52fr] items-stretch gap-3">
              <div className="flex min-h-0 items-center justify-center">
                <ImageHUD
                  src="/assets/images/paragraf_wafer.jpg"
                  alt="Wafer-scale patterned semiconductor graphene BioFET substrate"
                  badge="HARDWARE · WAFER"
                  caption="Wafer-scale BioFET substrate"
                  aspectRatio="4 / 4.4"
                  className="w-full"
                />
              </div>

              <div
                className="flex h-full min-h-0 flex-col justify-between gap-2 rounded-2xl p-3"
                style={{
                  backgroundColor: 'rgba(238, 242, 255, 0.5)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex shrink-0 items-center justify-between">
                  <span className="font-mono-sci text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                    DIRECT CVD WAFER GROWTH
                  </span>
                  <Sparkles size={12} style={{ color: 'var(--accent-secondary)' }} />
                </div>

                <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-white/90 px-2 py-1">
                  <svg
                    viewBox="0 0 210 132"
                    className="h-full max-h-[250px] w-full"
                    role="img"
                    aria-label="Silicon wafer uniformly coated with directly grown graphene BioFET dies"
                  >
                    <defs>
                      <clipPath id="waferClip2">
                        <circle cx="105" cy="66" r="50" />
                      </clipPath>
                    </defs>

                    <circle cx="105" cy="66" r="54" fill="#EEF2FF" stroke="#4338CA" strokeOpacity="0.45" strokeWidth="1.6" />
                    <circle cx="105" cy="66" r="50" fill="#FFFFFF" stroke="#0D9488" strokeOpacity="0.5" strokeWidth="1.3" />

                    <motion.g
                      clipPath="url(#waferClip2)"
                      style={{ transformOrigin: '105px 66px' }}
                      animate={{ scale: [0.96, 1.01, 0.96], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {[-2, -1, 0, 1, 2].map((row) =>
                        [-2, -1, 0, 1, 2].map((col) => (
                          <rect
                            key={`${row}-${col}`}
                            x={97 + col * 19}
                            y={58 + row * 19}
                            width="15"
                            height="15"
                            rx="3"
                            fill="rgba(13, 148, 136, 0.18)"
                            stroke="#0D9488"
                            strokeWidth="1.1"
                          />
                        ))
                      )}
                    </motion.g>

                    <line x1="88" y1="118" x2="122" y2="118" stroke="#4338CA" strokeWidth="2.8" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-center gap-1.5">
                  <span
                    className="font-mono-sci inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-bold"
                    style={{ color: '#0F766E', border: '1px solid rgba(13, 148, 136, 0.35)' }}
                  >
                    <CheckCircle2 size={10} />
                    ZERO POLYMER TRANSFER
                  </span>
                  <span
                    className="font-mono-sci rounded-full bg-white px-2.5 py-0.5 text-[9px] font-bold"
                    style={{ color: 'var(--accent-primary)', border: '1px solid var(--border-subtle)' }}
                  >
                    &lt;5% BATCH CV
                  </span>
                </div>
              </div>
            </div>

            <div
              className="flex shrink-0 flex-col gap-1 rounded-xl px-4 py-2.5"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Breakthrough:
                </strong>{' '}
                Contamination-free industrial graphene grown directly on wafers.
              </p>
              <p className="text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                <strong className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  Impact:
                </strong>{' '}
                Enables uniform, mass-produced BioFET diagnostic chips.
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
