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
      className="flex h-full w-full flex-col gap-2.5 min-h-0"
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
          </div>

          <div className="shrink-0">
            <ImageHUD
              src="/assets/images/cnt_graphene_sem.jpg"
              alt="1D CNT network and 2D graphene sheet SEM micrograph"
              badge="SEM · CARBON LATTICE"
              caption="1D CNT network & 2D graphene sheet morphology"
              aspectRatio="16 / 7.2"
            />
          </div>
        </motion.div>

        {/* Right Column: Interactive Carbon Nano Simulator */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <CarbonNanoSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
