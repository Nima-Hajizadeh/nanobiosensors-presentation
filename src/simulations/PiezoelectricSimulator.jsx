import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, RotateCcw, Waves, AlertTriangle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const MASS_STEPS = [
  { step: 0, dm: '0', df: '0', freqLabel: '5.000000 MHz', waveCycles: 6.2, speed: 1 },
  { step: 1, dm: '240', df: '−42', freqLabel: '4.999958 MHz', waveCycles: 4.9, speed: 0.78 },
  { step: 2, dm: '480', df: '−85', freqLabel: '4.999915 MHz', waveCycles: 3.7, speed: 0.58 },
  { step: 3, dm: '720', df: '−128', freqLabel: '4.999872 MHz', waveCycles: 2.6, speed: 0.42 },
];

const MOLECULE_X = [116, 162, 208, 254, 300, 346];

export default function PiezoelectricSimulator() {
  const [massStep, setMassStep] = useState(0); // 0..3
  const [viscousSerum, setViscousSerum] = useState(false);
  const canvasWrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [canvasDims, setCanvasDims] = useState({ w: 420, h: 92 });

  const simRef = useRef({ massStep: 0, viscousSerum: false, phase: 0 });

  useEffect(() => {
    simRef.current.massStep = massStep;
    simRef.current.viscousSerum = viscousSerum;
  }, [massStep, viscousSerum]);

  useEffect(() => {
    if (!canvasWrapRef.current) return undefined;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(240, Math.floor(entry.contentRect.width));
        const h = Math.max(76, Math.floor(entry.contentRect.height));
        setCanvasDims({ w, h });
      }
    });
    ro.observe(canvasWrapRef.current);
    return () => ro.disconnect();
  }, []);

  // 60fps Resonance Sine Wave Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { w, h } = canvasDims;
      const dpr = window.devicePixelRatio || 1;
      const tw = Math.floor(w * dpr);
      const th = Math.floor(h * dpr);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }

      const st = simRef.current;
      const cfg = MASS_STEPS[st.massStep];
      st.phase += dt * 4.5 * cfg.speed;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Center baseline
      const midY = h / 2;
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.7)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(8, midY);
      ctx.lineTo(w - 8, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Resonance Sine Wave (damped in Viscous Serum)
      const amp = (h * 0.34) * (st.viscousSerum ? 0.42 : 1.0);
      const cycles = cfg.waveCycles;

      ctx.strokeStyle = st.viscousSerum ? '#D97706' : st.massStep > 0 ? '#0D9488' : '#4338CA';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();

      for (let x = 8; x <= w - 8; x += 2) {
        const u = (x - 8) / (w - 16);
        // Subtle viscoelastic decay envelope along X in Viscous Serum
        const env = st.viscousSerum ? Math.exp(-u * 0.85) : 1;
        const y = midY + Math.sin(u * Math.PI * 2 * cycles - st.phase) * amp * env;
        if (x === 8) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [canvasDims]);

  const currentCfg = MASS_STEPS[massStep];

  return (
    <GlassCard className="flex flex-col justify-between gap-2 p-4 lg:h-full lg:min-h-0">
      {/* Compact Header Pill + Sauerbrey Formula */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--accent-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Waves size={11} />
          QCM · QUARTZ CRYSTAL MICROBALANCE
        </span>

        <span
          className="font-mono-sci rounded-md px-2 py-0.5 text-[10.5px] font-bold"
          style={{
            backgroundColor: 'rgba(13, 148, 136, 0.10)',
            color: 'var(--accent-secondary)',
            border: '1px solid rgba(13, 148, 136, 0.3)',
          }}
        >
          Δf = −Cf · Δm
        </span>
      </div>

      {/* Interactive Controls */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={massStep >= 3}
            onClick={(e) => {
              e.stopPropagation();
              setMassStep((s) => Math.min(3, s + 1));
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <Layers size={13} />
            Bind Biomolecule ({massStep}/3)
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMassStep(0);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <RotateCcw size={12} />
            Reset Crystal
          </button>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setViscousSerum((v) => !v);
          }}
          className="font-mono-sci inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold transition-colors"
          style={{
            backgroundColor: viscousSerum ? 'var(--danger-soft)' : 'var(--bg-elevated)',
            color: viscousSerum ? '#B45309' : 'var(--text-primary)',
            border: viscousSerum
              ? '1px solid rgba(217, 119, 6, 0.45)'
              : '1px solid var(--border-subtle)',
          }}
        >
          {viscousSerum ? 'Medium: Viscous Serum' : 'Medium: Buffer'}
        </button>
      </div>

      {/* Top Visual: Vibrating AT-Cut Quartz Crystal + Bound Mass Layers */}
      <div
        className="flex min-h-0 flex-[48] items-center justify-center overflow-hidden rounded-xl p-2"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.48)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <svg viewBox="0 0 460 128" className="h-full max-h-[138px] w-full" role="img" aria-label="Vibrating AT-cut quartz crystal with bound biomolecule layers">
          {/* Liquid / Serum background tint when Viscous Serum is active */}
          {viscousSerum && (
            <rect x="20" y="6" width="420" height="116" rx="10" fill="rgba(217, 119, 6, 0.08)" />
          )}

          {/* Oscillating Crystal + Electrodes + Bound Mass (GPU x transform) */}
          <motion.g
            animate={{
              x: viscousSerum
                ? [-2.5, 2.5, -2.5]
                : [-5.5, 5.5, -5.5],
            }}
            transition={{
              duration: 0.48 / currentCfg.speed,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Bottom Gold Electrode */}
            <rect x="86" y="100" width="288" height="9" rx="2" fill="#D97706" />
            {/* AT-Cut Quartz Crystal */}
            <rect x="74" y="68" width="312" height="32" rx="4" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.6" />
            <text x="230" y="88" textAnchor="middle" fill="#1E1B4B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
              AT-CUT QUARTZ CRYSTAL (5 MHz)
            </text>
            {/* Top Gold Electrode */}
            <rect x="86" y="59" width="288" height="9" rx="2" fill="#F59E0B" />

            {/* Mass Layers 1..3 docked on Top Electrode */}
            {[1, 2, 3].map((layer) => (
              <motion.g
                key={layer}
                initial={false}
                animate={{
                  opacity: massStep >= layer ? 1 : 0,
                  y: massStep >= layer ? 0 : -12,
                }}
                transition={{ duration: 0.3, ease: EASE_SCI }}
              >
                {MOLECULE_X.map((mx) => (
                  <circle
                    key={`${layer}-${mx}`}
                    cx={mx + (layer % 2 === 0 ? 10 : 0)}
                    cy={53 - (layer - 1) * 12}
                    r="5.5"
                    fill="#0D9488"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                ))}
              </motion.g>
            ))}
          </motion.g>

          {/* Shear Oscillation Direction Indicator */}
          <text x="230" y="121" textAnchor="middle" fill="#4B5563" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
            ↔ SHEAR OSCILLATION ({viscousSerum ? 'VISCOUS DAMPED' : 'UNDAMPED BUFFER'})
          </text>
        </svg>
      </div>

      {/* Middle Visual: 60fps Resonance Sine Wave */}
      <div
        className="flex min-h-0 flex-[44] flex-col justify-between rounded-xl p-2.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="font-mono-sci text-[10.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
            f₀ = {currentCfg.freqLabel}
          </span>

          {viscousSerum ? (
            <span
              className="font-mono-sci inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9.5px] font-bold"
              style={{
                backgroundColor: 'var(--danger-soft)',
                color: '#B45309',
              }}
            >
              <AlertTriangle size={10} />
              DISSIPATION ΔD ↑ · Viscoelastic Loss
            </span>
          ) : (
            <span className="font-mono-sci text-[10px] font-semibold" style={{ color: 'var(--accent-secondary)' }}>
              {massStep === 0 ? 'BASELINE RESONANCE' : 'FREQUENCY DOWN-SHIFT'}
            </span>
          )}
        </div>

        <div ref={canvasWrapRef} className="min-h-0 flex-1 w-full">
          <canvas
            ref={canvasRef}
            style={{ width: canvasDims.w, height: canvasDims.h }}
            className="block"
          />
        </div>
      </div>

      {/* Bottom 2 Mono Readouts */}
      <div className="grid shrink-0 grid-cols-2 gap-2">
        <div
          className="rounded-xl px-3 py-1.5"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <span className="block text-[9.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
            MASS LOADING (Δm)
          </span>
          <span className="font-mono-sci text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
            {currentCfg.dm} ng/cm²
          </span>
        </div>

        <div
          className="rounded-xl px-3 py-1.5"
          style={{
            backgroundColor: massStep > 0 ? 'rgba(13, 148, 136, 0.10)' : 'var(--bg-elevated)',
            border: massStep > 0
              ? '1px solid rgba(13, 148, 136, 0.35)'
              : '1px solid var(--border-subtle)',
          }}
        >
          <span className="block text-[9.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
            FREQUENCY SHIFT (Δf)
          </span>
          <span
            className="font-mono-sci text-xs font-bold"
            style={{ color: massStep > 0 ? 'var(--accent-secondary)' : 'var(--text-primary)' }}
          >
            {currentCfg.df} Hz
          </span>
        </div>
      </div>
    </GlassCard>
  );
}
