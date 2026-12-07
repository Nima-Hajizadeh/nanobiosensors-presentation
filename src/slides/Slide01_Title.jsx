import { motion } from 'framer-motion';
import NanoCoreHero from '../simulations/NanoCoreHero';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const ROADMAP_ACTS = [
  {
    act: 'ACT I',
    label: 'Foundations & Nanomaterials',
    accent: 'var(--accent-primary)',
  },
  {
    act: 'ACT II',
    label: 'Transducers & Bottlenecks',
    accent: 'var(--accent-danger)',
  },
  {
    act: 'ACT III',
    label: 'Industry & Future Horizons',
    accent: 'var(--accent-secondary)',
  },
];

export default function Slide01_Title() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid h-full w-full grid-cols-1 items-center gap-6 lg:grid-cols-[56fr_44fr]"
    >
      {/* Left 56%: Editorial Typography & 3-Act Strip */}
      <div className="flex flex-col justify-center gap-5 pr-2">
        <motion.div variants={fadeUpItem}>
          <span
            className="font-mono-sci inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-widest"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            NANOBIOSENSORS · SCIENTIFIC SEMINAR · 40 MIN
          </span>
        </motion.div>

        <motion.div variants={fadeUpItem}>
          <h1
            className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-[54px]"
            style={{ lineHeight: 1.07, letterSpacing: '-0.028em' }}
          >
            <span className="block" style={{ color: 'var(--text-primary)' }}>
              Nanobiosensors
            </span>
            <span
              className="mt-1 block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(105deg, var(--accent-primary) 0%, var(--accent-secondary) 92%)',
              }}
            >
              From Nanoscale Physics to Clinical Impact
            </span>
          </h1>

          <p
            className="mt-4 max-w-xl text-base leading-relaxed sm:text-[17px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Principles, Nanomaterials, Real-World Bottlenecks, Industry Leaders &amp; Future Horizons
          </p>
        </motion.div>

        {/* 3-Act Minimalist Roadmap Strip */}
        <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-2 pt-1">
          {ROADMAP_ACTS.map((item) => (
            <div
              key={item.act}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[11.5px] font-medium"
              style={{
                backgroundColor: 'var(--bg-surface)',
                backdropFilter: 'var(--surface-backdrop)',
                WebkitBackdropFilter: 'var(--surface-backdrop)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--card-shadow)',
                color: 'var(--text-primary)',
              }}
            >
              <span
                className="font-mono-sci text-[10.5px] font-bold"
                style={{ color: item.accent }}
              >
                {item.act}
              </span>
              <span style={{ color: 'var(--border-subtle)' }}>·</span>
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Bottom Metadata Line */}
        <motion.div
          variants={fadeUpItem}
          className="pt-2.5"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <p
            className="font-mono-sci text-[12px] font-medium tracking-wide"
            style={{ color: 'var(--text-primary)' }}
          >
            Presenters: Nima Hajizadeh · Elena Saeidi · Saba Dezfulian
          </p>
          <p
            className="font-mono-sci mt-1 text-[11.5px] tracking-wide"
            style={{ color: 'var(--text-secondary)' }}
          >
            Instructor: Prof. Mohammad Doroudian &nbsp;|&nbsp; Scientific Seminar &nbsp;|&nbsp; 2026
          </p>
        </motion.div>
      </div>

      {/* Right 44%: Living Nanoscale Centerpiece */}
      <motion.div variants={fadeUpItem} className="flex h-full min-h-0 items-center justify-center">
        <NanoCoreHero />
      </motion.div>
    </motion.div>
  );
}
