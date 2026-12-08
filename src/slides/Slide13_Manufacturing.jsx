import { motion } from 'framer-motion';
import { Sliders, Coins, ThermometerSnowflake } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScaleUpYieldVisual from '../simulations/ScaleUpYieldVisual';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const HURDLE_CARDS = [
  {
    icon: Sliders,
    title: 'Batch Variability',
    desc: 'Target CV <5% vs ±18% raw drift from nanoscale defects.',
    accent: 'var(--accent-primary)',
    softBg: 'var(--bg-elevated)',
  },
  {
    icon: Coins,
    title: 'Fabrication Cost',
    desc: '$120 e-beam lab chip must scale to <$1 roll-to-roll strips.',
    accent: 'var(--accent-secondary)',
    softBg: 'rgba(13, 148, 136, 0.1)',
  },
  {
    icon: ThermometerSnowflake,
    title: 'Shelf-Life Stability',
    desc: 'Enzymes & antibodies need cold chain vs dry aptamers.',
    accent: '#B45309',
    softBg: 'var(--danger-soft)',
  },
];

export default function Slide13_Manufacturing() {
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
          style={{ color: 'var(--accent-danger)' }}
        >
          12 · ACT II · SCALABILITY &amp; STABILITY
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          From 1 Lab Prototype to 10 Million Strips
        </h2>
      </motion.div>

      {/* Main 2-Column Split (38% Left / 62% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[38fr_62fr]">
        {/* Left Column: 3 Roomy Quantitative Hurdle Cards */}
        <motion.div variants={fadeUpItem} className="grid gap-3 lg:min-h-0 lg:grid-rows-3">
          {HURDLE_CARDS.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="flex items-center gap-3.5 px-4 py-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: item.softBg, color: item.accent }}
                >
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </motion.div>

        {/* Right Column: Animated Lab-to-Factory Roll-to-Roll Line */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <ScaleUpYieldVisual />
        </motion.div>
      </div>
    </motion.div>
  );
}
