import { motion } from 'framer-motion';
import { Eye, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import OpticalTransducerSimulator from '../simulations/OpticalTransducerSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const KEY_POINTS = [
  {
    lead: 'SPR / LSPR:',
    text: 'Real-time, label-free refractive index shift at metal-dielectric interfaces.',
  },
  {
    lead: 'SERS Hotspots:',
    text: 'Nanogap electric fields amplify vibrational fingerprints by 10⁸–10¹²×.',
  },
  {
    lead: 'Optical Trade-Off:',
    text: 'Attomolar lab sensitivity, but vulnerable to blood turbidity & autofluorescence.',
  },
];

export default function Slide10_Optical() {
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
          09 · ACT II · OPTICAL &amp; NANOPHOTONIC TRANSDUCERS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Optical Nanobiosensors: SPR &amp; SERS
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
              value="fM – aM"
              label="LoD"
              tone="primary"
              icon={Eye}
              className="w-full"
            />
            <MetricBadge
              value="10⁸–10¹²×"
              label="SERS EF"
              tone="secondary"
              icon={Sparkles}
              className="w-full"
            />
          </div>

          <ImageHUD
            src="/assets/images/sers_substrate_sem.jpg"
            alt="Engineered Au/Ag nanogap array SEM micrograph for SERS amplification"
            badge="SEM · SERS HOTSPOTS"
            caption="Engineered Au/Ag nanogap array for Raman amplification"
            fillHeight
            className="lg:flex-1 lg:min-h-0"
          />
        </motion.div>

        {/* Right Column: Interactive Optical Transducer Lab */}
        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <OpticalTransducerSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
