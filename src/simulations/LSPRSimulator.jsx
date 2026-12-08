import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, RotateCcw, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

// 18 AuNPs with dispersed (dx, dy) and aggregated cluster (ax, ay) offsets from (0,0) base
const AUNP_NODES = [
  // Cluster 1 (left-top)
  { id: 1, bx: 58, by: 48, ax: 32, ay: 28, r: 9.5, delay: 0 },
  { id: 2, bx: 112, by: 36, ax: -4, ay: 34, r: 9.5, delay: 0.03 },
  { id: 3, bx: 48, by: 102, ax: 34, ay: -6, r: 9.5, delay: 0.05 },
  { id: 4, bx: 116, by: 96, ax: -14, ay: -4, r: 9.5, delay: 0.02 },
  { id: 5, bx: 84, by: 148, ax: 20, ay: -42, r: 9.5, delay: 0.04 },
  { id: 6, bx: 146, by: 62, ax: -26, ay: 22, r: 9.5, delay: 0.06 },
  // Cluster 2 (center-bottom)
  { id: 7, bx: 174, by: 116, ax: 6, ay: 28, r: 9.5, delay: 0.01 },
  { id: 8, bx: 206, by: 168, ax: -12, ay: -10, r: 9.5, delay: 0.04 },
  { id: 9, bx: 142, by: 176, ax: 34, ay: -16, r: 9.5, delay: 0.05 },
  { id: 10, bx: 222, by: 112, ax: -26, ay: 36, r: 9.5, delay: 0.03 },
  { id: 11, bx: 184, by: 42, ax: 14, ay: 104, r: 9.5, delay: 0.02 },
  { id: 12, bx: 242, by: 178, ax: -34, ay: -24, r: 9.5, delay: 0.06 },
  // Cluster 3 (right-top)
  { id: 13, bx: 266, by: 48, ax: 10, ay: 36, r: 9.5, delay: 0.02 },
  { id: 14, bx: 312, by: 54, ax: -18, ay: 26, r: 9.5, delay: 0.05 },
  { id: 15, bx: 298, by: 112, ax: -6, ay: -14, r: 9.5, delay: 0.01 },
  { id: 16, bx: 256, by: 124, ax: 24, ay: -28, r: 9.5, delay: 0.04 },
  { id: 17, bx: 318, by: 162, ax: -24, ay: -50, r: 9.5, delay: 0.03 },
  { id: 18, bx: 274, by: 184, ax: 10, ay: -76, r: 9.5, delay: 0.06 },
];

const CLUSTER_CENTERS = [
  { id: 'c1', cx: 96, cy: 84 },
  { id: 'c2', cx: 192, cy: 150 },
  { id: 'c3', cx: 286, cy: 96 },
];

const CLUSTER_BRIDGES = [
  // Cluster 1 links
  { x1: 90, y1: 76, x2: 108, y2: 70 },
  { x1: 82, y1: 96, x2: 102, y2: 92 },
  { x1: 104, y1: 106, x2: 120, y2: 84 },
  // Cluster 2 links
  { x1: 180, y1: 144, x2: 194, y2: 158 },
  { x1: 176, y1: 160, x2: 196, y2: 148 },
  { x1: 198, y1: 146, x2: 208, y2: 154 },
  // Cluster 3 links
  { x1: 276, y1: 84, x2: 294, y2: 80 },
  { x1: 280, y1: 96, x2: 292, y2: 98 },
  { x1: 294, y1: 112, x2: 284, y2: 108 },
];

const DISPERSED_CURVE =
  'M 48 122 C 120 121, 178 118, 200 72 C 214 42, 222 24, 228 24 C 234 24, 242 42, 256 72 C 278 118, 360 121, 524 122';
const AGGREGATED_CURVE =
  'M 48 122 C 140 120, 238 110, 294 82 C 324 66, 344 40, 358 40 C 372 40, 392 66, 422 82 C 460 104, 490 118, 524 122';

const DISPERSED_AREA = `${DISPERSED_CURVE} L 524 124 L 48 124 Z`;
const AGGREGATED_AREA = `${AGGREGATED_CURVE} L 524 124 L 48 124 Z`;

const SPECTRUM_TICKS = [
  { label: '400 nm', x: 52 },
  { label: '470 nm', x: 148 },
  { label: '520 nm', x: 228, isPeak: 'dispersed' },
  { label: '615 nm', x: 358, isPeak: 'aggregated' },
  { label: '680 nm', x: 446 },
  { label: '750 nm', x: 522 },
];

export default function LSPRSimulator() {
  const [isAggregated, setIsAggregated] = useState(false);

  const toggleAnalyte = (e) => {
    e.stopPropagation();
    setIsAggregated((prev) => !prev);
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top Control Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono-sci inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-semibold tracking-wider transition-colors duration-300"
          style={{
            backgroundColor: isAggregated
              ? 'rgba(67, 56, 202, 0.11)'
              : 'rgba(220, 38, 38, 0.10)',
            border: isAggregated
              ? '1px solid rgba(67, 56, 202, 0.38)'
              : '1px solid rgba(220, 38, 38, 0.35)',
            color: isAggregated ? '#4338CA' : '#B91C1C',
          }}
        >
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: isAggregated ? '#4338CA' : '#DC2626' }}
          />
          {isAggregated ? 'AGGREGATED · BLUE-VIOLET' : 'DISPERSED · RUBY RED'}
        </span>

        <button
          type="button"
          onClick={toggleAnalyte}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-all hover:opacity-92 active:scale-[0.98]"
          style={{
            backgroundColor: isAggregated ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            boxShadow: '0 4px 14px -4px rgba(67, 56, 202, 0.32)',
          }}
        >
          {isAggregated ? <RotateCcw size={14} /> : <Plus size={14} />}
          {isAggregated ? 'Reset Dispersion' : 'Add Target Analyte'}
        </button>
      </div>

      {/* Middle Stage: 68% Colloidal Suspension Chamber + 32% Glass Cuvette */}
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-[68fr_32fr] lg:min-h-0">
        {/* Left 68%: Colloidal AuNP Chamber */}
        <div
          className="relative flex min-h-0 flex-col justify-between overflow-hidden rounded-xl p-2.5"
          style={{
            backgroundColor: 'rgba(238, 242, 255, 0.5)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between px-1">
            <span className="font-mono-sci text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Colloidal Suspension (10–40 nm)
            </span>
            <span className="font-mono-sci text-[10px] font-semibold" style={{ color: 'var(--accent-secondary)' }}>
              {isAggregated ? 'Plasmon Coupling ON' : 'Electrostatic Repulsion'}
            </span>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <svg viewBox="0 0 360 212" className="h-full max-h-[205px] w-full" role="img" aria-label="Gold nanoparticles colloidal dispersion and aggregation">
              <defs>
                <radialGradient id="auSphere" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="48%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#B45309" />
                </radialGradient>
                <radialGradient id="plasmonHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#4338CA" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#0D9488" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Pulsing plasmon-coupling halos around clusters (GPU scale + opacity) */}
              {isAggregated &&
                CLUSTER_CENTERS.map((c, idx) => (
                  <motion.circle
                    key={c.id}
                    cx={c.cx}
                    cy={c.cy}
                    r="44"
                    fill="url(#plasmonHalo)"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.55, 0.9, 0.55] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.25, ease: 'easeInOut' }}
                  />
                ))}

              {/* Target linker bridges (appear when aggregated) */}
              <motion.g
                initial={false}
                animate={{ opacity: isAggregated ? 1 : 0 }}
                transition={{ duration: 0.35, delay: isAggregated ? 0.22 : 0 }}
                stroke="#0D9488"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                {CLUSTER_BRIDGES.map((b, i) => (
                  <line key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} />
                ))}
              </motion.g>

              {/* 18 Gold Nanoparticles animated strictly via GPU x/y transforms */}
              {AUNP_NODES.map((p) => (
                <motion.g
                  key={p.id}
                  initial={false}
                  animate={
                    isAggregated
                      ? { x: p.ax, y: p.ay }
                      : {
                          x: [-2.5, 2.5, -2.5],
                          y: [2, -2, 2],
                        }
                  }
                  transition={
                    isAggregated
                      ? { type: 'spring', stiffness: 130, damping: 16, delay: p.delay }
                      : {
                          duration: 3.4 + p.delay * 18,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                >
                  <circle
                    cx={p.bx}
                    cy={p.by}
                    r={p.r}
                    fill="url(#auSphere)"
                    stroke="#FFFFFF"
                    strokeOpacity="0.6"
                    strokeWidth="1.1"
                  />
                </motion.g>
              ))}
            </svg>
          </div>
        </div>

        {/* Right 32%: Naked-Eye Glass Cuvette */}
        <div
          className="flex min-h-0 flex-col items-center justify-between rounded-xl p-2.5"
          style={{
            backgroundColor: 'rgba(238, 242, 255, 0.5)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <span className="font-mono-sci text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            Naked-Eye View
          </span>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <svg viewBox="0 0 140 205" className="h-full max-h-[185px] w-auto" role="img" aria-label="Laboratory cuvette changing color">
              <defs>
                <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.08" />
                  <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.32" />
                </linearGradient>
              </defs>

              {/* Cuvette Rim */}
              <rect x="30" y="16" width="80" height="10" rx="3" fill="#EEF2FF" stroke="#6366F1" strokeOpacity="0.45" strokeWidth="1.5" />

              {/* Cuvette Outer Glass Body */}
              <rect x="34" y="26" width="72" height="154" rx="8" fill="#FFFFFF" fillOpacity="0.65" stroke="#6366F1" strokeOpacity="0.45" strokeWidth="1.8" />

              {/* Liquid Fill */}
              <rect
                x="38"
                y="68"
                width="64"
                height="108"
                rx="5"
                style={{
                  fill: isAggregated ? '#4338CA' : '#DC2626',
                  transition: 'fill 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                opacity="0.88"
              />

              {/* Curved Liquid Meniscus */}
              <ellipse
                cx="70"
                cy="68"
                rx="32"
                ry="4.5"
                style={{
                  fill: isAggregated ? '#6366F1' : '#EF4444',
                  transition: 'fill 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              {/* Optical Glass Reflection */}
              <rect x="38" y="28" width="64" height="148" rx="5" fill="url(#glassShine)" pointerEvents="none" />
              <line x1="46" y1="36" x2="46" y2="168" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />

              <text x="70" y="197" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
                1 cm CUVETTE
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Panel: Live Animated UV-Vis Absorbance Spectrum */}
      <div
        className="flex shrink-0 flex-col gap-1.5 rounded-xl p-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
            UV-Vis Extinction Spectrum
          </span>
          <span
            className="font-mono-sci inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-[10.5px] font-bold transition-colors duration-300"
            style={{
              backgroundColor: isAggregated
                ? 'rgba(67, 56, 202, 0.10)'
                : 'rgba(220, 38, 38, 0.10)',
              color: isAggregated ? '#4338CA' : '#B91C1C',
            }}
          >
            <Sparkles size={11} />
            {isAggregated ? 'λ_max = 615 nm (Red-Shifted)' : 'λ_max = 520 nm'}
          </span>
        </div>

        <svg viewBox="0 0 560 144" className="h-[118px] w-full sm:h-[132px]" role="img" aria-label="UV-Vis absorbance spectrum shifting from 520 nm to 615 nm">
          <defs>
            <linearGradient id="uvAreaRed" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isAggregated ? '#4338CA' : '#DC2626'} stopOpacity="0.24" />
              <stop offset="100%" stopColor={isAggregated ? '#4338CA' : '#DC2626'} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Baseline & Y-Axis */}
          <line x1="44" y1="14" x2="44" y2="124" stroke="#CBD5E1" strokeWidth="1.3" />
          <line x1="44" y1="124" x2="534" y2="124" stroke="#CBD5E1" strokeWidth="1.3" />

          {/* Subtle horizontal grid */}
          <line x1="44" y1="42" x2="534" y2="42" stroke="#E2E8F0" strokeDasharray="3 4" />
          <line x1="44" y1="82" x2="534" y2="82" stroke="#E2E8F0" strokeDasharray="3 4" />

          {/* Sliding dashed vertical λ_max marker line via GPU x transform */}
          <motion.g
            initial={false}
            animate={{ x: isAggregated ? 358 : 228 }}
            transition={{ duration: 0.65, ease: EASE_SCI }}
          >
            <line
              x1="0"
              y1="16"
              x2="0"
              y2="124"
              stroke={isAggregated ? '#4338CA' : '#DC2626'}
              strokeWidth="1.4"
              strokeDasharray="4 3"
              opacity="0.7"
            />
          </motion.g>

          {/* Shaded Area under curve */}
          <path
            d={isAggregated ? AGGREGATED_AREA : DISPERSED_AREA}
            fill="url(#uvAreaRed)"
            style={{
              transition: 'd 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

          {/* Main Absorbance Curve */}
          <path
            d={isAggregated ? AGGREGATED_CURVE : DISPERSED_CURVE}
            fill="none"
            stroke={isAggregated ? '#4338CA' : '#DC2626'}
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              transition: 'd 0.65s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.65s ease',
            }}
          />

          {/* Y-Axis Label */}
          <text
            x="18"
            y="72"
            textAnchor="middle"
            transform="rotate(-90 18 72)"
            fill="#4B5563"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            fontWeight="600"
          >
            ABSORBANCE
          </text>

          {/* Wavelength Axis Ticks */}
          {SPECTRUM_TICKS.map((t) => {
            const activeTick =
              (t.isPeak === 'dispersed' && !isAggregated) ||
              (t.isPeak === 'aggregated' && isAggregated);
            return (
              <text
                key={t.label}
                x={t.x}
                y="138"
                textAnchor="middle"
                fill={
                  activeTick
                    ? isAggregated
                      ? '#4338CA'
                      : '#DC2626'
                    : '#4B5563'
                }
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight={activeTick ? '700' : '500'}
              >
                {t.label}
              </text>
            );
          })}
        </svg>
      </div>
    </GlassCard>
  );
}
