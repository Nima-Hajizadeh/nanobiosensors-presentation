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
      className="flex h-full w-full flex-col gap-2.5 min-h-0"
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
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[41fr_59fr]">
        {/* Left Column */}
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
          </div>

          <div className="shrink-0">
            <ImageHUD
              src="/assets/images/sers_substrate_sem.jpg"
              alt="Engineered Au/Ag nanogap array SEM micrograph for SERS amplification"
              badge="SEM · SERS HOTSPOTS"
              caption="Engineered Au/Ag nanogap array for Raman amplification"
              aspectRatio="16 / 7.2"
            />
          </div>
        </motion.div>

        {/* Right Column: Interactive Optical Transducer Lab */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <OpticalTransducerSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
