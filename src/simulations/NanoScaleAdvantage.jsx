import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles, Crosshair } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const SCALE_MODES = [
  {
    id: 'bulk',
    label: 'Bulk · 1 cm',
    volume: 'Constant (1.0×)',
    surface: '1×',
    loading: 'Sparse',
  },
  {
    id: 'micro',
    label: 'Micro · 10 µm',
    volume: 'Constant (1.0×)',
    surface: '10³×',
    loading: 'Moderate',
  },
  {
    id: 'nano',
    label: 'Nano · 10 nm',
    volume: 'Constant (1.0×)',
    surface: '10⁶×',
    loading: 'Ultra-Dense',
  },
];

const PHYSICS_PILLS = ['LSPR Plasmonics', 'Quantum Confinement', 'Direct Electron Transfer'];

const LOD_PLATFORMS = [
  {
    id: 'glucose',
    name: 'Conventional Glucose Strip',
    rangeLabel: 'mM – 100 µM',
    pct: 12,
    isNano: false,
    mechanism: 'Enzymatic redox (Macroscale baseline)',
  },
  {
    id: 'lfa',
    name: 'Classic LFA Strip (AuNP)',
    rangeLabel: 'nM – 30 pM',
    pct: 50,
    isNano: false,
    mechanism: 'Visual LSPR colorimetric aggregation',
  },
  {
    id: 'piezo',
    name: 'Piezoelectric (QCM / Cantilever)',
    rangeLabel: 'nM – pM',
    pct: 60,
    isNano: false,
    mechanism: 'Label-free nanomechanical mass shift',
  },
  {
    id: 'echem',
    name: 'Electrochemical (CNT / AuNP / EIS)',
    rangeLabel: 'pM – fM',
    pct: 80,
    isNano: true,
    mechanism: 'Enhanced surface area & fast electron transfer',
  },
  {
    id: 'graphene',
    name: 'Graphene BioFET & SERS',
    rangeLabel: '100 fM – 300 aM',
    pct: 89,
    isNano: true,
    mechanism: 'Ultra-high carrier mobility & 10¹²× Raman hotspots',
  },
  {
    id: 'crispr',
    name: 'CRISPR-Cas + Nanobiosensor',
    rangeLabel: 'fM – aM',
    pct: 100,
    isNano: true,
    mechanism: 'Collateral cleavage single-molecule amplification',
  },
];

const LOG_TICKS = [
  { label: '1 mM', pos: 0 },
  { label: '1 µM', pos: 20 },
  { label: '1 nM', pos: 40 },
  { label: '1 pM', pos: 60 },
  { label: '1 fM', pos: 80 },
  { label: '1 aM', pos: 100 },
];

// Helper to draw clean isometric cube centered at (cx, cy) with edge size s
function IsoCube({ cx, cy, s, showPins = false, pinScale = 1 }) {
  const dx = s * 0.866;
  const dy = s * 0.5;
  const top = `${cx},${cy - s} ${cx + dx},${cy - dy} ${cx},${cy} ${cx - dx},${cy - dy}`;
  const left = `${cx - dx},${cy - dy} ${cx},${cy} ${cx},${cy + s} ${cx - dx},${cy + dy}`;
  const right = `${cx},${cy} ${cx + dx},${cy - dy} ${cx + dx},${cy + dy} ${cx},${cy + s}`;

  return (
    <g>
      <polygon points={top} fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.3" strokeLinejoin="round" />
      <polygon points={left} fill="#C7D2FE" stroke="#4338CA" strokeWidth="1.3" strokeLinejoin="round" />
      <polygon points={right} fill="#A5B4FC" stroke="#4338CA" strokeWidth="1.3" strokeLinejoin="round" />
      {showPins && (
        <g stroke="#0D9488" strokeWidth={1.3 * pinScale} strokeLinecap="round">
          <line x1={cx} y1={cy - s * 0.55} x2={cx} y2={cy - s * 0.55 - 8 * pinScale} />
          <circle cx={cx} cy={cy - s * 0.55 - 9 * pinScale} r={2.2 * pinScale} fill="#0D9488" />
          <line x1={cx - dx * 0.45} y1={cy - dy * 0.9} x2={cx - dx * 0.45} y2={cy - dy * 0.9 - 7 * pinScale} />
          <circle cx={cx - dx * 0.45} cy={cy - dy * 0.9 - 8 * pinScale} r={2 * pinScale} fill="#0D9488" />
          <line x1={cx + dx * 0.45} y1={cy - dy * 0.9} x2={cx + dx * 0.45} y2={cy - dy * 0.9 - 7 * pinScale} />
          <circle cx={cx + dx * 0.45} cy={cy - dy * 0.9 - 8 * pinScale} r={2 * pinScale} fill="#0D9488" />
        </g>
      )}
    </g>
  );
}

// 2x2x2 micro cubes in isometric back-to-front painter's order
const MICRO_COORDS = (() => {
  const items = [];
  const step = 28;
  for (let z = 0; z < 2; z += 1) {
    for (let x = 0; x < 2; x += 1) {
      for (let y = 0; y < 2; y += 1) {
        const cx = 170 + (x - y) * step * 0.866;
        const cy = 112 + (x + y) * step * 0.5 - z * step;
        items.push({ cx, cy, key: `${x}-${y}-${z}` });
      }
    }
  }
  return items;
})();

// 36 glowing nanoparticles (6x6 lattice)
const NANO_PARTICLES = (() => {
  const items = [];
  const cols = 6;
  const rows = 6;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const cx = 92 + c * 31 + (r % 2 === 1 ? 6 : -2);
      const cy = 28 + r * 24;
      items.push({ cx, cy, id: `${r}-${c}`, delay: (r * cols + c) * 0.01 });
    }
  }
  return items;
})();

export function SurfaceSubdivisionSimulator() {
  const [scaleId, setScaleId] = useState('nano');
  const activeScale = SCALE_MODES.find((m) => m.id === scaleId) || SCALE_MODES[2];

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Header + Segmented Scale Switcher */}
      <div className="flex shrink-0 flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers size={15} style={{ color: 'var(--accent-primary)' }} />
            <span className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              Surface-to-Volume Subdivision
            </span>
          </div>
          <span
            className="font-mono-sci rounded-md px-2 py-0.5 text-[10px] font-semibold"
            style={{
              backgroundColor: scaleId === 'nano' ? 'rgba(13, 148, 136, 0.12)' : 'var(--bg-elevated)',
              color: scaleId === 'nano' ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          >
            SA/V ∝ 1/r
          </span>
        </div>

        {/* 3-Step Segmented Control */}
        <div
          className="grid grid-cols-3 gap-1 rounded-xl p-1"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {SCALE_MODES.map((mode) => {
            const active = mode.id === scaleId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScaleId(mode.id);
                }}
                className="font-mono-sci cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all"
                style={{
                  backgroundColor: active ? '#FFFFFF' : 'transparent',
                  color: active
                    ? mode.id === 'nano'
                      ? 'var(--accent-secondary)'
                      : 'var(--accent-primary)'
                    : 'var(--text-secondary)',
                  boxShadow: active ? '0 2px 8px -2px rgba(67, 56, 202, 0.16)' : 'none',
                }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Geometric Subdivision SVG Viewport */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.45)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <AnimatePresence mode="wait">
          {scaleId === 'bulk' && (
            <motion.svg
              key="bulk"
              viewBox="0 0 340 180"
              className="h-full max-h-[185px] w-full"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: EASE_SCI }}
            >
              <IsoCube cx={170} cy={98} s={56} showPins pinScale={1.15} />
            </motion.svg>
          )}

          {scaleId === 'micro' && (
            <motion.svg
              key="micro"
              viewBox="0 0 340 180"
              className="h-full max-h-[185px] w-full"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28, ease: EASE_SCI }}
            >
              {MICRO_COORDS.map((c, idx) => (
                <motion.g
                  key={c.key}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.25, delay: idx * 0.025, ease: EASE_SCI }}
                >
                  <IsoCube cx={c.cx} cy={c.cy} s={24} showPins={idx >= 4} pinScale={0.85} />
                </motion.g>
              ))}
            </motion.svg>
          )}

          {scaleId === 'nano' && (
            <motion.svg
              key="nano"
              viewBox="0 0 340 180"
              className="h-full max-h-[185px] w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_SCI }}
            >
              <defs>
                <radialGradient id="nanoSphereGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#818CF8" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0.85" />
                </radialGradient>
              </defs>
              {NANO_PARTICLES.map((p) => (
                <motion.g
                  key={p.id}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, delay: p.delay, ease: EASE_SCI }}
                >
                  {/* Radial receptor pins around every nanoparticle */}
                  <g stroke="#0D9488" strokeWidth="1" opacity="0.85">
                    <line x1={p.cx} y1={p.cy - 6.5} x2={p.cx} y2={p.cy - 10} />
                    <line x1={p.cx + 5.5} y1={p.cy - 3.5} x2={p.cx + 8.5} y2={p.cy - 5.5} />
                    <line x1={p.cx - 5.5} y1={p.cy - 3.5} x2={p.cx - 8.5} y2={p.cy - 5.5} />
                    <line x1={p.cx} y1={p.cy + 6.5} x2={p.cx} y2={p.cy + 10} />
                  </g>
                  <circle cx={p.cx} cy={p.cy} r="6.8" fill="url(#nanoSphereGrad)" stroke="#4338CA" strokeWidth="0.8" />
                </motion.g>
              ))}
            </motion.svg>
          )}
        </AnimatePresence>
      </div>

      {/* Live Mono Counters */}
      <div className="grid shrink-0 grid-cols-3 gap-2">
        <div
          className="rounded-xl px-2.5 py-2"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="text-[10px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Total Volume
          </div>
          <div className="font-mono-sci mt-0.5 text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {activeScale.volume}
          </div>
        </div>

        <div
          className="rounded-xl px-2.5 py-2"
          style={{
            backgroundColor: scaleId === 'nano' ? 'rgba(13, 148, 136, 0.10)' : 'var(--bg-elevated)',
            border:
              scaleId === 'nano'
                ? '1px solid rgba(13, 148, 136, 0.35)'
                : '1px solid var(--border-subtle)',
          }}
        >
          <div className="text-[10px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Active Surface Area
          </div>
          <div
            className="font-mono-sci mt-0.5 text-xs font-bold"
            style={{ color: scaleId === 'nano' ? 'var(--accent-secondary)' : 'var(--accent-primary)' }}
          >
            {activeScale.surface}
          </div>
        </div>

        <div
          className="rounded-xl px-2.5 py-2"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="text-[10px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Receptor Loading
          </div>
          <div className="font-mono-sci mt-0.5 text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {activeScale.loading}
          </div>
        </div>
      </div>

      {/* 3 Compact Physics Pills */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5">
        {PHYSICS_PILLS.map((pill) => (
          <span
            key={pill}
            className="font-mono-sci inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent-primary)',
            }}
          >
            <Sparkles size={10} style={{ color: 'var(--accent-secondary)' }} />
            {pill}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

export function LodLogarithmicSpectrum() {
  const [selectedId, setSelectedId] = useState('graphene');
  const activePlatform = LOD_PLATFORMS.find((p) => p.id === selectedId) || LOD_PLATFORMS[4];

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Header + Clinical Zone Legend */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair size={15} style={{ color: 'var(--accent-secondary)' }} />
          <span className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            Limit of Detection (LoD) Spectrum
          </span>
        </div>

        <span
          className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
          style={{
            backgroundColor: 'rgba(13, 148, 136, 0.11)',
            border: '1px solid rgba(13, 148, 136, 0.35)',
            color: 'var(--accent-secondary)',
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
          Early Cancer Liquid Biopsy &amp; Viral RNA Zone (1 pM – 100 aM)
        </span>
      </div>

      {/* Main Chart Body (Aligned label | track | readout columns) */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-between">
        {/* Top Clinical Zone Callout Banner positioned purely above the track */}
        <div className="grid grid-cols-[106px_1fr_72px] items-end gap-2 pb-1 sm:grid-cols-[204px_1fr_108px]">
          <span className="font-mono-sci text-[10px] font-semibold uppercase" style={{ color: 'var(--text-secondary)' }}>
            Platform
          </span>
          <div className="relative h-5">
            <div
              className="font-mono-sci absolute top-0 flex items-center justify-center whitespace-nowrap rounded-t-md px-0.5 text-[7px] font-bold tracking-tight sm:px-1 sm:text-[9px]"
              style={{
                left: '60%',
                width: '32%',
                height: '100%',
                backgroundColor: 'rgba(217, 119, 6, 0.13)',
                color: '#B45309',
                borderTop: '1px solid rgba(217, 119, 6, 0.4)',
                borderLeft: '1px dashed rgba(217, 119, 6, 0.5)',
                borderRight: '1px dashed rgba(217, 119, 6, 0.5)',
              }}
            >
              LIQUID BIOPSY
            </div>
          </div>
          <span
            className="font-mono-sci text-right text-[10px] font-semibold uppercase"
            style={{ color: 'var(--text-secondary)' }}
          >
            LoD Reach
          </span>
        </div>

        {/* Rows Container with Vertical Clinical Zone Overlay aligned to middle track */}
        <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-1.5">
          {/* Background Clinical Zone Band spanning ONLY the middle track column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-[106px_1fr_72px] gap-2 sm:grid-cols-[204px_1fr_108px]"
          >
            <div />
            <div className="relative h-full">
              <div
                className="absolute inset-y-0"
                style={{
                  left: '60%',
                  width: '32%',
                  background:
                    'linear-gradient(180deg, rgba(217, 119, 6, 0.09) 0%, rgba(13, 148, 136, 0.10) 100%)',
                  borderLeft: '1px dashed rgba(217, 119, 6, 0.42)',
                  borderRight: '1px dashed rgba(217, 119, 6, 0.42)',
                }}
              />
            </div>
            <div />
          </div>

          {LOD_PLATFORMS.map((p, idx) => {
            const isSelected = p.id === selectedId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(p.id);
                }}
                onMouseEnter={() => setSelectedId(p.id)}
                className="relative z-10 grid flex-1 cursor-pointer grid-cols-[106px_1fr_72px] items-center gap-2 rounded-lg px-1 text-left transition-colors focus:outline-none sm:grid-cols-[204px_1fr_108px] sm:px-1.5"
                style={{
                  backgroundColor: isSelected ? 'rgba(238, 242, 255, 0.85)' : 'transparent',
                  border: isSelected ? '1px solid var(--border-subtle)' : '1px solid transparent',
                }}
              >
                <span
                  className="truncate text-[11px] font-semibold"
                  style={{
                    color: isSelected
                      ? p.isNano
                        ? 'var(--accent-secondary)'
                        : 'var(--accent-primary)'
                      : 'var(--text-primary)',
                  }}
                >
                  {p.name}
                </span>

                {/* Log Track */}
                <div
                  className="relative h-4 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'rgba(221, 214, 254, 0.35)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${p.pct}%` }}
                    transition={{ duration: 0.65, delay: 0.08 + idx * 0.06, ease: EASE_SCI }}
                    className="h-full rounded-full"
                    style={{
                      background: p.isNano
                        ? 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
                        : 'linear-gradient(90deg, #94A3B8 0%, #6366F1 100%)',
                      opacity: isSelected ? 1 : 0.78,
                    }}
                  />
                </div>

                <span
                  className="font-mono-sci whitespace-nowrap text-right text-[10px] font-semibold"
                  style={{
                    color: p.isNano ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                  }}
                >
                  {p.rangeLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Log Axis Ticks aligned to exact middle track */}
        <div className="grid grid-cols-[106px_1fr_72px] gap-2 pt-1.5 sm:grid-cols-[204px_1fr_108px]">
          <div />
          <div className="relative h-4">
            {LOG_TICKS.map((t) => (
              <span
                key={t.label}
                className="font-mono-sci absolute top-0 whitespace-nowrap text-[9.5px] font-semibold"
                style={{
                  left: `${t.pos}%`,
                  transform:
                    t.pos === 0
                      ? 'translateX(0%)'
                      : t.pos === 100
                      ? 'translateX(-100%)'
                      : 'translateX(-50%)',
                  color: t.pos >= 60 ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                }}
              >
                {t.label}
              </span>
            ))}
          </div>
          <div />
        </div>
      </div>

      {/* 1-Line Active Mechanism Readout */}
      <div
        className="flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2 text-[11.5px]">
          <span
            className="font-mono-sci shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold"
            style={{
              backgroundColor: activePlatform.isNano
                ? 'var(--accent-secondary)'
                : 'var(--accent-primary)',
              color: '#FFFFFF',
            }}
          >
            MECHANISM
          </span>
          <span className="shrink-0 font-semibold" style={{ color: 'var(--text-primary)' }}>
            {activePlatform.name}:
          </span>
          <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
            {activePlatform.mechanism}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}
