import { motion } from 'framer-motion';
import ArchitecturePipeline from '../simulations/ArchitecturePipeline';
import { fadeUpItem, staggerContainer } from '../utils/motion';

export default function Slide03_Architecture() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col gap-3 lg:h-full lg:min-h-0"
    >
      {/* Compact Slide Header */}
      <motion.div variants={fadeUpItem} className="shrink-0">
        <span
          className="font-mono-sci text-[11px] font-semibold tracking-widest"
          style={{ color: 'var(--accent-primary)' }}
        >
          02 · CORE ARCHITECTURE
        </span>
        <h2
          className="font-display mt-0.5 text-2xl font-extrabold tracking-tight sm:text-[28px]"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Anatomy of a Nanobiosensor
        </h2>
      </motion.div>

      {/* Main Interactive Stage */}
      <motion.div variants={fadeUpItem} className="flex min-h-0 flex-1 flex-col">
        <ArchitecturePipeline />
      </motion.div>
    </motion.div>
  );
}
