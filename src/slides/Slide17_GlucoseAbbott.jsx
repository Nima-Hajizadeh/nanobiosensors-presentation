import { motion } from 'framer-motion';
import { Droplets, Zap, ShieldCheck } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ImageHUD from '../components/ImageHUD';
import MetricBadge from '../components/MetricBadge';
import GlucoseEvolutionLab from '../simulations/GlucoseEvolutionLab';
import { fadeUpItem, staggerContainer } from '../utils/motion';

export default function Slide17_GlucoseAbbott() {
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
          style={{ color: 'var(--accent-secondary)' }}
        >
          16 · ACT III · COMMERCIAL BENCHMARK &amp; GENERATIONS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Glucose Sensing Evolution &amp; Abbott FreeStyle Libre
        </h2>
      </motion.div>

      {/* Main 2-Column Split (38% Left / 62% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[38fr_62fr]">
        {/* Left Column: Real Hardware Photo + Concrete Quantitative Benchmark Card */}
        <motion.div variants={fadeUpItem} className="flex min-h-0 flex-col justify-between gap-2.5">
          <div className="shrink-0">
            <ImageHUD
              src="/assets/images/freestyle_libre.jpg"
              alt="Abbott FreeStyle Libre continuous glucose monitoring wearable sensor disc"
              badge="CGM · 14-DAY WEARABLE"
              caption="Abbott FreeStyle Libre — Wired Osmium CGM"
              aspectRatio="16 / 8.8"
            />
          </div>

          <GlassCard
            className="flex flex-1 flex-col justify-center gap-2 px-4 py-3"
            style={{
              backgroundColor: 'rgba(238, 242, 255, 0.55)',
              border: '1.5px solid rgba(67, 56, 202, 0.3)',
            }}
          >
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={15} style={{ color: 'var(--accent-primary)' }} />
              <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                COMMERCIAL SPECS &amp; MECHANISM
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 font-mono-sci text-[11px]">
              <div className="rounded-lg bg-white/90 px-2.5 py-1.5" style={{ border: '1px solid var(--border-subtle)' }}>
                <div className="text-[9px] font-semibold" style={{ color: 'var(--text-secondary)' }}>WEAR / FILAMENT</div>
                <div className="font-bold" style={{ color: '#0F766E' }}>14 days · 5 mm ISF</div>
              </div>
              <div className="rounded-lg bg-white/90 px-2.5 py-1.5" style={{ border: '1px solid var(--border-subtle)' }}>
                <div className="text-[9px] font-semibold" style={{ color: 'var(--text-secondary)' }}>CADENCE / MARD</div>
                <div className="font-bold" style={{ color: 'var(--accent-primary)' }}>1 min · ~7.8–9.2%</div>
              </div>
            </div>

            <p className="text-[12.5px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
              Uses a crosslinked <strong>Os²⁺/³⁺ redox hydrogel</strong> (&ldquo;wired enzyme&rdquo;)—NOT free nanoparticles—eliminating leaching &amp; ascorbate interference.
            </p>
          </GlassCard>

          <div className="grid shrink-0 grid-cols-2 gap-2">
            <MetricBadge
              value="3.9–22 mM"
              label="Blood Glucose (70–400)"
              tone="primary"
              icon={Droplets}
              className="w-full"
            />
            <MetricBadge
              value="+0.04–0.10 V"
              label="Wired Os vs +0.65 V"
              tone="secondary"
              icon={Zap}
              className="w-full"
            />
          </div>
        </motion.div>

        {/* Right Column: Rich 4-Stage Electron-Transfer Lab */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <GlucoseEvolutionLab />
        </motion.div>
      </div>
    </motion.div>
  );
}
