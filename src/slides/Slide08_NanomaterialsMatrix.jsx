import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const GOAL_FILTERS = [
  { id: 'all', label: 'All Materials' },
  { id: 'aunp', label: 'Naked-Eye Speed' },
  { id: 'cnt', label: 'Enzyme Wiring (DET)' },
  { id: 'graphene', label: 'Ultra-Sensitive BioFET' },
  { id: 'qd', label: 'Optical Multiplexing' },
];

const MATRIX_ROWS = [
  {
    id: 'aunp',
    name: 'AuNPs',
    dim: '0D',
    property: 'LSPR color shift & Au–S chemistry',
    transducer: 'Optical (LFA/SERS) & Electrochem',
    bottleneck: 'Cost & uncontrolled aggregation',
    rule: 'AuNPs excel for rapid naked-eye colorimetry and facile thiol-DNA immobilization.',
  },
  {
    id: 'cnt',
    name: 'CNTs',
    dim: '1D',
    property: 'Ballistic conductivity & DET nano-wires',
    transducer: 'Electrochemical & BioFET',
    bottleneck: 'Poor aqueous dispersion & catalyst residues',
    rule: '1D CNTs pierce insulating enzyme shells to wire buried redox active sites directly.',
  },
  {
    id: 'graphene',
    name: 'Graphene / rGO',
    dim: '2D',
    property: 'Ultra-high mobility & tunable -COOH sites',
    transducer: 'BioFET & Impedance (EIS)',
    bottleneck: 'Wafer-scale uniformity & defect control',
    rule: '2D Graphene & rGO deliver unmatched surface-to-volume field-effect sensitivity.',
  },
  {
    id: 'qd',
    name: 'Quantum Dots',
    dim: '0D',
    property: 'Size-tunable emission & FRET multiplexing',
    transducer: 'Optical Fluorescence',
    bottleneck: 'Heavy-metal toxicity (CdSe → CQDs)',
    rule: 'Quantum Dots enable simultaneous multiplexed optical readouts under one UV source.',
  },
];

export default function Slide08_NanomaterialsMatrix() {
  const [activeFilter, setActiveFilter] = useState('all');

  const selectedRow = MATRIX_ROWS.find((r) => r.id === activeFilter);
  const takeawayText = selectedRow
    ? selectedRow.rule
    : 'Rule of Thumb: Visual speed → AuNPs · DET wiring → CNTs · Label-free FET → Graphene · Multiplex optical → QDs';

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
          style={{ color: 'var(--accent-primary)' }}
        >
          07 · ACT I SYNTHESIS &amp; SELECTION GUIDE
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Choosing the Right Nanomaterial
        </h2>
      </motion.div>

      {/* Top Interactive Goal Filter Pills */}
      <motion.div variants={fadeUpItem} className="flex shrink-0 flex-wrap items-center gap-2">
        <span
          className="font-mono-sci inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider"
          style={{ color: 'var(--text-secondary)' }}
        >
          <Filter size={12} style={{ color: 'var(--accent-primary)' }} />
          Goal Filter:
        </span>

        {GOAL_FILTERS.map((f) => {
          const isActive = f.id === activeFilter;
          return (
            <button
              key={f.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveFilter(f.id);
              }}
              className="cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all"
              style={{
                backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-surface)',
                color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                border: isActive
                  ? '1px solid var(--accent-primary)'
                  : '1px solid var(--border-subtle)',
                boxShadow: isActive ? '0 4px 12px -4px rgba(67, 56, 202, 0.35)' : 'var(--card-shadow)',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </motion.div>

      {/* Centerpiece: Interactive 4-Row Comparison Matrix (Cards on Mobile · Grid Table on md+) */}
      <motion.div variants={fadeUpItem} className="flex flex-1 flex-col lg:min-h-0">
        {/* Mobile Stacked Cards (< md) */}
        <div className="flex flex-col gap-2.5 md:hidden">
          {MATRIX_ROWS.map((row) => {
            const isHighlighted = activeFilter === row.id;
            const isDimmed = activeFilter !== 'all' && !isHighlighted;
            return (
              <GlassCard
                key={row.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveFilter((prev) => (prev === row.id ? 'all' : row.id));
                }}
                className="cursor-pointer p-3.5 transition-all"
                style={{
                  opacity: isDimmed ? 0.5 : 1,
                  backgroundColor: isHighlighted ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                  border: isHighlighted ? '1.5px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold" style={{ color: isHighlighted ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                    {row.name}
                  </span>
                  <span
                    className="font-mono-sci rounded-md px-2 py-0.5 text-[10.5px] font-bold"
                    style={{ backgroundColor: 'rgba(13, 148, 136, 0.12)', color: 'var(--accent-secondary)' }}
                  >
                    {row.dim}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-snug" style={{ color: 'var(--text-primary)' }}>
                  <strong className="font-semibold">Property:</strong> {row.property}
                </p>
                <div className="mt-1.5 flex flex-col gap-0.5 text-[11.5px]">
                  <span style={{ color: 'var(--accent-primary)' }}>
                    <strong>Transducer:</strong> {row.transducer}
                  </span>
                  <span style={{ color: '#B45309' }}>
                    <strong>Bottleneck:</strong> {row.bottleneck}
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Desktop Interactive Table (md+) */}
        <GlassCard className="hidden h-full min-h-0 flex-col overflow-hidden p-3 sm:p-4 md:flex">
          <div className="grid grid-cols-[140px_64px_1.35fr_1.15fr_1.15fr] items-center gap-3 rounded-xl px-4 py-2.5"
               style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Nanomaterial
            </span>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Dim
            </span>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Signature Property
            </span>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Primary Transducer
            </span>
            <span className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Key Bottleneck
            </span>
          </div>

          <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-2">
            {MATRIX_ROWS.map((row) => {
              const isHighlighted = activeFilter === row.id;
              const isDimmed = activeFilter !== 'all' && !isHighlighted;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveFilter((prev) => (prev === row.id ? 'all' : row.id));
                  }}
                  className="grid flex-1 cursor-pointer grid-cols-[140px_64px_1.35fr_1.15fr_1.15fr] items-center gap-3 rounded-xl px-4 text-left transition-all duration-200 focus:outline-none"
                  style={{
                    opacity: isDimmed ? 0.42 : 1,
                    backgroundColor: isHighlighted ? 'var(--bg-elevated)' : 'rgba(255, 255, 255, 0.72)',
                    border: isHighlighted
                      ? '1.5px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                    borderLeft: isHighlighted
                      ? '4px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                    boxShadow: isHighlighted ? '0 8px 20px -8px rgba(67, 56, 202, 0.22)' : 'none',
                  }}
                >
                  <span
                    className="font-display text-sm font-bold sm:text-[15px]"
                    style={{ color: isHighlighted ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                  >
                    {row.name}
                  </span>

                  <span>
                    <span
                      className="font-mono-sci inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: 'rgba(13, 148, 136, 0.11)',
                        color: 'var(--accent-secondary)',
                      }}
                    >
                      {row.dim}
                    </span>
                  </span>

                  <span className="text-xs font-medium leading-snug sm:text-[13px]" style={{ color: 'var(--text-primary)' }}>
                    {row.property}
                  </span>

                  <span className="text-xs font-medium leading-snug" style={{ color: 'var(--accent-primary)' }}>
                    {row.transducer}
                  </span>

                  <span className="text-xs font-medium leading-snug" style={{ color: '#B45309' }}>
                    {row.bottleneck}
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>

      {/* Bottom Dynamic Takeaway & Act I -> Act II Narrative Bridge */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <GlassCard className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-start gap-2 text-xs sm:items-center">
            <Sparkles size={14} style={{ color: 'var(--accent-secondary)', flexShrink: 0, marginTop: 2 }} />
            <span className="leading-snug font-medium sm:truncate" style={{ color: 'var(--text-primary)' }}>
              {takeawayText}
            </span>
          </div>

          <span
            className="font-mono-sci inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.10)',
              border: '1px solid rgba(217, 119, 6, 0.35)',
              color: '#B45309',
            }}
          >
            NEXT · ACT II
            <ArrowRight size={12} />
            Transducers &amp; Real-World Bottlenecks
          </span>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
