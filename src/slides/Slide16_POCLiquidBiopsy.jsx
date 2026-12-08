import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import ImageHUD from '../components/ImageHUD';
import POCTriageSimulator from '../simulations/POCTriageSimulator';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const REASSURED_PILLS = [
  { id: 'R', code: 'R', label: 'Real-Time', detail: 'Wireless bedside telemetry' },
  { id: 'A', code: 'A', label: 'Affordable', detail: 'Scalable <$5 disposable strips' },
  { id: 'S', code: 'S', label: 'Sensitive', detail: 'pM–fM nano-amplified LoD' },
  { id: 'R2', code: 'R', label: 'Rapid', detail: '<15 min turnaround vs 2 h lab' },
];

const CLINICAL_HIGHLIGHTS = [
  {
    badge: '<15 MIN',
    tone: '#0F766E',
    softBg: 'rgba(13, 148, 136, 0.12)',
    title: 'Nanomix Sepsis Cartridge',
    detail: 'Electrochemical CNT array reads PCT, CRP & Lactate bedside.',
  },
  {
    badge: '2h → 11m',
    tone: '#4338CA',
    softBg: 'var(--bg-elevated)',
    title: 'Cardiac Troponin I (cTnI)',
    detail: 'Microfluidic nano-LFA speeds emergency heart-attack triage.',
  },
  {
    badge: '3-PLEX',
    tone: '#B45309',
    softBg: 'var(--danger-soft)',
    title: 'Cancer Liquid Biopsy',
    detail: 'Multiplexed ctDNA, miRNA & exosome panels cut false positives.',
  },
];

export default function Slide16_POCLiquidBiopsy() {
  const [activePill, setActivePill] = useState('R');
  const activeMeta = REASSURED_PILLS.find((p) => p.id === activePill) || REASSURED_PILLS[0];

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
          15 · ACT III · DECENTRALIZED DIAGNOSTICS
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Point-of-Care Triage, Sepsis &amp; Liquid Biopsy
        </h2>
      </motion.div>

      {/* Main 2-Column Split (39% Left / 61% Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[39fr_61fr]">
        {/* Left Column: Redesigned Clean Typography & Hierarchy */}
        <motion.div variants={fadeUpItem} className="flex min-h-0 flex-col justify-between gap-2">
          {/* Clean WHO REASSURED Benchmark Strip */}
          <GlassCard className="shrink-0 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-sci text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                WHO REASSURED CRITERIA
              </span>
              <span className="font-mono-sci text-[10px] font-semibold" style={{ color: '#0F766E' }}>
                {activeMeta.detail}
              </span>
            </div>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              {REASSURED_PILLS.map((pill) => {
                const isSelected = pill.id === activePill;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') e.stopPropagation();
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePill(pill.id);
                    }}
                    className="flex cursor-pointer items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[10.5px] font-bold transition-all"
                    style={{
                      backgroundColor: isSelected ? '#FFFFFF' : 'var(--bg-elevated)',
                      color: isSelected ? '#0F766E' : 'var(--text-secondary)',
                      border: isSelected ? '1.5px solid rgba(13, 148, 136, 0.5)' : '1px solid transparent',
                    }}
                  >
                    <span className="font-mono-sci text-[9.5px] opacity-75">{pill.code}</span>
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </GlassCard>

          {/* 3 Ultra-Clean Scannable Clinical Highlights */}
          <div className="grid min-h-0 flex-1 grid-rows-3 gap-2">
            {CLINICAL_HIGHLIGHTS.map((item) => (
              <GlassCard key={item.title} className="flex items-center gap-3 px-3.5 py-2">
                <span
                  className="font-mono-sci shrink-0 rounded-xl px-2.5 py-1.5 text-[10.5px] font-extrabold tracking-tight"
                  style={{ backgroundColor: item.softBg, color: item.tone }}
                >
                  {item.badge}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[13.5px] font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                    {item.detail}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Real Microfluidic POC ImageHUD */}
          <div className="shrink-0">
            <ImageHUD
              src="/assets/images/poc_cartridge.jpg"
              alt="Microfluidic cartridge for point-of-care medical diagnostics"
              badge="POC · MICROFLUIDIC CHIP"
              caption="Point-of-care microfluidic diagnostic cartridge"
              aspectRatio="16 / 6.2"
            />
          </div>
        </motion.div>

        {/* Right Column: Rich 2-Mode POCTriageSimulator */}
        <motion.div variants={fadeUpItem} className="min-h-0">
          <POCTriageSimulator />
        </motion.div>
      </div>
    </motion.div>
  );
}
