import { motion } from 'framer-motion';
import { AlertTriangle, Droplets, Ruler } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import BiofoulingDebyeSimulator from '../simulations/BiofoulingDebyeSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const THREE_STEP_LOGIC = [
  {
    step: '01',
    title: 'Blood Salt (~150 mM)',
    text: 'Shrinks electrical sensing reach (λ_D) from 7.3 nm down to 0.7 nm.',
    color: '#4338CA',
    soft: 'var(--bg-elevated)',
  },
  {
    step: '02',
    title: 'Serum Proteins Coat Surface',
    text: 'Abundant Albumin & Fibrin block targets and flood noise.',
    color: '#B45309',
    soft: 'var(--danger-soft)',
  },
  {
    step: '03',
    title: 'Fix: 2 nm Aptamer + PEG',
    text: 'Pulls charges inside 0.7 nm & repels fouling → 88% signal.',
    color: '#0F766E',
    soft: 'rgba(13, 148, 136, 0.1)',
  },
];

export default function Slide12_BiofoulingDebye() {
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
          11 · ACT II · REAL-WORLD MATRIX BOTTLENECKS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          The Lab-to-Blood Crisis: Biofouling &amp; Debye Screening
        </h2>
      </motion.div>

      {/* Main 2-Column Split (39% Left / 61% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[39fr_61fr]">
        {/* Left Column: Core Gap Alert + Clear 3-Step Logic + MetricBadges */}
        <motion.div
          variants={fadeUpItem}
          className="flex min-h-0 flex-col justify-between gap-2.5"
        >
          <GlassCard variant="alert" className="shrink-0 p-3.5">
            <div className="flex items-center gap-1.5">
              <AlertTriangle size={15} style={{ color: '#B45309' }} />
              <span
                className="font-mono-sci text-[11px] font-bold uppercase tracking-wider"
                style={{ color: '#B45309' }}
              >
                THE 90% LAB-TO-CLINIC GAP
              </span>
            </div>
            <p className="mt-1 text-[13.5px] font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
              Sensors calibrated in clean PBS buffer drop to 8% signal in untreated whole blood.
            </p>
          </GlassCard>

          <div className="grid gap-2 lg:min-h-0 lg:flex-1 lg:grid-rows-3">
            {THREE_STEP_LOGIC.map((item) => (
              <GlassCard key={item.step} className="flex items-center gap-3 px-3.5 py-2.5">
                <span
                  className="font-mono-sci flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold"
                  style={{ backgroundColor: item.soft, color: item.color }}
                >
                  {item.step}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[13.5px] font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                    {item.text}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2">
            <MetricBadge
              value="~150 mM"
              label="Blood Ionic Strength"
              tone="danger"
              icon={Droplets}
              className="w-full"
            />
            <MetricBadge
              value="~0.7 nm"
              label="Debye Length (λ_D)"
              tone="primary"
              icon={Ruler}
              className="w-full"
            />
          </div>
        </motion.div>

        {/* Right Column: Simplified Larger Dual-Mechanism Simulator */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <BiofoulingDebyeSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
