import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import PiezoelectricSimulator from '../simulations/PiezoelectricSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const MATRIX_FILTERS = [
  { id: 'all', label: 'All Transducers' },
  { id: 'electrochemical', label: 'Whole-Blood POC' },
  { id: 'optical', label: 'Attomolar Lab' },
  { id: 'piezoelectric', label: 'Inherent Mass Label-Free' },
];

const TRANSDUCER_ROWS = [
  {
    id: 'electrochemical',
    name: 'Electrochemical',
    sub: 'EIS, BioFET, Amp',
    lod: 'pM – fM',
    labelFree: 'Yes (EIS/FET)',
    turbid: 'High',
    portability: 'Excellent · Low $',
    takeaway: 'Electrochemical transducers lead commercial POC devices thanks to whole-blood immunity and low cost.',
  },
  {
    id: 'optical',
    name: 'Optical',
    sub: 'SPR, SERS, FRET',
    lod: 'fM – aM',
    labelFree: 'Yes (SPR/SERS)',
    turbid: 'Low',
    portability: 'Benchtop (excl. LFA)',
    takeaway: 'Optical nanophotonics achieve attomolar sensitivity and molecular fingerprints in clarified samples.',
  },
  {
    id: 'piezoelectric',
    name: 'Piezoelectric',
    sub: 'QCM, Cantilever',
    lod: 'nM – pM',
    labelFree: 'Inherent',
    turbid: 'Moderate',
    portability: 'Moderate · Viscosity',
    takeaway: 'Piezoelectric crystals weigh bound mass directly without labels, constrained mainly by fluid viscosity.',
  },
];

export default function Slide11_PiezoelectricTradeoffs() {
  const [activeFilter, setActiveFilter] = useState('all');

  const selected = TRANSDUCER_ROWS.find((r) => r.id === activeFilter);
  const takeawayLine = selected
    ? selected.takeaway
    : "Engineering Rule: No universal 'best' transducer — sample matrix & deployment environment dictate selection.";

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
          style={{ color: 'var(--accent-primary)' }}
        >
          10 · ACT II · MASS-SENSITIVE SENSING &amp; SELECTION
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Piezoelectric Sensing &amp; Transducer Trade-Offs
        </h2>
      </motion.div>

      {/* Balanced Asymmetric Split: 44% QCM Lab / 56% Master Transducer Matrix */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[44fr_56fr]">
        <motion.div variants={fadeUpItem} className="min-h-0">
          <PiezoelectricSimulator />
        </motion.div>

        <motion.div variants={fadeUpItem} className="lg:min-h-0">
          <GlassCard className="flex flex-col justify-between gap-3 p-4 lg:h-full lg:min-h-0">
            {/* Use-Case Filter Pills */}
            <div className="flex shrink-0 flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  Master Transducer Comparison Matrix
                </span>
                <span className="font-mono-sci inline-flex items-center gap-1 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  <Filter size={11} style={{ color: 'var(--accent-primary)' }} />
                  Filter by Use Case
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {MATRIX_FILTERS.map((f) => {
                  const isActive = f.id === activeFilter;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFilter(f.id);
                      }}
                      className="cursor-pointer whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-all"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                        color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                        border: isActive
                          ? '1px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                      }}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Row Comparison Table (Stacked Cards on Mobile · Grid Table on sm+) */}
            <div className="flex flex-col gap-2 sm:hidden">
              {TRANSDUCER_ROWS.map((row) => {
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
                    className="flex cursor-pointer flex-col gap-1.5 rounded-xl p-3 text-left transition-all"
                    style={{
                      opacity: isDimmed ? 0.45 : 1,
                      backgroundColor: isHighlighted ? 'var(--bg-elevated)' : 'rgba(255, 255, 255, 0.85)',
                      border: isHighlighted ? '1.5px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-display text-sm font-bold" style={{ color: isHighlighted ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                          {row.name}
                        </span>
                        <span className="font-mono-sci ml-1.5 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                          ({row.sub})
                        </span>
                      </div>
                      <span className="font-mono-sci text-[11px] font-bold" style={{ color: 'var(--accent-secondary)' }}>
                        {row.lod}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                      <span style={{ color: 'var(--text-primary)' }}>Label-Free: {row.labelFree}</span>
                      <span style={{ color: '#B45309' }}>Blood: {row.turbid}</span>
                    </div>
                    <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {row.portability}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden min-h-0 flex-1 flex-col sm:flex">
              <div
                className="grid grid-cols-[1.25fr_0.75fr_0.95fr_0.85fr_1.15fr] items-center gap-2 rounded-xl px-3 py-2"
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Transducer
                </span>
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Typical LoD
                </span>
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Label-Free
                </span>
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Turbid Blood
                </span>
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  Portability / Cost
                </span>
              </div>

              <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-2">
                {TRANSDUCER_ROWS.map((row) => {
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
                      className="grid flex-1 cursor-pointer grid-cols-[1.25fr_0.75fr_0.95fr_0.85fr_1.15fr] items-center gap-2 rounded-xl px-3 text-left transition-all duration-200 focus:outline-none"
                      style={{
                        opacity: isDimmed ? 0.42 : 1,
                        backgroundColor: isHighlighted ? 'var(--bg-elevated)' : 'rgba(255, 255, 255, 0.72)',
                        border: isHighlighted
                          ? '1.5px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                        borderLeft: isHighlighted
                          ? '4px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <div className="font-display text-xs font-bold sm:text-[13.5px]" style={{ color: isHighlighted ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                          {row.name}
                        </div>
                        <div className="font-mono-sci text-[9.5px]" style={{ color: 'var(--text-secondary)' }}>
                          {row.sub}
                        </div>
                      </div>

                      <span className="font-mono-sci text-[11px] font-bold" style={{ color: 'var(--accent-secondary)' }}>
                        {row.lod}
                      </span>

                      <span className="text-[11.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                        {row.labelFree}
                      </span>

                      <span>
                        <span
                          className="font-mono-sci inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold"
                          style={{
                            backgroundColor:
                              row.turbid === 'High'
                                ? 'rgba(13, 148, 136, 0.12)'
                                : row.turbid === 'Low'
                                ? 'var(--danger-soft)'
                                : 'var(--bg-elevated)',
                            color:
                              row.turbid === 'High'
                                ? 'var(--accent-secondary)'
                                : row.turbid === 'Low'
                                ? '#B45309'
                                : 'var(--accent-primary)',
                          }}
                        >
                          {row.turbid}
                        </span>
                      </span>

                      <span className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {row.portability}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Engineering Takeaway + Bridge to Slide 12 */}
            <div className="flex shrink-0 flex-col gap-2">
              <div
                className="flex items-start gap-2 rounded-xl px-3 py-2 text-xs"
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                <Sparkles size={14} style={{ color: 'var(--accent-secondary)', flexShrink: 0, marginTop: 2 }} />
                <span className="leading-snug font-medium" style={{ color: 'var(--text-primary)' }}>
                  {takeawayLine}
                </span>
              </div>

              <div className="flex justify-end">
                <span
                  className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold"
                  style={{
                    backgroundColor: 'var(--danger-soft)',
                    color: '#B45309',
                    border: '1px solid rgba(217, 119, 6, 0.35)',
                  }}
                >
                  NEXT: Why 90% of lab sensors fail in whole blood
                  <ArrowRight size={11} />
                </span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
