import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

const BASES = [
  { base: 'A', color: '#4338CA', yStep: 11 },
  { base: 'T', color: '#0D9488', yStep: 26 },
  { base: 'G', color: '#D97706', yStep: 7 },
  { base: 'C', color: '#6366F1', yStep: 20 },
];

export default function NanoporeMiniVisual() {
  const [paused, setPaused] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % BASES.length);
    }, 900);
    return () => window.clearInterval(id);
  }, [paused]);

  const activeBase = BASES[stepIdx];

  return (
    <div
      className="flex h-full min-h-0 flex-col justify-between gap-2 rounded-2xl p-3"
      style={{
        backgroundColor: 'rgba(238, 242, 255, 0.5)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Header + Pause/Play */}
      <div className="flex shrink-0 items-center justify-between gap-2">
        <span className="font-mono-sci text-[10px] font-bold uppercase tracking-wider" style={{ color: '#0F766E' }}>
          PROTEIN NANOPORE
        </span>
        <button
          type="button"
          aria-label={paused ? 'Play nanopore animation' : 'Pause nanopore animation'}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') e.stopPropagation();
          }}
          onClick={(e) => {
            e.stopPropagation();
            setPaused((p) => !p);
          }}
          className="flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold transition-all"
          style={{
            color: paused ? '#B45309' : 'var(--accent-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {paused ? <Play size={10} /> : <Pause size={10} />}
          {paused ? 'Paused' : 'Live'}
        </button>
      </div>

      {/* Larger, Smooth ssDNA Translocation Pore SVG */}
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-white/90 px-2 py-1">
        <svg
          viewBox="0 0 230 142"
          className="h-full max-h-[260px] w-full"
          role="img"
          aria-label="Single-stranded DNA threading through protein nanopore constriction"
        >
          <defs>
            <clipPath id="strandClip2">
              <rect x="60" y="6" width="110" height="130" />
            </clipPath>
          </defs>

          {/* Lipid Bilayer Membrane */}
          <rect x="10" y="54" width="72" height="32" rx="6" fill="#E0E7FF" stroke="#6366F1" strokeOpacity="0.45" />
          <rect x="148" y="54" width="72" height="32" rx="6" fill="#E0E7FF" stroke="#6366F1" strokeOpacity="0.45" />
          <text x="46" y="73" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
            MEMBRANE
          </text>
          <text x="184" y="73" textAnchor="middle" fill="#4338CA" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
            MEMBRANE
          </text>

          {/* Sculpted Nanopore Channel */}
          <path
            d="M 80 38 C 92 48, 99 60, 99 70 C 99 80, 92 92, 80 102 L 96 102 C 104 90, 106 80, 106 70 C 106 60, 104 50, 96 38 Z"
            fill="#0D9488"
            fillOpacity="0.9"
          />
          <path
            d="M 150 38 C 138 48, 131 60, 131 70 C 131 80, 138 92, 150 102 L 134 102 C 126 90, 124 80, 124 70 C 124 60, 126 50, 134 38 Z"
            fill="#0D9488"
            fillOpacity="0.9"
          />

          {/* Threading ssDNA Strand with Colored Bases */}
          <g clipPath="url(#strandClip2)">
            <motion.g
              animate={paused ? { y: -14 } : { y: [-46, 2] }}
              transition={paused ? { duration: 0.2 } : { duration: 3.6, repeat: Infinity, ease: 'linear' }}
            >
              <line x1="115" y1="-16" x2="115" y2="196" stroke="#1E1B4B" strokeWidth="2.8" />
              {[...BASES, ...BASES, ...BASES, ...BASES].map((item, idx) => {
                const baseY = idx * 15;
                return (
                  <g key={idx}>
                    <line x1="115" y1={baseY} x2="127" y2={baseY} stroke={item.color} strokeWidth="2.8" strokeLinecap="round" />
                    <circle cx="130" cy={baseY} r="3.4" fill={item.color} />
                  </g>
                );
              })}
            </motion.g>
          </g>

          {/* Constriction Reader Sensor Ring */}
          <rect x="98" y="62" width="34" height="16" rx="5" fill="none" stroke={activeBase.color} strokeWidth="1.8" strokeDasharray="3 2" />

          {/* Bold Live Basecall Pill */}
          <rect x="152" y="12" width="68" height="22" rx="7" fill="#FFFFFF" stroke={activeBase.color} strokeWidth="1.4" />
          <text
            x="186"
            y="26.5"
            textAnchor="middle"
            fill={activeBase.color}
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
            fontWeight="800"
          >
            {`BASE: ${activeBase.base}`}
          </text>
        </svg>
      </div>

      {/* Crisp 4-Step Ionic Current Readout */}
      <div className="shrink-0 rounded-xl bg-white/95 px-3 py-2" style={{ border: '1px solid var(--border-subtle)' }}>
        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono-sci text-[9px] font-bold" style={{ color: 'var(--text-secondary)' }}>
            IONIC CURRENT (pA)
          </span>
          <div className="flex items-center gap-1.5">
            {BASES.map((b, i) => (
              <span
                key={b.base}
                className="font-mono-sci rounded px-1.5 py-0.5 text-[9.5px] font-bold transition-all"
                style={{
                  backgroundColor: i === stepIdx ? b.color : 'transparent',
                  color: i === stepIdx ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {b.base}
              </span>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 210 34" className="h-7 w-full" aria-hidden="true">
          <path
            d="M 4 11 L 50 11 L 54 26 L 100 26 L 104 7 L 150 7 L 154 20 L 206 20"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <motion.g animate={{ x: stepIdx * 50 }} transition={{ duration: 0.25 }}>
            <circle cx="27" cy={activeBase.yStep} r="4.2" fill={activeBase.color} stroke="#FFFFFF" strokeWidth="1.4" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
