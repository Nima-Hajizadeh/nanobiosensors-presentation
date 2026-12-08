import { motion } from 'framer-motion';
import { AlertTriangle, Waves } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import CrisprAiFutureLab from '../simulations/CrisprAiFutureLab';
import { fadeUpItem, staggerContainer } from '../utils/motion';

export default function Slide18_NearTermFuture() {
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
          17 · ACT III · NEAR-TERM HORIZON (3–5 YEARS)
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Near-Term Breakthroughs: CRISPR, AI &amp; Wearables
        </h2>
      </motion.div>

      {/* Main 2-Column Split */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[60fr_40fr]">
        <motion.div variants={fadeUpItem} className="min-h-0">
          <CrisprAiFutureLab />
        </motion.div>

        <motion.div variants={fadeUpItem} className="flex min-h-0 flex-col justify-between gap-3">
          {/* Top Card: Painless ~400 µm Microneedles + Graphene E-Tattoos */}
          <GlassCard className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 p-4">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <h3 className="font-display text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>
                Microneedles &amp; Graphene E-Tattoos
              </h3>
              <span
                className="font-mono-sci shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[9.5px] font-bold"
                style={{ backgroundColor: 'rgba(13, 148, 136, 0.12)', color: '#0F766E' }}
              >
                PAINLESS · ZERO BLOOD DRAW
              </span>
            </div>

            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{ backgroundColor: 'rgba(238, 242, 255, 0.4)', border: '1px solid var(--border-subtle)' }}
            >
              <svg
                viewBox="0 0 340 174"
                className="h-full max-h-[300px] w-full"
                role="img"
                aria-label="Skin cross-section showing 400-micrometer painless microneedles sampling dermal ISF safely above nerves"
              >
                <rect x="16" y="30" width="308" height="22" rx="4" fill="#FEF3C7" fillOpacity="0.75" />
                <text x="24" y="44" fill="#92400E" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
                  STRATUM CORNEUM
                </text>

                <rect x="16" y="52" width="308" height="58" fill="#CCFBF1" fillOpacity="0.48" />
                <text x="24" y="76" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fontWeight="700">
                  DERMAL ISF
                </text>
                <text x="24" y="88" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                  (~400 µm)
                </text>

                <rect x="16" y="110" width="308" height="52" rx="4" fill="#FEE2E2" fillOpacity="0.48" />

                <path d="M 24 128 Q 65 114, 108 130 T 192 128 T 276 130 L 314 126" fill="none" stroke="#DC2626" strokeOpacity="0.55" strokeWidth="2.2" />
                <path d="M 24 140 Q 80 150, 136 138 T 248 142 L 314 138" fill="none" stroke="#D97706" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="4 3" />

                <rect x="148" y="140" width="170" height="17" rx="5" fill="rgba(255, 255, 255, 0.94)" />
                <text x="233" y="151.5" textAnchor="middle" fill="#991B1B" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fontWeight="700">
                  PAIN NERVES &amp; CAPILLARIES
                </text>

                <rect x="86" y="12" width="168" height="18" rx="6" fill="#4338CA" />
                <text x="170" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
                  MICRONEEDLE PATCH (~400 µm)
                </text>

                {[114, 152, 190, 228].map((nx, idx) => (
                  <g key={nx}>
                    <polygon points={`${nx - 9},30 ${nx + 9},30 ${nx},92`} fill="rgba(13, 148, 136, 0.34)" stroke="#0F766E" strokeWidth="1.6" />
                    <motion.g
                      animate={{ y: [96, 58], opacity: [0, 1, 0] }}
                      transition={{ duration: 1.7, repeat: Infinity, delay: idx * 0.35, ease: 'easeOut' }}
                    >
                      <circle cx={nx} cy="0" r="3.8" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1" />
                    </motion.g>
                  </g>
                ))}
              </svg>
            </div>

            <div
              className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-medium"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              <Waves size={15} style={{ color: 'var(--accent-primary)' }} />
              <span>
                <strong>Graphene E-Tattoos</strong> → Continuous sweat cortisol &amp; lactate
              </span>
            </div>
          </GlassCard>

          {/* Bottom Card: Concise Punchy Verily Lesson */}
          <GlassCard variant="alert" className="flex shrink-0 flex-col justify-center px-4 py-3.5">
            <div className="flex items-center gap-1.5">
              <AlertTriangle size={14} style={{ color: '#B45309' }} />
              <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: '#B45309' }}>
                VERILY LENS LESSON (HALTED 2018)
              </span>
            </div>
            <p className="mt-1.5 text-[12.5px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
              Tear glucose lags blood levels &amp; dilutes during reflex tearing → industry pivoted to <strong>ISF microneedles</strong>.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
