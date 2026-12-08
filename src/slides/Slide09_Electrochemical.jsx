import { motion } from 'framer-motion';
import { Activity, Droplets } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import ElectrochemicalSimulator from '../simulations/ElectrochemicalSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const KEY_POINTS = [
  {
    lead: 'Amperometric:',
    text: 'Measures redox current proportional to analyte concentration.',
  },
  {
    lead: 'Impedimetric (EIS):',
    text: 'Label-free charge-transfer resistance (Rct) shift upon binding.',
  },
  {
    lead: 'Nano-BioFET:',
    text: 'Biomolecule surface charge gates graphene/nanowire conductance in real time.',
  },
];

export default function Slide09_Electrochemical() {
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
          08 · ACT II · ELECTROCHEMICAL TRANSDUCERS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Electrochemical Nanobiosensors
        </h2>
      </motion.div>

      {/* Main 2-Column Split (41% Left / 59% Right) */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:min-h-0 lg:grid-cols-[41fr_59fr]">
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
              value="pM – fM"
              label="LoD"
              tone="primary"
              icon={Activity}
              className="w-full"
            />
            <MetricBadge
              value="Whole-Blood Ready"
              label="MATRIX"
              tone="secondary"
              icon={Droplets}
              className="w-full"
            />
          </div>

          <ImageHUD
            src="/assets/images/screen_printed_electrode.jpg"
            alt="Miniaturized screen-printed 3-electrode electrochemical biosensor chip"
            badge="SPE · 3-ELECTRODE CHIP"
            caption="Miniaturized screen-printed electrochemical biosensor strip"
            fillHeight
            className="lg:flex-1 lg:min-h-0"
          />
        </motion.div>

        {/* Right Column: Interactive 3-Tab Electrochemical Lab */}
        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <ElectrochemicalSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
