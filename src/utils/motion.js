export const EASE_SCI = [0.22, 1, 0.36, 1];

export const slideVariants = {
  enter: (direction = 1) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28,
    scale: 0.992,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: EASE_SCI,
    },
  },
  exit: (direction = 1) => ({
    opacity: 0,
    x: direction > 0 ? -24 : 24,
    scale: 0.992,
    transition: {
      duration: 0.24,
      ease: EASE_SCI,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.06,
    },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_SCI,
    },
  },
};

export const springPop = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 340,
      damping: 26,
      mass: 0.85,
    },
  },
};

export const pulseGlow = {
  initial: { opacity: 0.55, scale: 0.98 },
  animate: {
    opacity: [0.55, 0.95, 0.55],
    scale: [0.98, 1.03, 0.98],
    transition: {
      duration: 3.4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
