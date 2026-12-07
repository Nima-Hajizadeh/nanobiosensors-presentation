import { motion } from 'framer-motion';

const TONE_MAP = {
  primary: {
    color: 'var(--accent-primary)',
    bg: 'var(--bg-elevated)',
    border: 'var(--border-subtle)',
  },
  secondary: {
    color: 'var(--accent-secondary)',
    bg: 'rgba(13, 148, 136, 0.08)',
    border: 'rgba(13, 148, 136, 0.28)',
  },
  danger: {
    color: 'var(--accent-danger)',
    bg: 'var(--danger-soft)',
    border: 'rgba(217, 119, 6, 0.35)',
  },
};

export default function MetricBadge({
  value,
  label,
  tone = 'primary',
  icon: Icon = null,
  className = '',
}) {
  const palette = TONE_MAP[tone] || TONE_MAP.primary;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={`inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2 ${className}`}
      style={{
        backgroundColor: palette.bg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {Icon && (
        <Icon
          size={15}
          strokeWidth={2}
          style={{ color: palette.color, flexShrink: 0 }}
        />
      )}
      <div className="flex flex-col leading-tight">
        <span
          className="font-mono-sci text-xs font-semibold tracking-tight sm:text-sm"
          style={{ color: palette.color }}
        >
          {value}
        </span>
        {label && (
          <span
            className="text-[11px] font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}
