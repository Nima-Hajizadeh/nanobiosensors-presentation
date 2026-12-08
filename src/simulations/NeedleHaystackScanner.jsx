import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ScanLine, RotateCcw, Crosshair, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import { EASE_SCI } from '../utils/motion';

const PARTICLE_COUNT = 112;

function createParticles() {
  const list = [];
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    // Uniform distribution inside unit circle
    const angle = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * 0.88;
    const kind = i % 7 === 0 ? 'rbc' : i % 3 === 0 ? 'protein' : 'electrolyte';
    list.push({
      x: Math.cos(angle) * rad,
      y: Math.sin(angle) * rad,
      vx: (Math.random() - 0.5) * 0.0024,
      vy: (Math.random() - 0.5) * 0.0024,
      r: kind === 'rbc' ? 5.2 + Math.random() * 2 : kind === 'protein' ? 3.2 + Math.random() * 1.5 : 2 + Math.random() * 1.2,
      kind,
      baseAlpha: 0.36 + Math.random() * 0.28,
    });
  }
  return list;
}

export default function NeedleHaystackScanner() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'scanning' | 'locked'
  const [boxSize, setBoxSize] = useState(280);

  const stateRef = useRef({
    phase: 'idle',
    scanStart: 0,
    scanProgress: 0, // 0..1 across normalized -1..1 X
    particles: createParticles(),
    target: {
      x: 0.18,
      y: -0.14,
      vx: 0.0014,
      vy: 0.0011,
      angle: 0.45,
    },
  });

  useEffect(() => {
    stateRef.current.phase = phase;
    if (phase === 'scanning') {
      stateRef.current.scanStart = performance.now();
      stateRef.current.scanProgress = 0;
    }
  }, [phase]);

  // Keep circular canvas sized cleanly inside remaining vertical/horizontal space
  useEffect(() => {
    if (!wrapRef.current) return undefined;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const next = Math.max(180, Math.floor(Math.min(width, height)));
        setBoxSize(next);
      }
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  // 60fps Canvas Physics & Laser Sweep Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const drawFrame = (now) => {
      const dpr = window.devicePixelRatio || 1;
      const targetPx = Math.floor(boxSize * dpr);
      if (canvas.width !== targetPx || canvas.height !== targetPx) {
        canvas.width = targetPx;
        canvas.height = targetPx;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, boxSize, boxSize);

      const cx = boxSize / 2;
      const cy = boxSize / 2;
      const R = boxSize / 2 - 8;

      const st = stateRef.current;

      // Advance scan sweep (~1250ms)
      let sweepNormX = -1.2;
      if (st.phase === 'scanning') {
        const elapsed = now - st.scanStart;
        const p = Math.min(1, elapsed / 1250);
        st.scanProgress = p;
        sweepNormX = -1.05 + p * 2.1;
        if (p >= 1) {
          st.phase = 'locked';
          setPhase('locked');
        }
      } else if (st.phase === 'locked') {
        sweepNormX = 1.2;
      }

      // Update particle & target positions inside unit circle
      for (const p of st.particles) {
        p.x += p.vx;
        p.y += p.vy;
        const dist = Math.hypot(p.x, p.y);
        if (dist > 0.89) {
          const nx = p.x / dist;
          const ny = p.y / dist;
          const dot = p.vx * nx + p.vy * ny;
          p.vx -= 2 * dot * nx;
          p.vy -= 2 * dot * ny;
          p.x = nx * 0.885;
          p.y = ny * 0.885;
        }
      }

      const t = st.target;
      t.x += t.vx;
      t.y += t.vy;
      t.angle += 0.008;
      const tDist = Math.hypot(t.x, t.y);
      if (tDist > 0.62) {
        const nx = t.x / tDist;
        const ny = t.y / tDist;
        const dot = t.vx * nx + t.vy * ny;
        t.vx -= 2 * dot * nx;
        t.vy -= 2 * dot * ny;
        t.x = nx * 0.615;
        t.y = ny * 0.615;
      }

      // Draw circular blood-drop / microfluidic chamber
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const bgGrad = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.05, cx, cy, R);
      bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      bgGrad.addColorStop(0.7, 'rgba(238, 242, 255, 0.78)');
      bgGrad.addColorStop(1, 'rgba(221, 214, 254, 0.45)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, boxSize, boxSize);

      // Subtle concentric calibration rings inside chamber
      ctx.strokeStyle = 'rgba(67, 56, 202, 0.10)';
      ctx.lineWidth = 1;
      for (const ratio of [0.38, 0.7]) {
        ctx.beginPath();
        ctx.arc(cx, cy, R * ratio, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw 112 background serum interferents
      for (const p of st.particles) {
        const px = cx + p.x * R;
        const py = cy + p.y * R;
        const swept = st.phase === 'locked' || (st.phase === 'scanning' && p.x <= sweepNormX);
        const alpha = swept ? 0.19 : p.baseAlpha;

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        if (p.kind === 'rbc') {
          ctx.fillStyle = `rgba(100, 116, 139, ${alpha * 0.75})`;
        } else if (p.kind === 'protein') {
          ctx.fillStyle = `rgba(67, 56, 202, ${alpha * 0.62})`;
        } else {
          ctx.fillStyle = `rgba(129, 140, 248, ${alpha * 0.65})`;
        }
        ctx.fill();
      }

      // Draw Target ctDNA Double-Helix Strand
      const tx = cx + t.x * R;
      const ty = cy + t.y * R;
      const targetDetected = st.phase === 'locked' || (st.phase === 'scanning' && sweepNormX >= t.x);

      // Glow aura when detected
      if (targetDetected) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.005);
        const aura = ctx.createRadialGradient(tx, ty, 4, tx, ty, 30 + pulse * 10);
        aura.addColorStop(0, 'rgba(13, 148, 136, 0.36)');
        aura.addColorStop(0.6, 'rgba(13, 148, 136, 0.12)');
        aura.addColorStop(1, 'rgba(13, 148, 136, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(tx, ty, 40, 0, Math.PI * 2);
        ctx.fill();

        // Concentric ripple
        const rippleR = 16 + ((now * 0.025) % 24);
        const rippleAlpha = Math.max(0, 1 - (rippleR - 16) / 24) * 0.65;
        ctx.strokeStyle = `rgba(13, 148, 136, ${rippleAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(tx, ty, rippleR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Render miniature double-helix ctDNA strand
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(t.angle);
      const len = targetDetected ? 15 : 11;
      const amp = targetDetected ? 4.2 : 3.0;
      const strandColor = targetDetected ? '#0D9488' : 'rgba(67, 56, 202, 0.48)';
      const strandColor2 = targetDetected ? '#4338CA' : 'rgba(75, 85, 99, 0.45)';

      ctx.lineWidth = targetDetected ? 2.1 : 1.4;
      ctx.lineCap = 'round';

      // Base-pair rungs
      ctx.strokeStyle = targetDetected ? 'rgba(13, 148, 136, 0.65)' : 'rgba(99, 102, 241, 0.25)';
      ctx.lineWidth = 1;
      for (let s = -len + 3; s <= len - 3; s += 4.5) {
        const yOff = Math.sin(s * 0.35) * amp;
        ctx.beginPath();
        ctx.moveTo(s, yOff);
        ctx.lineTo(s, -yOff);
        ctx.stroke();
      }

      // Strand A
      ctx.strokeStyle = strandColor;
      ctx.lineWidth = targetDetected ? 2.2 : 1.4;
      ctx.beginPath();
      for (let s = -len; s <= len; s += 2) {
        const yOff = Math.sin(s * 0.35) * amp;
        if (s === -len) ctx.moveTo(s, yOff);
        else ctx.lineTo(s, yOff);
      }
      ctx.stroke();

      // Strand B
      ctx.strokeStyle = strandColor2;
      ctx.beginPath();
      for (let s = -len; s <= len; s += 2) {
        const yOff = -Math.sin(s * 0.35) * amp;
        if (s === -len) ctx.moveTo(s, yOff);
        else ctx.lineTo(s, yOff);
      }
      ctx.stroke();
      ctx.restore();

      // Precision Targeting Reticle when locked / swept
      if (targetDetected) {
        const bracket = 18;
        const gap = 8;
        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(tx - bracket, ty - gap);
        ctx.lineTo(tx - bracket, ty - bracket);
        ctx.lineTo(tx - gap, ty - bracket);
        // Top-right
        ctx.moveTo(tx + gap, ty - bracket);
        ctx.lineTo(tx + bracket, ty - bracket);
        ctx.lineTo(tx + bracket, ty - gap);
        // Bottom-right
        ctx.moveTo(tx + bracket, ty + gap);
        ctx.lineTo(tx + bracket, ty + bracket);
        ctx.lineTo(tx + gap, ty + bracket);
        // Bottom-left
        ctx.moveTo(tx - gap, ty + bracket);
        ctx.lineTo(tx - bracket, ty + bracket);
        ctx.lineTo(tx - bracket, ty + gap);
        ctx.stroke();

        ctx.fillStyle = '#0F766E';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText('ctDNA', tx + 22, ty - 14);
      }

      // Luminous Laser Sweep Beam during scan
      if (st.phase === 'scanning') {
        const beamX = cx + sweepNormX * R;
        const beamGrad = ctx.createLinearGradient(beamX - 42, 0, beamX + 8, 0);
        beamGrad.addColorStop(0, 'rgba(67, 56, 202, 0)');
        beamGrad.addColorStop(0.65, 'rgba(13, 148, 136, 0.22)');
        beamGrad.addColorStop(1, 'rgba(13, 148, 136, 0.52)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(beamX - 42, cy - R, 50, R * 2);

        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(beamX, cy - R);
        ctx.lineTo(beamX, cy + R);
        ctx.stroke();
      }

      ctx.restore(); // end circle clip

      // Crisp outer chamber rim
      ctx.strokeStyle =
        st.phase === 'locked' ? 'rgba(13, 148, 136, 0.7)' : 'rgba(67, 56, 202, 0.28)';
      ctx.lineWidth = st.phase === 'locked' ? 2 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [boxSize]);

  const handleToggleScan = (e) => {
    e.stopPropagation();
    if (phase === 'idle') {
      setPhase('scanning');
    } else if (phase === 'locked') {
      stateRef.current.particles = createParticles();
      setPhase('idle');
    }
  };

  const statusText =
    phase === 'idle'
      ? 'IDLE · 10⁹ INTERFERENTS'
      : phase === 'scanning'
      ? 'SCANNING...'
      : 'TARGET LOCKED · ctDNA';

  const isLocked = phase === 'locked';

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* Top Bar: Chamber Title & Live Status Pill */}
      <div className="flex shrink-0 items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crosshair
            size={15}
            style={{ color: isLocked ? 'var(--accent-secondary)' : 'var(--accent-primary)' }}
          />
          <span
            className="font-display text-sm font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Serum Drop Chamber
          </span>
        </div>

        <span
          className="font-mono-sci inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wider transition-colors duration-300"
          style={{
            backgroundColor: isLocked ? 'rgba(13, 148, 136, 0.12)' : 'var(--bg-elevated)',
            border: isLocked
              ? '1px solid rgba(13, 148, 136, 0.45)'
              : '1px solid var(--border-subtle)',
            color: isLocked ? 'var(--accent-secondary)' : 'var(--accent-primary)',
          }}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${phase === 'scanning' ? 'animate-ping' : ''}`}
            style={{
              backgroundColor: isLocked ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          />
          {statusText}
        </span>
      </div>

      {/* Circular Microfluidic / Blood-Drop Canvas */}
      <div ref={wrapRef} className="flex min-h-0 flex-1 items-center justify-center">
        <canvas
          ref={canvasRef}
          style={{ width: boxSize, height: boxSize }}
          className="block rounded-full"
        />
      </div>

      {/* Readout Badges + Control Button */}
      <div className="flex shrink-0 flex-col gap-2.5">
        <motion.div
          animate={{
            opacity: isLocked ? 1 : 0.45,
            scale: isLocked ? 1 : 0.985,
          }}
          transition={{ duration: 0.35, ease: EASE_SCI }}
          className="grid grid-cols-2 gap-2"
        >
          <MetricBadge
            value="1 : 10⁹ molecules"
            label="Target-to-noise ratio"
            tone="primary"
            icon={Crosshair}
            className="w-full"
          />
          <MetricBadge
            value="~10⁻¹⁵ M (fM)"
            label="Required LoD"
            tone="secondary"
            icon={Activity}
            className="w-full"
          />
        </motion.div>

        <button
          type="button"
          disabled={phase === 'scanning'}
          onClick={handleToggleScan}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-all hover:opacity-92 disabled:cursor-wait disabled:opacity-75"
          style={{
            backgroundColor: isLocked ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            boxShadow: '0 4px 14px -4px rgba(67, 56, 202, 0.35)',
          }}
        >
          {isLocked ? <RotateCcw size={14} /> : <ScanLine size={14} />}
          {phase === 'scanning'
            ? 'Scanning Microfluidic Drop...'
            : isLocked
            ? 'Reset Sample'
            : 'Scan Drop for 1 ctDNA'}
        </button>
      </div>
    </GlassCard>
  );
}
