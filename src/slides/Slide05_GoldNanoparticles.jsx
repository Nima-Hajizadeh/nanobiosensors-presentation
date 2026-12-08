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
      className="flex w-full flex-col gap-3 lg:h-full lg:min-h-0 lg:gap-2.5"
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
      <div className="grid flex-1 grid-cols-1 gap-4 lg:min-h-0 lg:grid-cols-[42fr_58fr]">
        {/* Left Column: 3 Scannable Points + 2 MetricBadges + Equalized ImageHUD */}
        <motion.div
          variants={fadeUpItem}
          className="flex flex-col gap-2.5 lg:min-h-0"
        >
          <div className="flex shrink-0 flex-col gap-2">
            {KEY_POINTS.map((item) => (
              <GlassCard key={item.lead} className="px-4 py-3">
                <p className="text-[13px] leading-snug lg:text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                  <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {item.lead}
                  </strong>{' '}
                  {item.text}
                </p>
              </GlassCard>
            ))}
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2.5">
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

          <ImageHUD
            src="/assets/images/aunp_tem.jpg"
            alt="Colloidal gold nanoparticles TEM micrograph"
            badge="TEM · 20 nm"
            caption="Colloidal AuNPs — Uniform plasmonic dispersion"
            fillHeight
            className="lg:flex-1 lg:min-h-0"
          />
        </motion.div>

        {/* Right Column: Interactive LSPR Simulator */}
        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <LSPRSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
