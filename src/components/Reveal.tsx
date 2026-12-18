"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE, VIEWPORT } from "@/lib/motion";

type BaseProps = {
  children: ReactNode;
  className?: string;
};

/** Fades + lifts its children into view once. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
}: BaseProps & { delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Parent that staggers its <StaggerItem> children. */
export function Stagger({ children, className }: BaseProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: BaseProps) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

/** Image wrapper that settles from a gentle zoom as it enters the viewport. */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: BaseProps & { delay?: number }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="relative h-full w-full"
        initial={{ scale: 1.14 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.35, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}
