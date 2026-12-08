import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, MessageSquare, ArrowUpRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const REFERENCES = [
  {
    id: 1,
    year: '1962',
    authors: 'Clark & Lyons',
    journal: 'Ann. N.Y. Acad. Sci., 102(1), 29–45',
    topic: 'Enzyme oxygen electrode',
    act: 'Act I',
    acts: ['Act I'],
  },
  {
    id: 2,
    year: '2008',
    authors: 'Wang, J.',
    journal: 'Chem. Rev., 108(2), 814–825',
    topic: 'Electrochemical glucose biosensors',
    act: 'Act III',
    acts: ['Act III'],
  },
  {
    id: 3,
    year: '2010',
    authors: 'Heller & Feldman',
    journal: 'Acc. Chem. Res., 43(7), 963–973',
    topic: 'Wired enzyme CGM',
    act: 'Act III',
    acts: ['Act III'],
  },
  {
    id: 4,
    year: '2013',
    authors: 'Turner, A. P. F.',
    journal: 'Chem. Soc. Rev., 42(8), 3184–3196',
    topic: 'Biosensors: sense & sensibility',
    act: 'Act I',
    acts: ['Act I'],
  },
  {
    id: 5,
    year: '2014',
    authors: 'Howes et al.',
    journal: 'Science, 346(6205), 1247390',
    topic: 'Colloidal nanoparticle biosensors',
    act: 'Act I',
    acts: ['Act I'],
  },
  {
    id: 6,
    year: '2019',
    authors: 'Kim et al.',
    journal: 'Nat. Biotechnol., 37(4), 389–406',
    topic: 'Wearable healthcare biosensors',
    act: 'Act II/III',
    acts: ['Act II', 'Act III'],
  },
  {
    id: 7,
    year: '2019',
    authors: 'Land et al.',
    journal: 'Nat. Microbiol., 4(1), 46–54',
    topic: 'REASSURED POC diagnostics',
    act: 'Act III',
    acts: ['Act III'],
  },
  {
    id: 8,
    year: '2021',
    authors: 'Kaminski et al.',
    journal: 'Nat. Biomed. Eng., 5(7), 643–656',
    topic: 'CRISPR-based diagnostics',
    act: 'Act III',
    acts: ['Act III'],
  },
];

const QUICK_JUMPS = [
  { slideId: 5, label: '#05 · AuNP LSPR' },
  { slideId: 8, label: '#08 · Materials Matrix' },
  { slideId: 12, label: '#12 · Biofouling & Debye' },
  { slideId: 17, label: '#17 · Glucose & Abbott' },
  { slideId: 18, label: '#18 · CRISPR & AI' },
  { slideId: 19, label: '#19 · Theranostics' },
];

export default function Slide21_ReferencesQA() {
  const [actFilter, setActFilter] = useState('All');

  const stopArrowAndSpace = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  const handleJump = (e, slideId) => {
    e.stopPropagation();
    window.location.hash = `#slide-${slideId}`;
  };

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
          style={{ color: 'var(--accent-secondary)' }}
        >
          20 · REFERENCES &amp; DISCUSSION
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Key Literature &amp; Interactive Q&amp;A
        </h2>
      </motion.div>

      {/* Main 2-Column Split (57% Left References / 43% Right Thank You & Q&A Jump Console) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[57fr_43fr]">
        {/* Left Column: Curated Peer-Reviewed References */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <GlassCard className="flex h-full min-h-0 flex-col justify-between gap-2 p-4">
            {/* Header + Filter Pills */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <BookOpen size={14} style={{ color: 'var(--accent-primary)' }} />
                <span className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  Landmark Peer-Reviewed Literature
                </span>
              </div>

              <div
                className="flex items-center gap-1 rounded-lg p-0.5"
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                onKeyDown={stopArrowAndSpace}
              >
                {['All', 'Act I', 'Act II', 'Act III'].map((f) => {
                  const isActive = actFilter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActFilter(f);
                      }}
                      className="cursor-pointer rounded-md px-2 py-0.5 text-[10.5px] font-semibold transition-all"
                      style={{
                        backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                        color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {f === 'All' ? 'All (8)' : f}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8 Clean Citation Rows */}
            <div className="grid min-h-0 flex-1 grid-rows-8 gap-1.5">
              {REFERENCES.map((ref) => {
                const matches = actFilter === 'All' || ref.acts.includes(actFilter);
                return (
                  <div
                    key={ref.id}
                    className="flex items-center justify-between gap-2 rounded-xl px-3 py-1 transition-opacity"
                    style={{
                      backgroundColor: matches ? '#FFFFFF' : 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      opacity: matches ? 1 : 0.3,
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="font-mono-sci shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        [{ref.year}]
                      </span>
                      <p className="line-clamp-2 text-[11.5px] leading-tight sm:truncate" style={{ color: 'var(--text-secondary)' }}>
                        <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {ref.authors}
                        </strong>{' '}
                        — <em className="italic">{ref.journal}</em> · {ref.topic}
                      </p>
                    </div>
                    <span
                      className="font-mono-sci shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold"
                      style={{
                        backgroundColor:
                          ref.act === 'Act I'
                            ? 'rgba(67, 56, 202, 0.08)'
                            : ref.act.includes('II')
                              ? 'var(--danger-soft)'
                              : 'rgba(13, 148, 136, 0.1)',
                        color:
                          ref.act === 'Act I'
                            ? 'var(--accent-primary)'
                            : ref.act.includes('II')
                              ? '#B45309'
                              : '#0F766E',
                      }}
                    >
                      {ref.act}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Column: Thank You Stage + Quick-Jump Console */}
        <motion.div variants={fadeUpItem} className="flex min-h-0 flex-col justify-between gap-3">
          {/* Top Card (~52%): Thank You & Q&A Stage */}
          <GlassCard
            className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2.5 px-5 py-4 text-center"
            style={{
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.92), rgba(238,242,255,0.72))',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{ border: '1.5px solid #0D9488' }}
                  animate={{ scale: [0.9, 1.45], opacity: [0.7, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'rgba(13, 148, 136, 0.14)', color: '#0F766E' }}
                >
                  <MessageSquare size={15} />
                </span>
              </div>
              <span
                className="font-mono-sci rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: 'rgba(13, 148, 136, 0.12)',
                  color: '#0F766E',
                  border: '1px solid rgba(13, 148, 136, 0.35)',
                }}
              >
                OPEN DISCUSSION · 5 MIN
              </span>
            </div>

            <div>
              <h3
                className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Thank You
              </h3>
              <p
                className="font-display mt-0.5 text-base font-bold"
                style={{ color: 'var(--accent-primary)' }}
              >
                Questions &amp; Discussion
              </p>
            </div>

            <div
              className="font-mono-sci w-full rounded-xl px-3.5 py-2.5 text-[11px] font-semibold leading-relaxed"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <div>Presenters: Nima Hajizadeh · Elena Saeidi · Saba Dezfulian</div>
              <div className="mt-0.5 text-[10.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                Instructor: Dr. Mohammad Doroudian
              </div>
            </div>
          </GlassCard>

          {/* Bottom Card (~45%): Live Q&A Quick-Jump Console */}
          <GlassCard className="flex shrink-0 flex-col justify-between gap-2.5 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-sci text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                QUICK-JUMP TO KEY SIMULATIONS
              </span>
              <span className="font-mono-sci text-[9.5px] font-semibold" style={{ color: '#0F766E' }}>
                Q&amp;A CONSOLE
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" onKeyDown={stopArrowAndSpace}>
              {QUICK_JUMPS.map((item) => (
                <button
                  key={item.slideId}
                  type="button"
                  onClick={(e) => handleJump(e, item.slideId)}
                  className="flex cursor-pointer items-center justify-between gap-1 rounded-xl px-2.5 py-2 text-left text-[11px] font-semibold transition-all hover:scale-[1.01]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="truncate font-mono-sci text-[10.5px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {item.label}
                  </span>
                  <ArrowUpRight size={13} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} />
                </button>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
