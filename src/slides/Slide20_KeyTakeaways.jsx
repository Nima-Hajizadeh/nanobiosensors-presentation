import { useState } from 'react';
import { motion } from 'framer-motion';
import { Atom, Activity, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const PILLARS = [
  {
    num: '01',
    actTag: 'ACT I · NANOSCALE PHYSICS',
    nodeLabel: 'ACT I · PHYSICS',
    headline: '10⁹× Sensitivity Leap',
    copy: 'AuNPs, CNTs, Graphene & QDs unlock fM–aM limits via LSPR, DET, BioFETs & FRET.',
    pill: '1–100 nm · 10⁶× Surface Area',
    color: '#4338CA',
    softBg: 'rgba(67, 56, 202, 0.08)',
    borderActive: 'rgba(67, 56, 202, 0.6)',
    icon: Atom,
  },
  {
    num: '02',
    actTag: 'ACT II · CLINICAL REALITY',
    nodeLabel: 'ACT II · REALITY',
    headline: 'The Matrix Decides',
    copy: 'Conquering Biofouling, 0.7 nm Debye screening, wafer-scale yield & FDA rigor separates papers from products.',
    pill: 'Whole Blood · <5% Batch CV',
    color: '#D97706',
    softBg: 'rgba(217, 119, 6, 0.09)',
    borderActive: 'rgba(217, 119, 6, 0.62)',
    icon: Activity,
  },
  {
    num: '03',
    actTag: 'ACT III · PIONEERS & HORIZON',
    nodeLabel: 'ACT III · FUTURE',
    headline: 'AI + CRISPR + Autonomy',
    copy: 'Oxford Nanopore, Paragraf, Nanomix & Abbott prove viability; CRISPR, AI & closed-loop care define the next decade.',
    pill: '<15 min POC · Attomolar',
    color: '#0D9488',
    softBg: 'rgba(13, 148, 136, 0.1)',
    borderActive: 'rgba(13, 148, 136, 0.62)',
    icon: Sparkles,
  },
];

export default function Slide20_KeyTakeaways() {
  const [spotlightId, setSpotlightId] = useState(null);

  const stopArrowAndSpace = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col justify-between gap-3 lg:h-full lg:min-h-0"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-secondary)' }}
        >
          19 · SYNTHESIS · THE FULL NARRATIVE ARC
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Three Takeaways from the Nanoscale Frontier
        </h2>
      </motion.div>

      {/* Top Animated Narrative Arc Spine */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <GlassCard className="relative overflow-hidden px-3 py-2.5 sm:px-5">
          <div className="relative mx-auto flex max-w-[820px] flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:justify-between">
            {/* Base Connecting Track */}
            <div
              aria-hidden="true"
              className="absolute inset-x-10 top-1/2 hidden h-0.5 -translate-y-1/2 sm:block"
              style={{
                background: 'linear-gradient(90deg, #4338CA, #D97706, #0D9488)',
                opacity: 0.35,
              }}
            />

            {/* Gliding Luminous Light Pulse */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 top-1/2 hidden h-2 w-12 -translate-y-1/2 rounded-full md:block"
              style={{
                background: 'linear-gradient(90deg, transparent, #0D9488, transparent)',
              }}
              animate={{ x: [0, 680], opacity: [0, 1, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />

            {PILLARS.map((p) => {
              const isSpotlight = spotlightId === p.num;
              return (
                <button
                  key={p.num}
                  type="button"
                  onKeyDown={stopArrowAndSpace}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSpotlightId((prev) => (prev === p.num ? null : p.num));
                  }}
                  className="relative z-10 flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-1 transition-all"
                  style={{
                    border: isSpotlight ? `1.5px solid ${p.color}` : '1px solid var(--border-subtle)',
                    boxShadow: isSpotlight ? `0 4px 12px -2px ${p.softBg}` : '0 1px 4px rgba(0,0,0,0.04)',
                  }}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full font-mono-sci text-[10px] font-bold text-white"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.num}
                  </span>
                  <span className="font-mono-sci text-[10.5px] font-bold tracking-wider" style={{ color: p.color }}>
                    {p.nodeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>

      {/* Centerpiece: 3 Balanced Interactive Takeaway Pillars */}
      <motion.div
        variants={fadeUpItem}
        className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-3"
      >
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          const isSpotlight = spotlightId === pillar.num;
          const isDimmed = spotlightId !== null && !isSpotlight;

          return (
            <button
              key={pillar.num}
              type="button"
              onKeyDown={stopArrowAndSpace}
              onClick={(e) => {
                e.stopPropagation();
                setSpotlightId((prev) => (prev === pillar.num ? null : pillar.num));
              }}
              className="flex h-full min-h-0 cursor-pointer flex-col justify-between rounded-2xl p-5 text-left transition-all"
              style={{
                backgroundColor: 'var(--bg-surface)',
                backdropFilter: 'var(--surface-backdrop)',
                WebkitBackdropFilter: 'var(--surface-backdrop)',
                border: isSpotlight
                  ? `2px solid ${pillar.borderActive}`
                  : '1px solid var(--border-subtle)',
                boxShadow: isSpotlight
                  ? `0 14px 32px -10px ${pillar.softBg}`
                  : 'var(--card-shadow)',
                opacity: isDimmed ? 0.52 : 1,
              }}
            >
              <div className="flex w-full flex-col gap-3">
                {/* Pillar Top Row */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: pillar.softBg, color: pillar.color }}
                  >
                    <Icon size={21} />
                  </div>
                  <span
                    className="font-display text-2xl font-extrabold opacity-30"
                    style={{ color: pillar.color }}
                  >
                    {pillar.num}
                  </span>
                </div>

                {/* Act Kicker */}
                <span
                  className="font-mono-sci text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: pillar.color }}
                >
                  {pillar.actTag}
                </span>

                {/* Bold Takeaway Headline */}
                <h3
                  className="font-display text-xl font-extrabold leading-tight tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {pillar.headline}
                </h3>

                {/* Concise Synthesis Copy */}
                <p
                  className="text-[13.5px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {pillar.copy}
                </p>
              </div>

              {/* Bottom Mono Highlight Pill */}
              <div
                className="font-mono-sci mt-3 inline-flex w-fit items-center rounded-full px-3 py-1 text-[10.5px] font-bold"
                style={{
                  backgroundColor: pillar.softBg,
                  color: pillar.color,
                  border: `1px solid ${pillar.borderActive}`,
                }}
              >
                {pillar.pill}
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* Bottom Luminous Closing Thesis Banner */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <GlassCard
          className="px-6 py-4 text-center"
          style={{
            background:
              'linear-gradient(135deg, rgba(67, 56, 202, 0.06), rgba(13, 148, 136, 0.08))',
            border: '1.5px solid rgba(13, 148, 136, 0.42)',
          }}
        >
          <p
            className="font-display text-base font-bold tracking-tight sm:text-lg"
            style={{ color: 'var(--text-primary)' }}
          >
            &ldquo;The future of diagnostics isn&rsquo;t a bigger laboratory—it&rsquo;s nanoscale intelligence at the point of care.&rdquo;
          </p>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
