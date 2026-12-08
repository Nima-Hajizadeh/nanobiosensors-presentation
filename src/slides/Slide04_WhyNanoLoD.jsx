import { motion } from 'framer-motion';
import {
  LodLogarithmicSpectrum,
  SurfaceSubdivisionSimulator,
} from '../simulations/NanoScaleAdvantage';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const ANALYTICAL_METRICS = [
  { key: 'LoD', desc: 'Lowest detectable target' },
  { key: 'Selectivity', desc: 'Rejects interferents' },
  { key: 'Linear Range', desc: 'Quantifiable span' },
  { key: 'Reproducibility', desc: 'Batch consistency' },
];

export default function Slide04_WhyNanoLoD() {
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
          style={{ color: 'var(--accent-primary)' }}
        >
          03 · THE NANOSCALE ADVANTAGE
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Why Nanoscale Rewrites Detection Limits
        </h2>
      </motion.div>

      {/* Main 2-Column Split (44% Left / 56% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[44fr_56fr]">
        <motion.div variants={fadeUpItem} className="min-h-0">
          <SurfaceSubdivisionSimulator />
        </motion.div>

        <motion.div variants={fadeUpItem} className="min-h-0">
          <LodLogarithmicSpectrum />
        </motion.div>
      </div>

      {/* Ultra-Slim Bottom Strip: 4 Key Analytical Metrics */}
      <motion.div
        variants={fadeUpItem}
        className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {ANALYTICAL_METRICS.map((m) => (
          <div
            key={m.key}
            className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              backdropFilter: 'var(--surface-backdrop)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span className="font-mono-sci font-bold" style={{ color: 'var(--accent-primary)' }}>
              {m.key}
            </span>
            <span style={{ color: 'var(--border-subtle)' }}>·</span>
            <span className="truncate font-medium" style={{ color: 'var(--text-secondary)' }}>
              {m.desc}
            </span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
