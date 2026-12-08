import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import CarbonNanoSimulator from '../simulations/CarbonNanoSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const KEY_POINTS = [
  {
    lead: '1D CNTs (SWCNT/MWCNT):',
    text: 'Ballistic nano-wires bridging buried enzyme active sites (DET).',
  },
  {
    lead: '2D Graphene:',
    text: 'Single-atom sp² honeycomb lattice with ultra-high BioFET mobility.',
  },
  {
    lead: 'rGO Advantage:',
    text: 'Balances oxygen anchoring groups (-COOH/-OH) with high conductivity.',
  },
];

export default function Slide06_CarbonNanomaterials() {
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
          05 · 1D &amp; 2D CARBON NANOSTRUCTURES
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Carbon Nanotubes (CNTs) &amp; Graphene / rGO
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
              value="DET Nano-Wire"
              label="1D CNT"
              tone="primary"
              icon={Zap}
              className="w-full"
            />
            <MetricBadge
              value="BioFET Channel"
              label="2D rGO"
              tone="secondary"
              icon={Cpu}
              className="w-full"
            />
          </div>

          <ImageHUD
            src="/assets/images/cnt_graphene_sem.jpg"
            alt="1D CNT network and 2D graphene sheet SEM micrograph"
            badge="SEM · CARBON LATTICE"
            caption="1D CNT network & 2D graphene sheet morphology"
            fillHeight
            className="lg:flex-1 lg:min-h-0"
          />
        </motion.div>

        {/* Right Column: Interactive Carbon Nano Simulator */}
        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <CarbonNanoSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
