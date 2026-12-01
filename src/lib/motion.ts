import type { Transition } from "framer-motion";

/**
 * Unified Apple-grade silky motion physics.
 * Tuned for zero-jank, liquid deceleration, and immediate interruptibility.
 */
export const APPLE_SPRING: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.85,
};

export const APPLE_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 480,
  damping: 36,
  mass: 0.7,
};

/* Apple's iconic fast-out, silky long-tail deceleration curve */
export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TAP_FEEDBACK = { scale: 0.985 };
export const TAP_FEEDBACK_PILL = { scale: 0.96 };
