import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import MetricBadge from '../components/MetricBadge';
import ImageHUD from '../components/ImageHUD';
import { fadeUpItem, staggerContainer } from '../utils/motion';

function ShellVerificationView({ slide }) {
  const [probeActive, setProbeActive] = useState(false);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid h-full w-full grid-cols-12 items-center gap-5"
    >
      {/* Left 7 Columns: Typography, Badges, Standard & Alert Cards */}
      <div className="col-span-12 flex flex-col gap-3.5 lg:col-span-7">
        <motion.div variants={fadeUpItem}>
          <div className="mb-1.5 inline-flex items-center gap-2">
            <span
              className="font-mono-sci rounded-md px-2.5 py-0.5 text-[11px] font-semibold tracking-wider"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              SHELL VERIFICATION · SLIDE 01
            </span>
            <span className="font-mono-sci text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              Luminous Silica Design System
            </span>
          </div>

          <h1
            className="font-display text-3xl font-extrabold tracking-tight xl:text-4xl"
            style={{ color: 'var(--text-primary)', lineHeight: 1.12 }}
          >
            Nanobiosensors Presentation Shell
          </h1>

          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Modular React + Tailwind + Framer Motion stage verified for zero-scroll 100vw × 100vh rendering.
          </p>
        </motion.div>

        {/* Monospace Scientific Readout Badges */}
        <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-2.5">
          <MetricBadge
            value="10⁻¹⁵ M LoD"
            label="Femtomolar sensitivity"
            tone="primary"
            icon={Activity}
          />
          <MetricBadge
            value="0.7 nm Debye"
            label="1× PBS screening"
            tone="secondary"
            icon={Sparkles}
          />
          <MetricBadge
            value={`${slide.durationMin} min`}
            label="Slide 1 target"
            tone="danger"
            icon={Clock}
          />
        </motion.div>

        {/* Standard GlassCard + Interactive Framer Motion Toggle */}
        <motion.div variants={fadeUpItem} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <GlassCard className="flex flex-col justify-between gap-2.5 p-4">
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-sci text-[10.5px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Standard GlassCard
                </span>
                <span
                  className="h-2 w-2 rounded-full transition-colors"
                  style={{
                    backgroundColor: probeActive
                      ? 'var(--accent-secondary)'
                      : 'var(--border-subtle)',
                  }}
                />
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {probeActive
                  ? 'Target binding simulated cleanly — slide stayed locked on Slide 01.'
                  : 'Test interactive state without advancing the presentation.'}
              </p>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.stopPropagation();
                setProbeActive((prev) => !prev);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{
                backgroundColor: probeActive ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            >
              <CheckCircle2 size={14} />
              {probeActive ? 'Signal Locked (Click to Reset)' : 'Test Interactive Probe'}
            </motion.button>
          </GlassCard>

          {/* Alert GlassCard (--danger-soft) */}
          <GlassCard variant="alert" className="flex flex-col justify-between gap-2 p-4">
            <div>
              <div className="flex items-center gap-1.5">
                <AlertTriangle size={14} style={{ color: 'var(--accent-danger)' }} />
                <span
                  className="font-mono-sci text-[10.5px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--accent-danger)' }}
                >
                  Alert GlassCard
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                Uses <span className="font-mono-sci font-semibold">--danger-soft</span> and amber border tokens for biofouling &amp; clinical crisis callouts.
              </p>
            </div>
            <span className="font-mono-sci text-[10.5px]" style={{ color: 'var(--accent-danger)' }}>
              STATUS: CONTRAST VERIFIED
            </span>
          </GlassCard>
        </motion.div>
      </div>

      {/* Right 5 Columns: ImageHUD Placeholder Verification */}
      <motion.div variants={fadeUpItem} className="col-span-12 lg:col-span-5">
        <ImageHUD
          src=""
          badge="SEM · 200 nm"
          caption="Nanopore / AuNR Micrograph Slot (Click icon to test Lightbox)"
          aspectRatio="4 / 3"
        />
      </motion.div>
    </motion.div>
  );
}

export default function PlaceholderSlide({ slide }) {
  if (slide.id === 1) {
    return <ShellVerificationView slide={slide} />;
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex h-full w-full items-center justify-center"
    >
      <motion.div variants={fadeUpItem} className="w-full max-w-2xl">
        <GlassCard className="p-8 text-center sm:p-10">
          <div className="inline-flex items-center gap-2">
            <span
              className="font-mono-sci rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: slide.act === 3 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              SLIDE {String(slide.id).padStart(2, '0')} · {slide.actLabel}
            </span>
          </div>

          <h2
            className="font-display mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {slide.title}
          </h2>

          <p className="mt-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Modular slot ready in{' '}
            <span className="font-mono-sci font-medium" style={{ color: 'var(--accent-primary)' }}>
              src/slides/Slide{String(slide.id).padStart(2, '0')}.jsx
            </span>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <MetricBadge
              value={`${slide.durationMin} min`}
              label="Allocated pace"
              tone={slide.act === 2 ? 'danger' : slide.act === 3 ? 'secondary' : 'primary'}
              icon={Clock}
            />
            <MetricBadge
              value={slide.kicker}
              label="Registry section"
              tone="primary"
            />
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
