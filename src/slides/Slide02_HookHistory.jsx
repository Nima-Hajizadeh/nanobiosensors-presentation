import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import NeedleHaystackScanner from '../simulations/NeedleHaystackScanner';
import { EASE_SCI, fadeUpItem, staggerContainer } from '../utils/motion';

const MILESTONES = [
  {
    id: 1,
    year: '1962',
    title: "Leland Clark's Enzyme Electrode",
    subTag: 'Birth of Biosensors',
    lodBadge: '~mM (10⁻³ M)',
    note: 'First oxygen-based enzymatic glucose electrode.',
    meterPct: 22,
    tickLabel: '10⁻³ M',
  },
  {
    id: 2,
    year: '1980s',
    title: 'Commercial Glucose Strips',
    subTag: 'Mass-Market POC Breakthrough',
    lodBadge: '~0.1–1 mM (10⁻⁴–10⁻³ M)',
    note: 'Handheld electrochemical blood testing at home.',
    meterPct: 52,
    tickLabel: '10⁻⁴ M',
  },
  {
    id: 3,
    year: '2000s–Present',
    title: 'The Nanoscale Revolution',
    subTag: '10⁹× Sensitivity Leap',
    lodBadge: 'fM–aM (10⁻¹⁵–10⁻¹⁸ M)',
    note: 'Nanomaterials unlock single-molecule liquid biopsy.',
    meterPct: 100,
    tickLabel: '10⁻¹⁵ M',
  },
];

export default function Slide02_HookHistory() {
  const [activeId, setActiveId] = useState(3);
  const activeMilestone = MILESTONES.find((m) => m.id === activeId) || MILESTONES[2];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col gap-3 lg:h-full lg:min-h-0"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-primary)' }}
        >
          01 · THE CLINICAL CHALLENGE &amp; EVOLUTION
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Finding One Molecule in a Drop of Blood
        </h2>
      </motion.div>

      {/* Main 2-Column Grid (52% Left / 48% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[52fr_48fr]">
        {/* Left Panel: Needle-in-a-Haystack Scanner */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <NeedleHaystackScanner />
        </motion.div>

        {/* Right Panel: Interactive 3-Milestone Evolution Timeline + Sensitivity Leap Meter */}
        <motion.div
          variants={fadeUpItem}
          className="flex min-h-0 flex-col justify-between gap-2.5"
        >
          {/* Timeline Cards with Vertical Spine */}
          <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-2.5 pl-6">
            {/* Background Timeline Track (dot 1 center -> dot 3 center) */}
            <div
              aria-hidden="true"
              className="absolute top-[16.6%] bottom-[16.6%] left-[9px] w-[2px] rounded-full"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            />

            {/* Animated Progress Spine */}
            <motion.div
              aria-hidden="true"
              className="absolute top-[16.6%] left-[9px] w-[2px] rounded-full"
              animate={{
                height: activeId === 1 ? '0%' : activeId === 2 ? '33.4%' : '66.8%',
              }}
              transition={{ duration: 0.4, ease: EASE_SCI }}
              style={{
                background: 'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))',
              }}
            />

            {MILESTONES.map((m) => {
              const isActive = m.id === activeId;
              const isPassed = m.id <= activeId;
              return (
                <div key={m.id} className="relative flex flex-1 items-stretch">
                  {/* Spine Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -left-6 z-10 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--accent-secondary)'
                        : isPassed
                        ? 'var(--accent-primary)'
                        : 'var(--bg-canvas)',
                      border: isPassed
                        ? '2px solid transparent'
                        : '2px solid var(--border-subtle)',
                      boxShadow: isActive ? '0 0 0 4px rgba(13, 148, 136, 0.16)' : 'none',
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isPassed ? '#FFFFFF' : 'var(--border-subtle)',
                      }}
                    />
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(m.id);
                    }}
                    className="w-full cursor-pointer text-left focus:outline-none"
                  >
                    <GlassCard
                      className="flex h-full flex-col justify-center gap-1 px-4 py-2.5 transition-all duration-200"
                      style={{
                        border: isActive
                          ? '1.5px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                        backgroundColor: isActive ? 'var(--bg-surface)' : 'rgba(255,255,255,0.62)',
                        boxShadow: isActive
                          ? '0 10px 26px -8px rgba(67, 56, 202, 0.18)'
                          : 'none',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono-sci rounded-md px-2 py-0.5 text-[11px] font-bold"
                            style={{
                              backgroundColor: isActive
                                ? 'var(--accent-primary)'
                                : 'var(--bg-elevated)',
                              color: isActive ? '#FFFFFF' : 'var(--accent-primary)',
                            }}
                          >
                            {m.year}
                          </span>
                          <span
                            className="font-mono-sci text-[10.5px] font-medium"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {m.subTag}
                          </span>
                        </div>

                        <span
                          className="font-mono-sci rounded-md px-2 py-0.5 text-[10.5px] font-semibold"
                          style={{
                            backgroundColor: isActive
                              ? 'rgba(13, 148, 136, 0.12)'
                              : 'var(--bg-elevated)',
                            color: isActive
                              ? 'var(--accent-secondary)'
                              : 'var(--text-secondary)',
                            border: isActive
                              ? '1px solid rgba(13, 148, 136, 0.35)'
                              : '1px solid transparent',
                          }}
                        >
                          {m.lodBadge}
                        </span>
                      </div>

                      <h3
                        className="font-display text-sm font-bold sm:text-[15.5px]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {m.title}
                      </h3>

                      <p
                        className="text-xs leading-snug"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {m.note}
                      </p>
                    </GlassCard>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Animated Sensitivity Leap Meter */}
          <GlassCard className="shrink-0 px-4 py-2.5">
            <div className="flex items-center justify-between">
              <span
                className="font-mono-sci text-[10.5px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Sensitivity Leap Meter (Log Scale)
              </span>
              <span
                className="font-mono-sci text-[11px] font-bold"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {activeMilestone.lodBadge}
              </span>
            </div>

            <div
              className="mt-2 h-2.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <motion.div
                className="h-full rounded-full"
                initial={false}
                animate={{ width: `${activeMilestone.meterPct}%` }}
                transition={{ duration: 0.45, ease: EASE_SCI }}
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                }}
              />
            </div>

            <div className="mt-1.5 flex items-center justify-between">
              {MILESTONES.map((m) => {
                const selected = m.id === activeId;
                return (
                  <span
                    key={m.id}
                    className="font-mono-sci text-[10px] transition-colors"
                    style={{
                      color: selected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: selected ? 700 : 500,
                    }}
                  >
                    {m.year} · {m.tickLabel}
                  </span>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
