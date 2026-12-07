import { motion } from 'framer-motion';

const ACT_PALETTES = {
  1: {
    orbA: 'rgba(67, 56, 202, 0.085)',
    orbB: 'rgba(13, 148, 136, 0.08)',
    strokeA: '#4338CA',
    strokeB: '#0D9488',
  },
  2: {
    orbA: 'rgba(67, 56, 202, 0.08)',
    orbB: 'rgba(217, 119, 6, 0.085)',
    strokeA: '#4338CA',
    strokeB: '#D97706',
  },
  3: {
    orbA: 'rgba(13, 148, 136, 0.09)',
    orbB: 'rgba(67, 56, 202, 0.075)',
    strokeA: '#0D9488',
    strokeB: '#4338CA',
  },
};

export default function AmbientField({ act = 1 }) {
  const palette = ACT_PALETTES[act] || ACT_PALETTES[1];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        backgroundImage: 'var(--bg-pattern)',
      }}
    >
      {/* Subtle drifting quantum / silica orbital glows (< 0.12 opacity) */}
      <motion.div
        className="absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full blur-3xl"
        animate={{
          x: [0, -28, 14, 0],
          y: [0, 22, -12, 0],
          backgroundColor: palette.orbA,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
          backgroundColor: { duration: 0.9, ease: 'easeOut' },
        }}
      />

      <motion.div
        className="absolute -bottom-32 -left-24 h-[500px] w-[500px] rounded-full blur-3xl"
        animate={{
          x: [0, 26, -12, 0],
          y: [0, -20, 14, 0],
          backgroundColor: palette.orbB,
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          backgroundColor: { duration: 0.9, ease: 'easeOut' },
        }}
      />

      {/* Minimalist low-opacity SVG silica / quantum lattice mesh */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.09]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id="silica-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <circle cx="36" cy="36" r="1.15" fill={palette.strokeA} />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#silica-grid)" />

        <motion.g
          animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 140 210 C 380 120, 620 290, 890 190 C 1100 112, 1270 210, 1360 165"
            stroke={palette.strokeA}
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            d="M 80 690 C 320 620, 560 760, 840 670 C 1090 590, 1260 700, 1390 640"
            stroke={palette.strokeB}
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <circle cx="1180" cy="180" r="145" stroke={palette.strokeA} strokeWidth="0.8" />
          <circle cx="240" cy="720" r="120" stroke={palette.strokeB} strokeWidth="0.8" />
        </motion.g>
      </svg>
    </div>
  );
}
