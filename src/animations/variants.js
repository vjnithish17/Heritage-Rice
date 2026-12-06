/**
 * Centralized Framer Motion Animation Variants
 * Tuned for an unhurried, editorial Tamil heritage rhythm.
 */

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const fadeInScale = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.72,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.32, ease: EDITORIAL_EASE },
  },
};

