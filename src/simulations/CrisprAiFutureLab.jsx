import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Scissors, BrainCircuit, RotateCcw, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

// 15 tethered F-ssDNA-Q reporters arranged cleanly in 3x5 spacious grid
const REPORTERS = Array.from({ length: 15 }, (_, idx) => {
  const row = Math.floor(idx / 5);
  const col = idx % 5;
  return {
    id: idx,
    x: 245 + col * 64,
    y: 62 + row * 56,
    delay: 0.35 + idx * 0.055,
  };
});

const RAW_SIGNAL_POINTS =
  '40,174 58,154 76,180 94,140 112,168 130,128 148,156 166,118 184,146 202,110 220,136 238,84 256,114 274,58 292,96 310,50 328,82 346,44 364,76 382,38 400,72 418,36 436,68 454,34 472,62 490,32 508,58 524,38';

const AI_PEAK_PATH = 'M 40 166 L 210 166 C 228 166, 236 74, 256 74 L 524 74';

export default function CrisprAiFutureLab() {
  const [tab, setTab] = useState('crispr'); // 'crispr' | 'ai'
  const [cascadeActive, setCascadeActive] = useState(false);
  const [cleavedDisplay, setCleavedDisplay] = useState('0');
  const [aiDenoised, setAiDenoised] = useState(false);

  useEffect(() => {
    if (!cascadeActive) {
      setCleavedDisplay('0');
      return undefined;
    }
    const milestones = [
      { delay: 380, label: '650' },
      { delay: 720, label: '3,400' },
      { delay: 1120, label: '10⁴+ / target' },
    ];
    const timers = milestones.map((m) =>
      window.setTimeout(() => setCleavedDisplay(m.label), m.delay)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [cascadeActive]);

  const stopKeys = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top 2-Tab Selector */}
      <div
        className="grid shrink-0 grid-cols-2 gap-1.5 rounded-xl p-1"
        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        onKeyDown={stopKeys}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTab('crispr');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'crispr' ? '#FFFFFF' : 'transparent',
            color: tab === 'crispr' ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            boxShadow: tab === 'crispr' ? '0 2px 6px rgba(13, 148, 136, 0.16)' : 'none',
          }}
        >
          <Scissors size={13} />
          CRISPR-Cas12a · Molecular Scissors
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTab('ai');
          }}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
          style={{
            backgroundColor: tab === 'ai' ? '#FFFFFF' : 'transparent',
            color: tab === 'ai' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            boxShadow: tab === 'ai' ? '0 2px 6px rgba(67, 56, 202, 0.16)' : 'none',
          }}
        >
          <BrainCircuit size={13} />
          AI · Biofouling Denoiser
        </button>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'crispr' ? (
          <motion.div
            key="crispr-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            {/* Action Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onKeyDown={stopKeys}
                onClick={(e) => {
                  e.stopPropagation();
                  setCascadeActive((v) => !v);
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-all"
                style={{
                  backgroundColor: cascadeActive ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                  boxShadow: '0 3px 10px -3px rgba(13, 148, 136, 0.35)',
                }}
              >
                {cascadeActive ? <RotateCcw size={13} /> : <Sparkles size={13} />}
                {cascadeActive ? 'Reset Assay' : '+ Introduce 1 Target DNA'}
              </button>

              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[10px] font-bold"
                style={{
                  backgroundColor: cascadeActive ? 'rgba(13, 148, 136, 0.14)' : 'var(--bg-elevated)',
                  color: cascadeActive ? '#0F766E' : 'var(--text-secondary)',
                  border: cascadeActive ? '1px solid rgba(13, 148, 136, 0.42)' : '1px solid var(--border-subtle)',
                }}
              >
                {cascadeActive ? '1 TARGET → 10⁴+ SIGNALS · aM LoD' : 'QUENCHED · AWAITING TARGET'}
              </span>
            </div>

            {/* Dramatic CRISPR Molecular Scissors Chamber SVG */}
            <div
              className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2"
              style={{ backgroundColor: 'rgba(238, 242, 255, 0.45)', border: '1px solid var(--border-subtle)' }}
            >
              <svg
                viewBox="0 0 560 226"
                className="h-full max-h-[380px] w-full"
                role="img"
                aria-label="CRISPR Cas12a molecular scissors triggered by 1 target DNA to cleave surrounding fluorescent reporters"
              >
                <rect x="14" y="8" width="532" height="210" rx="12" fill="#FFFFFF" fillOpacity="0.9" stroke="#DDD6FE" strokeWidth="1.2" />

                <text x="106" y="26" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  Cas12a SCISSORS
                </text>

                {/* Expanding Catalytic Shockwave */}
                {cascadeActive && (
                  <motion.g
                    style={{ transformOrigin: '106px 114px' }}
                    animate={{ scale: [0.85, 1.38], opacity: [0.7, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                  >
                    <circle cx="106" cy="114" r="52" fill="none" stroke="#0D9488" strokeWidth="2.5" />
                  </motion.g>
                )}

                {/* Animated Cas12a Scissor Jaws (Upper + Lower Blades Snapping) */}
                <motion.g
                  style={{ transformOrigin: '80px 114px' }}
                  animate={cascadeActive ? { rotate: [0, -10, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.45, repeat: cascadeActive ? Infinity : 0, repeatDelay: 0.25 }}
                >
                  <path
                    d="M 52 72 C 74 48, 134 54, 152 86 L 106 106 L 54 96 C 46 88, 46 78, 52 72 Z"
                    fill={cascadeActive ? 'rgba(13, 148, 136, 0.22)' : '#EEF2FF'}
                    stroke={cascadeActive ? '#0D9488' : '#4338CA'}
                    strokeWidth="2.2"
                  />
                </motion.g>
                <motion.g
                  style={{ transformOrigin: '80px 114px' }}
                  animate={cascadeActive ? { rotate: [0, 10, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.45, repeat: cascadeActive ? Infinity : 0, repeatDelay: 0.25 }}
                >
                  <path
                    d="M 52 156 C 74 180, 134 174, 152 142 L 106 122 L 54 132 C 46 140, 46 150, 52 156 Z"
                    fill={cascadeActive ? 'rgba(13, 148, 136, 0.22)' : '#EEF2FF'}
                    stroke={cascadeActive ? '#0D9488' : '#4338CA'}
                    strokeWidth="2.2"
                  />
                </motion.g>
                <text x="72" y="118" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="800">
                  Cas12a
                </text>

                {/* 1 Target dsDNA Gliding Into Scissor Jaw */}
                {cascadeActive && (
                  <motion.g initial={{ x: -32, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4, ease: EASE_SCI }}>
                    <rect x="104" y="108" width="72" height="12" rx="6" fill="#4338CA" />
                    <text x="140" y="116.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
                      1 TARGET DNA
                    </text>
                  </motion.g>
                )}

                <rect x="34" y="182" width="144" height="20" rx="10" fill={cascadeActive ? '#0F766E' : '#F1F5F9'} />
                <text
                  x="106"
                  y="195"
                  textAnchor="middle"
                  fill={cascadeActive ? '#FFFFFF' : '#64748B'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                  fontWeight="700"
                >
                  {cascadeActive ? 'SNIPPING REPORTERS!' : 'SCISSORS INACTIVE'}
                </text>

                <line x1="196" y1="22" x2="196" y2="202" stroke="#E2E8F0" strokeDasharray="4 4" />
                <text x="372" y="26" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  ssDNA FLUORESCENT REPORTERS (F–ssDNA–Q)
                </text>

                {/* 15 Cleavable Reporters */}
                {REPORTERS.map((rep) => (
                  <g key={rep.id}>
                    <motion.line
                      x1={rep.x}
                      y1={rep.y - 6}
                      x2={rep.x}
                      y2={rep.y + 10}
                      stroke="#94A3B8"
                      strokeWidth="2"
                      animate={{ opacity: cascadeActive ? 0 : 0.85 }}
                      transition={{ duration: 0.14, delay: cascadeActive ? rep.delay : 0 }}
                    />
                    <motion.g
                      animate={cascadeActive ? { y: -5, opacity: 0.25 } : { y: 0, opacity: 0.9 }}
                      transition={{ duration: 0.35, delay: cascadeActive ? rep.delay : 0, ease: EASE_SCI }}
                    >
                      <circle cx={rep.x} cy={rep.y - 11} r="7" fill="#475569" />
                      <text x={rep.x} y={rep.y - 8.5} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
                        Q
                      </text>
                    </motion.g>
                    <motion.g
                      style={{ transformOrigin: `${rep.x}px ${rep.y + 14}px` }}
                      animate={cascadeActive ? { y: 6, scale: 1.24, opacity: 1 } : { y: 0, scale: 1, opacity: 0.65 }}
                      transition={{ duration: 0.38, delay: cascadeActive ? rep.delay : 0, ease: EASE_SCI }}
                    >
                      {cascadeActive && <circle cx={rep.x} cy={rep.y + 14} r="13" fill="#0D9488" fillOpacity="0.26" />}
                      <circle cx={rep.x} cy={rep.y + 14} r="7.5" fill={cascadeActive ? '#0D9488' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.3" />
                      <text
                        x={rep.x}
                        y={rep.y + 17}
                        textAnchor="middle"
                        fill={cascadeActive ? '#FFFFFF' : '#475569'}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.5"
                        fontWeight="700"
                      >
                        F
                      </text>
                    </motion.g>
                  </g>
                ))}
              </svg>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2">
              <div
                className="flex items-center justify-between rounded-xl px-3.5 py-2"
                style={{
                  backgroundColor: cascadeActive ? 'rgba(13, 148, 136, 0.1)' : 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span className="font-mono-sci text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
                  CLEAVED REPORTERS
                </span>
                <span className="font-mono-sci text-xs font-extrabold" style={{ color: cascadeActive ? '#0F766E' : 'var(--text-primary)' }}>
                  {cleavedDisplay}
                </span>
              </div>
              <div
                className="flex items-center justify-center rounded-xl px-3 py-2 text-center"
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                <span className="font-mono-sci text-[10.5px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                  LoD: ~10⁻¹⁸ M (aM) · ISOTHERMAL (NO PCR)
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ai-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            className="flex min-h-0 flex-1 flex-col justify-between gap-2.5"
          >
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onKeyDown={stopKeys}
                onClick={(e) => {
                  e.stopPropagation();
                  setAiDenoised((v) => !v);
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-all"
                style={{
                  backgroundColor: aiDenoised ? '#B45309' : 'var(--accent-primary)',
                  boxShadow: '0 3px 10px -3px rgba(67, 56, 202, 0.35)',
                }}
              >
                <BrainCircuit size={13} />
                {aiDenoised ? 'View Raw Blood Signal' : 'Apply ML / AI Denoising'}
              </button>

              <span
                className="font-mono-sci rounded-full px-2.5 py-1 text-[10px] font-bold"
                style={{
                  backgroundColor: aiDenoised ? 'rgba(13, 148, 136, 0.14)' : 'var(--danger-soft)',
                  color: aiDenoised ? '#0F766E' : '#B45309',
                  border: aiDenoised ? '1px solid rgba(13, 148, 136, 0.42)' : '1px solid rgba(217, 119, 6, 0.4)',
                }}
              >
                {aiDenoised ? 'AI-FILTERED SNR: 38.6 dB · 9× BOOST' : 'RAW SNR: 4.2 dB'}
              </span>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2.5"
              style={{ backgroundColor: 'rgba(238, 242, 255, 0.45)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="relative h-full max-h-[380px] w-full">
                <svg viewBox="0 0 560 220" className="h-full w-full" role="img" aria-label="AI removing biofouling noise from whole blood signal">
                  <rect x="24" y="14" width="516" height="184" rx="10" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.2" />
                  {[60, 105, 150].map((gy) => (
                    <line key={gy} x1="40" y1={gy} x2="524" y2={gy} stroke="#F1F5F9" strokeWidth="1.2" />
                  ))}
                  <text x="36" y="31" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                    WHOLE BLOOD BIOFOULING NOISE VS. AI-EXTRACTED STEP
                  </text>
                  <text x="524" y="191" textAnchor="end" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    TIME (s) →
                  </text>

                  <motion.polyline
                    points={RAW_SIGNAL_POINTS}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    animate={{ opacity: aiDenoised ? 0.2 : 0.94 }}
                    transition={{ duration: 0.45 }}
                  />

                  {!aiDenoised && (
                    <g>
                      <rect x="330" y="145" width="182" height="22" rx="6" fill="#FFF7ED" stroke="#D97706" strokeOpacity="0.55" />
                      <text x="421" y="159" textAnchor="middle" fill="#B45309" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                        DRIFT + FOULING NOISE
                      </text>
                    </g>
                  )}
                </svg>

                {aiDenoised && (
                  <motion.div
                    initial={{ clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 0.95, ease: EASE_SCI }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <svg viewBox="0 0 560 220" className="h-full w-full" aria-hidden="true">
                      <path d={AI_PEAK_PATH} fill="none" stroke="#0D9488" strokeWidth="3.6" strokeLinecap="round" />
                      <rect x="268" y="42" width="246" height="22" rx="6" fill="#F0FDFA" stroke="#0D9488" strokeOpacity="0.65" />
                      <text x="391" y="56.5" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                        DRIFT REMOVED · CLEAN TARGET PEAK
                      </text>
                    </svg>
                  </motion.div>
                )}

                {aiDenoised && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '7%', opacity: 0.9 }}
                    animate={{ x: '93%', opacity: 0 }}
                    transition={{ duration: 1.0, ease: EASE_SCI }}
                    className="pointer-events-none absolute inset-y-4 left-0 w-1.5 rounded-full"
                    style={{
                      background: 'linear-gradient(180deg, #4338CA, #0D9488)',
                      boxShadow: '0 0 14px rgba(67, 56, 202, 0.55)',
                    }}
                  />
                )}
              </div>
            </div>

            <div
              className="flex shrink-0 items-center justify-center rounded-xl px-3.5 py-2 text-center"
              style={{
                backgroundColor: aiDenoised ? 'rgba(13, 148, 136, 0.1)' : 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <span className="font-mono-sci text-[10.5px] font-bold" style={{ color: aiDenoised ? '#0F766E' : 'var(--text-secondary)' }}>
                {aiDenoised
                  ? 'NEURAL DENOISING EXTRACTS TRACE TARGETS OUT OF WHOLE BLOOD DRIFT'
                  : 'BIOFOULING DRIFT NORMALLY BURIES TRACE-CONCENTRATION BINDING STEPS'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
