import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  variant = 'standard',
  className = '',
  style = {},
  ...motionProps
}) {
  const isAlert = variant === 'alert';

  return (
    <motion.div
      className={`rounded-2xl transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: isAlert ? 'var(--danger-soft)' : 'var(--bg-surface)',
        backdropFilter: 'var(--surface-backdrop)',
        WebkitBackdropFilter: 'var(--surface-backdrop)',
        border: isAlert
          ? '1.5px solid var(--accent-danger)'
          : '1px solid var(--border-subtle)',
        boxShadow: 'var(--card-shadow)',
        ...style,
      }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
