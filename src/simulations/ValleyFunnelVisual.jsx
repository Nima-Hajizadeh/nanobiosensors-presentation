import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const STAGES = [
  {
    id: 1,
    name: 'Academic Papers',
    count: '10,000+ / yr',
    caption: 'Validated largely in clean lab PBS buffer rather than whole blood.',
    tone: 'indigo',
  },
  {
    id: 2,
    name: 'Pre-Clinical Prototypes',
    count: '~500–1,000',
    caption: 'Must survive biofouling, Debye screening & roll-to-roll <5% CV.',
    tone: 'indigo',
  },
  {
    id: 3,
    name: 'Enter Clinical Trials',
    count: '<1% (<100)',
    caption: 'Nanotoxicity checks, >95% sensitivity/specificity & $2M–$10M+ multicenter trials.',
    tone: 'amber',
  },
  {
    id: 4,
    name: 'FDA / CE Cleared',
    count: 'Handful / yr',
    caption: 'Cleared via FDA 510(k) (3–6 mo), De Novo (9–12 mo), or PMA (1–3+ yrs).',
    tone: 'teal',
  },
];

const PARTICLES = [
  { id: 'p1', startX: 40, startY: 68, endX: 430, endY: 36, survive: false, duration: 3.4, delay: 0.0, color: '#6366F1' },
  { id: 'p2', startX: 40, startY: 146, endX: 460, endY: 184, survive: false, duration: 3.6, delay: 0.4, color: '#6366F1' },
  { id: 'p3', startX: 40, startY: 94, endX: 550, endY: 46, survive: false, duration: 3.8, delay: 0.8, color: '#D97706' },
  { id: 'p4', startX: 40, startY: 128, endX: 590, endY: 176, survive: false, duration: 3.5, delay: 1.2, color: '#D97706' },
  { id: 'p5', startX: 40, startY: 82, endX: 390, endY: 44, survive: false, duration: 3.2, delay: 1.6, color: '#6366F1' },
  { id: 'p6', startX: 40, startY: 136, endX: 510, endY: 170, survive: false, duration: 3.9, delay: 2.0, color: '#D97706' },
  { id: 'p7', startX: 40, startY: 102, endX: 640, endY: 56, survive: false, duration: 4.0, delay: 2.4, color: '#D97706' },
  { id: 'p8', startX: 40, startY: 118, endX: 610, endY: 164, survive: false, duration: 3.7, delay: 2.8, color: '#6366F1' },
  { id: 's1', startX: 40, startY: 108, endX: 850, endY: 110, survive: true, duration: 4.2, delay: 0.2, color: '#0D9488' },
  { id: 's2', startX: 40, startY: 114, endX: 850, endY: 110, survive: true, duration: 4.2, delay: 1.6, color: '#0D9488' },
  { id: 's3', startX: 40, startY: 105, endX: 850, endY: 110, survive: true, duration: 4.2, delay: 3.0, color: '#0D9488' },
];

export default function ValleyFunnelVisual() {
  const [activeId, setActiveId] = useState(3);
  const activeStage = STAGES.find((s) => s.id === activeId) || STAGES[2];

  const stopKeys = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 px-4 py-3.5 sm:px-5 lg:h-full lg:min-h-0">
      {/* 4 Interactive Stage Selector Pills */}
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4" onKeyDown={stopKeys}>
        {STAGES.map((stage) => {
          const isActive = stage.id === activeId;
          const toneColor =
            stage.tone === 'teal' ? '#0F766E' : stage.tone === 'amber' ? '#B45309' : 'var(--accent-primary)';
          const activeBorder =
            stage.tone === 'teal' ? '#0D9488' : stage.tone === 'amber' ? '#D97706' : 'var(--accent-primary)';

          return (
            <button
              key={stage.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveId(stage.id);
              }}
              className="flex cursor-pointer flex-col items-start gap-0.5 rounded-xl px-3.5 py-2 text-left transition-all"
              style={{
                backgroundColor: isActive ? '#FFFFFF' : 'var(--bg-elevated)',
                border: isActive ? `1.5px solid ${activeBorder}` : '1px solid var(--border-subtle)',
                boxShadow: isActive ? '0 4px 14px -4px rgba(67, 56, 202, 0.14)' : 'none',
              }}
            >
              <span className="font-mono-sci text-[11px] font-bold uppercase tracking-wider" style={{ color: toneColor }}>
                {stage.count}
              </span>
              <span className="font-display text-[13.5px] font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                {stage.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Horizontal 4-Stage Animated Funnel SVG */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl px-3 py-1"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.4)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <svg
          viewBox="0 0 880 210"
          className="h-full max-h-[290px] w-full"
          role="img"
          aria-label="4-stage clinical translation funnel showing narrowing from 10,000+ papers to a handful of FDA approvals"
        >
          <defs>
            <linearGradient id="funnelFlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4338CA" stopOpacity="0.16" />
              <stop offset="52%" stopColor="#D97706" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.24" />
            </linearGradient>
          </defs>

          <rect x="335" y="24" width="365" height="172" rx="12" fill="rgba(217, 119, 6, 0.065)" />
          <line x1="335" y1="24" x2="335" y2="196" stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.65" />
          <line x1="700" y1="24" x2="700" y2="196" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.65" />
          <rect x="434" y="13" width="166" height="22" rx="11" fill="#FFF7ED" stroke="#D97706" strokeOpacity="0.55" />
          <text x="517" y="27.5" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
            VALLEY OF DEATH
          </text>

          <path
            d="M 28 34 L 245 48 L 465 70 L 680 91 L 852 96 L 852 124 L 680 129 L 465 150 L 245 172 L 28 186 Z"
            fill="url(#funnelFlow)"
            stroke="#4338CA"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />

          {[
            { id: 1, x: 132, lbl: '10,000+/yr' },
            { id: 2, x: 345, lbl: '~500–1k' },
            { id: 3, x: 560, lbl: '<1%' },
            { id: 4, x: 775, lbl: 'FDA/CE' },
          ].map((col) => {
            const isSelected = col.id === activeId;
            return (
              <g key={col.id}>
                <circle
                  cx={col.x}
                  cy="192"
                  r={isSelected ? '5.5' : '4'}
                  fill={col.id === 4 ? '#0D9488' : col.id === 3 ? '#D97706' : '#4338CA'}
                  opacity={isSelected ? 1 : 0.45}
                />
                <text
                  x={col.x}
                  y="196"
                  dx="12"
                  fill={isSelected ? '#1E1B4B' : '#4B5563'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                  fontWeight={isSelected ? '700' : '600'}
                >
                  {col.lbl}
                </text>
              </g>
            );
          })}

          {PARTICLES.map((p) => (
            <motion.g
              key={p.id}
              initial={{ x: p.startX, y: p.startY, opacity: 0 }}
              animate={
                p.survive
                  ? {
                      x: [p.startX, 340, 680, p.endX],
                      y: [p.startY, 110, 110, p.endY],
                      opacity: [0, 0.95, 1, 0],
                    }
                  : {
                      x: [p.startX, p.endX * 0.65, p.endX],
                      y: [p.startY, p.startY, p.endY],
                      opacity: [0, 0.85, 0],
                    }
              }
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="0" cy="0" r={p.survive ? '7' : '5.5'} fill={p.color} stroke="#FFFFFF" strokeWidth="1.4" />
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Dynamic Benchmark Caption Bar */}
      <div
        className="flex shrink-0 items-center justify-center rounded-xl px-4 py-2 text-center"
        style={{
          backgroundColor:
            activeStage.tone === 'teal'
              ? 'rgba(13, 148, 136, 0.09)'
              : activeStage.tone === 'amber'
                ? 'var(--danger-soft)'
                : 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={activeStage.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            className="text-[13.5px] font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            <strong
              style={{
                color:
                  activeStage.tone === 'teal'
                    ? '#0F766E'
                    : activeStage.tone === 'amber'
                      ? '#B45309'
                      : 'var(--accent-primary)',
              }}
            >
              {activeStage.name}:
            </strong>{' '}
            {activeStage.caption}
          </motion.p>
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
