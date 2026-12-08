import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const RECEPTOR_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const DOCK_ANGLE_DEG = 60; // Top-right Y-antibody angle (clockwise from 12 o'clock)
const DOCK_RADIUS = 100; // Exact pocket tangent center nestled flush inside Y-arms (vertex=88, arms extend to 104)

const FLOATING_TARGETS = [
  { id: 't1', x: 356, y: 108, dx: -10, dy: 8, dur: 5.2, r: 6.5, isPrimary: true },
  { id: 't2', x: 96, y: 122, dx: 12, dy: -8, dur: 6.1, r: 5.5, isPrimary: false },
  { id: 't3', x: 368, y: 332, dx: -9, dy: -11, dur: 5.7, r: 5.5, isPrimary: false },
  { id: 't4', x: 104, y: 344, dx: 10, dy: 9, dur: 6.4, r: 5, isPrimary: false },
];

export default function NanoCoreHero() {
  const containerRef = useRef(null);
  const [isDocked, setIsDocked] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  // Subtle mouse-parallax spring tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const shiftX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const shiftY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  const timerRef = useRef([]);

  const clearCycleTimers = useCallback(() => {
    timerRef.current.forEach((id) => clearTimeout(id));
    timerRef.current = [];
  }, []);

  const startDockCycle = useCallback(
    (dockImmediately = false) => {
      clearCycleTimers();
      if (dockImmediately) {
        setIsDocked(true);
        setPulseKey((k) => k + 1);
      }
      const scheduleLoop = (initiallyDocked) => {
        if (initiallyDocked) {
          // Hold docked state visibly for 2.8s before releasing & restarting
          const tRelease = setTimeout(() => {
            setIsDocked(false);
            const tRedock = setTimeout(() => {
              setIsDocked(true);
              setPulseKey((k) => k + 1);
              scheduleLoop(true);
            }, 2200);
            timerRef.current.push(tRedock);
          }, 2800);
          timerRef.current.push(tRelease);
        } else {
          const tDock = setTimeout(() => {
            setIsDocked(true);
            setPulseKey((k) => k + 1);
            scheduleLoop(true);
          }, 1200);
          timerRef.current.push(tDock);
        }
      };
      scheduleLoop(dockImmediately);
    },
    [clearCycleTimers]
  );

  // Subtle repeating float -> 2.8s flush lock-in cycle
  useEffect(() => {
    startDockCycle(false);
    return () => clearCycleTimers();
  }, [startDockCycle, clearCycleTimers]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Exact docked coordinates nestled flush inside the Y-antibody V-cleft rotated CW from 12 o'clock
  const rad = (DOCK_ANGLE_DEG * Math.PI) / 180;
  const dockTargetX = 230 + Math.sin(rad) * DOCK_RADIUS;
  const dockTargetY = 230 - Math.cos(rad) * DOCK_RADIUS;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-full w-full items-center justify-center"
      style={{ perspective: 900 }}
    >
      <motion.button
        type="button"
        aria-label="Interactive functionalized nanoparticle illustration — click to trigger target binding signal"
        onClick={(e) => {
          e.stopPropagation();
          startDockCycle(true);
        }}
        style={{ rotateX, rotateY }}
        className="group relative flex w-full max-w-[440px] cursor-pointer flex-col items-center justify-center rounded-3xl p-2 focus:outline-none"
      >
        {/* Subtle luminous backdrop halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full blur-3xl transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(67, 56, 202, 0.14) 0%, rgba(13, 148, 136, 0.10) 55%, transparent 75%)',
          }}
        />

        <motion.div style={{ x: shiftX, y: shiftY }} className="relative w-full">
          <svg
            viewBox="0 0 460 460"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="nanoCoreGrad" cx="38%" cy="35%" r="68%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="42%" stopColor="#818CF8" stopOpacity="0.34" />
                <stop offset="85%" stopColor="#4338CA" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#0D9488" stopOpacity="0.52" />
              </radialGradient>

              <radialGradient id="coreInnerRing" cx="50%" cy="50%" r="50%">
                <stop offset="55%" stopColor="#4338CA" stopOpacity="0" />
                <stop offset="100%" stopColor="#0D9488" stopOpacity="0.22" />
              </radialGradient>

              <linearGradient id="orbitalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4338CA" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#0D9488" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#4338CA" stopOpacity="0.1" />
              </linearGradient>

              <radialGradient id="targetTealGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#99F6E4" />
                <stop offset="55%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#115E59" />
              </radialGradient>
            </defs>

            {/* Outer delicate orbital ring (slow CW rotation) */}
            <motion.g
              style={{ originX: '230px', originY: '230px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="230"
                cy="230"
                r="176"
                fill="none"
                stroke="url(#orbitalGrad)"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
              <circle cx="230" cy="54" r="3" fill="#4338CA" opacity="0.45" />
              <circle cx="406" cy="230" r="2.5" fill="#0D9488" opacity="0.55" />
            </motion.g>

            {/* Middle orbital ring (slow CCW rotation) */}
            <motion.g
              style={{ originX: '230px', originY: '230px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="230"
                cy="230"
                r="138"
                fill="none"
                stroke="#4338CA"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="2 7"
              />
              <circle cx="230" cy="92" r="2.5" fill="#0D9488" opacity="0.5" />
            </motion.g>

            {/* Expanding Teal Transduction Signal Pulse Rings (GPU scale transforms) */}
            {isDocked && (
              <g key={pulseKey}>
                <motion.circle
                  cx={dockTargetX}
                  cy={dockTargetY}
                  r="10"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 5.5, opacity: 0 }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx="230"
                  cy="230"
                  r="66"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="1.6"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  initial={{ scale: 1, opacity: 0.65 }}
                  animate={{ scale: 2.35, opacity: 0 }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </g>
            )}

            {/* Radiating Surface Bioreceptors (Alternating Y-Antibodies & Aptamer Loops) */}
            <g>
              {RECEPTOR_ANGLES.map((angle, idx) => {
                const isAptamer = idx % 2 === 1;
                const isDockSite = angle === DOCK_ANGLE_DEG;
                return (
                  <g key={angle} transform={`rotate(${angle} 230 230)`}>
                    {isAptamer ? (
                      /* Compact folded aptamer stem-loop */
                      <path
                        d="M 230 164 L 230 144 C 222 134, 238 134, 230 144"
                        fill="none"
                        stroke={isDockSite && isDocked ? '#0D9488' : '#0D9488'}
                        strokeWidth={isDockSite && isDocked ? '2.2' : '1.5'}
                        strokeLinecap="round"
                        opacity={isDockSite && isDocked ? 1 : 0.78}
                      />
                    ) : (
                      /* Sculpted Y-shaped Antibody whose V-cleft cradles r = 96.5 flush */
                      <g
                        stroke={isDockSite && isDocked ? '#0D9488' : '#4338CA'}
                        strokeWidth={isDockSite && isDocked ? '2.4' : '1.6'}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        opacity={isDockSite && isDocked ? 1 : 0.78}
                      >
                        <line x1="230" y1="164" x2="230" y2="142" />
                        <path d="M 218 126 L 230 142 L 242 126" />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Functionalized Nanoparticle Core */}
            <g>
              <circle
                cx="230"
                cy="230"
                r="64"
                fill="url(#nanoCoreGrad)"
                stroke="#4338CA"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <circle cx="230" cy="230" r="64" fill="url(#coreInnerRing)" />
              {/* Delicate crystalline inner lattice */}
              <polygon
                points="230,186 268,208 268,252 230,274 192,252 192,208"
                fill="none"
                stroke="#4338CA"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
              <circle cx="230" cy="230" r="18" fill="none" stroke="#0D9488" strokeOpacity="0.35" strokeWidth="1.1" />
              <circle cx="230" cy="230" r="5" fill="#4338CA" opacity="0.65" />
            </g>

            {/* Floating & Docking Target Biomarker Molecules */}
            {FLOATING_TARGETS.map((target) => {
              if (target.isPrimary) {
                return (
                  <motion.g
                    key={target.id}
                    initial={{ x: target.x, y: target.y }}
                    animate={
                      isDocked
                        ? { x: dockTargetX, y: dockTargetY, scale: 1 }
                        : {
                            x: [target.x, target.x + target.dx, target.x],
                            y: [target.y, target.y + target.dy, target.y],
                            scale: 1,
                          }
                    }
                    transition={
                      isDocked
                        ? { type: 'spring', stiffness: 180, damping: 20 }
                        : { duration: target.dur, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r={target.r + 5}
                      fill="#0D9488"
                      opacity={isDocked ? 0.22 : 0.12}
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r={target.r}
                      fill="url(#targetTealGrad)"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                    />
                  </motion.g>
                );
              }

              return (
                <motion.g
                  key={target.id}
                  animate={{
                    x: [target.x, target.x + target.dx, target.x],
                    y: [target.y, target.y + target.dy, target.y],
                  }}
                  transition={{
                    duration: target.dur,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r={target.r + 4}
                    fill="#4338CA"
                    opacity="0.09"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r={target.r}
                    fill="#EEF2FF"
                    stroke="#4338CA"
                    strokeOpacity="0.55"
                    strokeWidth="1.4"
                  />
                </motion.g>
              );
            })}
          </svg>
        </motion.div>

        {/* Subtle Floating Mono Micro-Tag */}
        <div
          className="font-mono-sci mt-1 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-300"
          style={{
            backgroundColor: isDocked ? 'rgba(13, 148, 136, 0.10)' : 'var(--bg-surface)',
            backdropFilter: 'var(--surface-backdrop)',
            border: isDocked
              ? '1px solid rgba(13, 148, 136, 0.42)'
              : '1px solid var(--border-subtle)',
            color: isDocked ? 'var(--accent-secondary)' : 'var(--text-secondary)',
          }}
        >
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: isDocked ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          />
          {isDocked ? 'BINDING EVENT · SIGNAL LOCKED' : 'NANOCORE PROBE · CLICK TO BIND'}
        </div>
      </motion.button>
    </div>
  );
}
