import { motion } from 'framer-motion';
import { Sparkles, Waves } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import LSPRSimulator from '../simulations/LSPRSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const KEY_POINTS = [
  {
    lead: 'LSPR Shift:',
    text: 'Aggregation shifts visible color from ruby red to blue-violet.',
  },
  {
    lead: 'Au–S Thiol Chemistry:',
    text: 'Facile covalent anchoring of DNA, aptamers & antibodies.',
  },
  {
    lead: 'Dual Sensing Role:',
    text: 'Instrument-free colorimetric LFAs & 10⁸× SERS hotspots.',
  },
];

export default function Slide05_GoldNanoparticles() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex h-full w-full flex-col gap-2.5 min-h-0"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-primary)' }}
        >
          04 · 0D PLASMONIC NANOMATERIALS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Gold Nanoparticles (AuNPs) &amp; LSPR
        </h2>
      </motion.div>

      {/* Main 2-Column Split (42% Left / 58% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[42fr_58fr]">
        {/* Left Column: 3 Scannable Points + 2 MetricBadges + Compact ImageHUD */}
        <motion.div
          variants={fadeUpItem}
          className="flex min-h-0 flex-col justify-between gap-2.5"
        >
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-2">
              {KEY_POINTS.map((item) => (
                <GlassCard key={item.lead} className="px-3.5 py-2.5">
                  <p className="text-xs leading-snug sm:text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                    <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {item.lead}
                    </strong>{' '}
                    {item.text}
                  </p>
                </GlassCard>
              ))}
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2">
              <MetricBadge
                value="10–40 nm"
                label="DIAMETER"
                tone="primary"
                icon={Sparkles}
                className="w-full"
              />
              <MetricBadge
                value="520 → 615 nm"
                label="PEAK SHIFT"
                tone="secondary"
                icon={Waves}
                className="w-full"
              />
            </div>
          </div>

          <div className="shrink-0">
            <ImageHUD
              src="/assets/images/aunp_tem.jpg"
              alt="Colloidal gold nanoparticles TEM micrograph"
              badge="TEM · 20 nm"
              caption="Colloidal AuNPs — Uniform plasmonic dispersion"
              aspectRatio="16 / 7.2"
            />
          </div>
        </motion.div>

        {/* Right Column: Interactive LSPR Simulator */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <LSPRSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
