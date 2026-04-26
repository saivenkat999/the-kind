import type { Transition, Variants } from "motion/react";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeInQuart = [0.5, 0, 0.75, 0] as const;

export const t = {
  reveal: { duration: 0.6, ease: easeOutExpo } satisfies Transition,
  revealSlow: { duration: 0.9, ease: easeOutExpo } satisfies Transition,
  clip: { duration: 1.0, ease: easeOutExpo } satisfies Transition,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: t.reveal },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: t.reveal },
};

export const staggerParent = (delayChildren = 0, stagger = 0.08): Variants => ({
  hidden: {},
  show: {
    transition: {
      delayChildren,
      staggerChildren: stagger,
    },
  },
});

export const clipRevealDown: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", y: 8 },
  show: {
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    transition: t.clip,
  },
};
