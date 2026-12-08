import { motion } from 'framer-motion';
import { ShieldAlert, FileCheck2, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ValleyFunnelVisual from '../simulations/ValleyFunnelVisual';
import { fadeUpItem, staggerContainer } from '../utils/motion';

export default function Slide14_ValleyOfDeath() {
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
          13 · ACT II · CLINICAL TRANSLATION BARRIERS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Crossing the Clinical &ldquo;Valley of Death&rdquo;
        </h2>
      </motion.div>

      {/* Main Centerpiece Funnel */}
      <motion.div variants={fadeUpItem} className="min-h-0 flex-1">
        <ValleyFunnelVisual />
      </motion.div>

      {/* Bottom Row: Concrete Benchmarks + Regulatory Timelines + Act III Bridge */}
      <motion.div variants={fadeUpItem} className="grid shrink-0 grid-cols-1 gap-3.5 md:grid-cols-3">
        <GlassCard className="flex items-start gap-3 px-4 py-3">
          <div
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: 'var(--danger-soft)', color: '#B45309' }}
          >
            <ShieldAlert size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-[13.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              Clinical &amp; Analytical Gate
            </h3>
            <p className="font-mono-sci mt-0.5 text-[11px] font-semibold leading-snug" style={{ color: '#B45309' }}>
              Trial Cost: $2M–$10M+ · CV &lt;5%
            </p>
            <p className="text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>
              Sensitivity &amp; Specificity: &gt;95% + nanotoxicity fate.
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-start gap-3 px-4 py-3">
          <div
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-primary)' }}
          >
            <FileCheck2 size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-[13.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              FDA Clearance Pathways
            </h3>
            <p className="font-mono-sci mt-0.5 text-[11px] font-semibold leading-snug" style={{ color: 'var(--accent-primary)' }}>
              510(k): 3–6 mo · De Novo: 9–12 mo
            </p>
            <p className="text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>
              PMA (Novel Class III): 1–3+ yrs across diverse cohorts.
            </p>
          </div>
        </GlassCard>

        <GlassCard
          className="flex items-center justify-between gap-3 px-4 py-3"
          style={{
            backgroundColor: 'rgba(13, 148, 136, 0.08)',
            border: '1.5px solid rgba(13, 148, 136, 0.5)',
          }}
        >
          <div>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-widest" style={{ color: '#0F766E' }}>
              NEXT · ACT III
            </span>
            <p className="font-display mt-0.5 text-[14px] font-extrabold leading-snug" style={{ color: 'var(--text-primary)' }}>
              Which companies actually crossed the valley?
            </p>
          </div>
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: '#0D9488', color: '#FFFFFF' }}
          >
            <ArrowRight size={16} />
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
