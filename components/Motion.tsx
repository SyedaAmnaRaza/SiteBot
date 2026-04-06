"use client";
import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = (delayChildren = 0.1): Variants => ({
  hidden: {},
  show:   { transition: { staggerChildren: delayChildren } },
});

const viewportOpts = { once: true, amount: 0.15 } as const;

// Animate a single element in view
export function FadeUp({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOpts}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger-container: children should use motion.* with variants={fadeUp}
export function StaggerBox({ children, delay = 0, staggerDelay = 0.1, className }: {
  children: ReactNode; delay?: number; staggerDelay?: number; className?: string;
}) {
  return (
    <motion.div
      variants={stagger(staggerDelay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOpts}
      transition={{ delayChildren: delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// A motion.div child item — use inside StaggerBox
export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div variants={fadeUp} className={className} style={style}>
      {children}
    </motion.div>
  );
}
