import { motion } from 'framer-motion';
import { Atom, Radio } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import QuantumDotSimulator from '../simulations/QuantumDotSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const KEY_POINTS = [
  {
    lead: 'Quantum Confinement:',
    text: 'Nanocrystal diameter (2–10 nm) tunes bandgap & emission color.',
  },
  {
    lead: 'Multiplexing Power:',
    text: 'Broad UV excitation + narrow emission tracks multiple biomarkers simultaneously.',
  },
  {
    lead: 'Biocompatible Shift:',
    text: 'Transitioning from heavy-metal CdSe/ZnS to green Carbon Dots (CQDs).',
  },
];

export default function Slide07_QuantumDots() {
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
          06 · 0D SEMICONDUCTOR NANOCRYSTALS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Quantum Dots (QDs) &amp; FRET Multiplexing
        </h2>
      </motion.div>

      {/* Main 2-Column Split (42% Left / 58% Right) */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:min-h-0 lg:grid-cols-[42fr_58fr]">
        {/* Left Column */}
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
              value="2–10 nm"
              label="SIZE"
              tone="primary"
              icon={Atom}
              className="w-full"
            />
            <MetricBadge
              value="~25–30 nm"
              label="EMISSION FWHM"
              tone="secondary"
              icon={Radio}
              className="w-full"
            />
          </div>

          <ImageHUD
            src="/assets/images/quantum_dots_uv.jpg"
            alt="Size-tunable quantum dot vials under UV excitation"
            badge="UV PHOTOLUMINESCENCE · 365 nm"
            caption="Size-tunable QD vials under a single UV excitation source"
            fillHeight
            className="lg:flex-1 lg:min-h-0"
          />
        </motion.div>

        {/* Right Column: Interactive Quantum Dot Simulator */}
        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <QuantumDotSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
