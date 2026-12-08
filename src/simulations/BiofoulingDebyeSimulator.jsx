import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { EASE_SCI } from '../utils/motion';

const RECEPTOR_X = [130, 290, 450];
const FOULING_X = [210, 370, 515];
const SALT_IONS = [
  { x: 64, y: 174, sym: '+' },
  { x: 168, y: 184, sym: '-' },
  { x: 250, y: 173, sym: '+' },
  { x: 330, y: 185, sym: '-' },
  { x: 412, y: 174, sym: '+' },
  { x: 492, y: 184, sym: '-' },
];

function computeSignalState(matrix, receptor, shield) {
  if (matrix === 'pbs') {
    if (receptor === 'antibody' && shield === 'bare') return { pct: 92, label: 'Clean Lab Ideal (92%)', tone: 'teal' };
    if (receptor === 'antibody' && shield === 'peg') return { pct: 94, label: 'Clean Lab Ideal (94%)', tone: 'teal' };
    if (receptor === 'aptamer' && shield === 'bare') return { pct: 95, label: 'Clean Lab Ideal (95%)', tone: 'teal' };
    return { pct: 96, label: 'Clean Lab Ideal (96%)', tone: 'teal' };
  }
  if (receptor === 'antibody' && shield === 'bare') return { pct: 8, label: 'Screened & Fouled (8%)', tone: 'danger' };
  if (receptor === 'antibody' && shield === 'peg') return { pct: 24, label: 'Fouling Blocked · Still Screened (24%)', tone: 'danger' };
  if (receptor === 'aptamer' && shield === 'bare') return { pct: 46, label: 'Inside λ_D · Fouling Noise (46%)', tone: 'danger' };
  return { pct: 88, label: 'Clinically Viable (88%)', tone: 'teal' };
}

export default function BiofoulingDebyeSimulator() {
  const [matrix, setMatrix] = useState('blood');
  const [receptor, setReceptor] = useState('antibody');
  const [shield, setShield] = useState('bare');

  const isBlood = matrix === 'blood';
  const isAptamer = receptor === 'aptamer';
  const isPeg = shield === 'peg';

  const sig = computeSignalState(matrix, receptor, shield);
  const targetSensed = !isBlood || isAptamer;

  const stopKeys = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <GlassCard className="flex flex-col justify-between gap-2.5 p-4 lg:h-full lg:min-h-0">
      {/* 3 Clean Toggle Controls */}
      <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-3" onKeyDown={stopKeys}>
        <div
          className="flex flex-col gap-1 rounded-xl p-1.5"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <span className="font-mono-sci px-1 text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
            1. Sample Matrix
          </span>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMatrix('pbs');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: !isBlood ? '#FFFFFF' : 'transparent',
                color: !isBlood ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                boxShadow: !isBlood ? '0 1px 4px rgba(13,148,136,0.2)' : 'none',
              }}
            >
              0.01× PBS
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMatrix('blood');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: isBlood ? '#FFFFFF' : 'transparent',
                color: isBlood ? '#B45309' : 'var(--text-secondary)',
                boxShadow: isBlood ? '0 1px 4px rgba(217,119,6,0.2)' : 'none',
              }}
            >
              Whole Blood
            </button>
          </div>
        </div>

        <div
          className="flex flex-col gap-1 rounded-xl p-1.5"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <span className="font-mono-sci px-1 text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
            2. Bioreceptor
          </span>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setReceptor('antibody');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: !isAptamer ? '#FFFFFF' : 'transparent',
                color: !isAptamer ? 'var(--accent-primary)' : 'var(--text-secondary)',
                boxShadow: !isAptamer ? '0 1px 4px rgba(67,56,202,0.18)' : 'none',
              }}
            >
              IgG (10 nm)
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setReceptor('aptamer');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: isAptamer ? '#FFFFFF' : 'transparent',
                color: isAptamer ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                boxShadow: isAptamer ? '0 1px 4px rgba(13,148,136,0.2)' : 'none',
              }}
            >
              Aptamer (2 nm)
            </button>
          </div>
        </div>

        <div
          className="flex flex-col gap-1 rounded-xl p-1.5"
          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <span className="font-mono-sci px-1 text-[10px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>
            3. Surface Shield
          </span>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShield('bare');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: !isPeg ? '#FFFFFF' : 'transparent',
                color: !isPeg ? '#B45309' : 'var(--text-secondary)',
                boxShadow: !isPeg ? '0 1px 4px rgba(217,119,6,0.2)' : 'none',
              }}
            >
              Bare Surface
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShield('peg');
              }}
              className="cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all"
              style={{
                backgroundColor: isPeg ? '#FFFFFF' : 'transparent',
                color: isPeg ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                boxShadow: isPeg ? '0 1px 4px rgba(13,148,136,0.2)' : 'none',
              }}
            >
              PEG Shield
            </button>
          </div>
        </div>
      </div>

      {/* Enlarged, Uncluttered Cross-Section SVG */}
      <div
        className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-xl p-2.5"
        style={{
          backgroundColor: 'rgba(238, 242, 255, 0.45)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-1 pb-1">
          <div className="flex items-center gap-3.5 text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#0D9488]" />
              Target (−)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#6366F1]/75" />
              Salt Ions (Na⁺/Cl⁻)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-4 rounded-full bg-[#D97706]/85" />
              Serum Proteins
            </span>
          </div>
          <span
            className="font-mono-sci rounded-full px-2.5 py-0.5 text-[10px] font-bold"
            style={{
              backgroundColor: isPeg ? 'rgba(13, 148, 136, 0.14)' : 'rgba(148, 163, 184, 0.16)',
              color: isPeg ? '#0F766E' : 'var(--text-secondary)',
            }}
          >
            {isPeg ? 'PEG HYDRATION SHIELD ON' : 'UNPROTECTED SURFACE'}
          </span>
        </div>

        <svg
          viewBox="0 0 580 226"
          className="h-full max-h-[380px] w-full"
          role="img"
          aria-label="Simplified large cross-section of BioFET sensing reach and biofouling"
        >
          <defs>
            <linearGradient id="debyeTeal2" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id="debyeAmber2" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Debye Sensing Window (scales cleanly via GPU scaleY from channel y=192) */}
          <motion.rect
            x="24"
            y="42"
            width="532"
            height="150"
            fill={isBlood ? 'url(#debyeAmber2)' : 'url(#debyeTeal2)'}
            style={{ transformOrigin: '290px 192px' }}
            initial={false}
            animate={{ scaleY: isBlood ? 0.22 : 1 }}
            transition={{ duration: 0.45, ease: EASE_SCI }}
          />

          {/* Salt Ions when Whole Blood */}
          {isBlood &&
            SALT_IONS.map((ion, idx) => (
              <motion.g
                key={idx}
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 2 + idx * 0.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx={ion.x} cy={ion.y} r="7" fill={ion.sym === '+' ? '#6366F1' : '#94A3B8'} opacity="0.55" />
                <text x={ion.x} y={ion.y + 3} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  {ion.sym}
                </text>
              </motion.g>
            ))}

          {/* PEG Hydration Brush Layer */}
          <motion.g
            initial={false}
            animate={{ scaleY: isPeg ? 1 : 0, opacity: isPeg ? 1 : 0 }}
            transition={{ duration: 0.35, ease: EASE_SCI }}
            style={{ transformOrigin: '290px 192px' }}
          >
            <rect x="24" y="168" width="532" height="24" fill="rgba(13, 148, 136, 0.16)" stroke="#0D9488" strokeOpacity="0.45" strokeDasharray="3 3" />
            {[50, 90, 175, 225, 345, 395, 505, 540].map((bx) => (
              <path key={bx} d={`M ${bx} 192 Q ${bx - 5} 180, ${bx} 169`} fill="none" stroke="#0D9488" strokeWidth="1.8" opacity="0.72" />
            ))}
          </motion.g>

          {/* 3 Spacious Receptors & Bound Charges */}
          {RECEPTOR_X.map((rx) => (
            <g key={rx}>
              {!isAptamer ? (
                <g>
                  <line x1={rx} y1="192" x2={rx} y2="106" stroke="#4338CA" strokeWidth="3" strokeLinecap="round" />
                  <path d={`M ${rx - 15} 86 L ${rx} 106 L ${rx + 15} 86`} fill="none" stroke="#4338CA" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={rx} cy="72" r="12" fill={targetSensed ? '#0D9488' : '#64748B'} opacity={targetSensed ? 1 : 0.7} stroke="#FFFFFF" strokeWidth="2" />
                  <text x={rx} y="76" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">
                    -
                  </text>
                </g>
              ) : (
                <g>
                  <path
                    d={`M ${rx} 192 L ${rx} 180 C ${rx - 11} 169, ${rx + 11} 169, ${rx} 180`}
                    fill="rgba(13, 148, 136, 0.18)"
                    stroke="#0D9488"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx={rx} cy="172" r="10.5" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={rx} y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="700">
                    -
                  </text>
                </g>
              )}
              {targetSensed && (
                <motion.line
                  x1={rx}
                  y1={isAptamer ? 183 : 86}
                  x2={rx}
                  y2="192"
                  stroke="#0D9488"
                  strokeWidth="2.4"
                  strokeDasharray="4 3"
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
              )}
            </g>
          ))}

          {/* Biofouling Proteins (3 bold clear blobs) */}
          {isBlood && (
            <g>
              {FOULING_X.map((fx, i) => (
                <motion.g
                  key={fx}
                  initial={false}
                  animate={isPeg ? { y: -64 - (i % 2) * 14, opacity: 0.45 } : { y: 0, opacity: 0.94 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                >
                  <ellipse cx={fx} cy="178" rx="26" ry="12" fill="#D97706" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x={fx} y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                    {i % 2 === 0 ? 'Albumin' : 'Fibrin'}
                  </text>
                </motion.g>
              ))}
              {isPeg && (
                <g>
                  <rect x="130" y="64" width="320" height="20" rx="6" fill="rgba(255,255,255,0.94)" stroke="#0D9488" strokeOpacity="0.4" />
                  <text x="290" y="77.5" textAnchor="middle" fill="#0F766E" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                    PEG SHIELD REPELS SERUM PROTEINS
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Foreground Dashed Debye Boundary Line + Crisp Opaque Pill */}
          <motion.g initial={false} animate={{ y: isBlood ? 117 : 0 }} transition={{ duration: 0.45, ease: EASE_SCI }}>
            <line x1="24" y1="42" x2="556" y2="42" stroke={isBlood ? '#D97706' : '#0D9488'} strokeWidth="2.2" strokeDasharray="6 4" />
            <rect
              x="32"
              y="18"
              width={isBlood ? 360 : 326}
              height="21"
              rx="6"
              fill="rgba(255, 255, 255, 0.96)"
              stroke={isBlood ? '#D97706' : '#0D9488'}
              strokeWidth="1.2"
            />
            <text
              x={isBlood ? 212 : 195}
              y="32"
              textAnchor="middle"
              fill={isBlood ? '#B45309' : '#0F766E'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="700"
            >
              {isBlood
                ? isAptamer
                  ? 'SENSING REACH λ_D ≈ 0.7 nm (APTAMER INSIDE λ_D)'
                  : 'SENSING REACH λ_D ≈ 0.7 nm (CHARGES SCREENED)'
                : 'SENSING REACH λ_D ≈ 7.3 nm (WIDE WINDOW)'}
            </text>
          </motion.g>

          {/* Bottom BioFET Channel */}
          <rect
            x="24"
            y="192"
            width="532"
            height="30"
            rx="8"
            fill={sig.tone === 'teal' ? '#0F766E' : '#312E81'}
          />
          <text x="290" y="211" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="700">
            BioFET CHANNEL ({sig.tone === 'teal' ? 'STRONG SIGNAL' : 'WEAK / MASKED SIGNAL'})
          </text>
        </svg>
      </div>

      {/* Prominent Unmistakable Signal Readout Bar */}
      <div
        className="flex shrink-0 flex-col gap-1.5 rounded-xl px-4 py-2.5"
        style={{
          backgroundColor: sig.tone === 'teal' ? 'rgba(13, 148, 136, 0.1)' : 'var(--danger-soft)',
          border:
            sig.tone === 'teal'
              ? '1.5px solid rgba(13, 148, 136, 0.45)'
              : '1.5px solid rgba(217, 119, 6, 0.45)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono-sci flex items-center gap-1.5 text-xs font-bold"
            style={{ color: sig.tone === 'teal' ? '#0F766E' : '#B45309' }}
          >
            {sig.tone === 'teal' ? <ShieldCheck size={15} /> : <AlertTriangle size={15} />}
            Signal Integrity Index
          </span>
          <span
            className="font-mono-sci flex items-center gap-1.5 text-xs font-extrabold uppercase"
            style={{ color: sig.tone === 'teal' ? '#0F766E' : '#B45309' }}
          >
            <Activity size={13} />
            {sig.label}
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-white/85" style={{ border: '1px solid var(--border-subtle)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{
              background:
                sig.tone === 'teal'
                  ? 'linear-gradient(90deg, #4338CA, #0D9488)'
                  : 'linear-gradient(90deg, #D97706, #F59E0B)',
              transformOrigin: 'left center',
            }}
            initial={false}
            animate={{ scaleX: sig.pct / 100 }}
            transition={{ duration: 0.45, ease: EASE_SCI }}
          />
        </div>
      </div>
    </GlassCard>
  );
}
