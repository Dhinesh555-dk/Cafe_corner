"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Bold scroll-progress stripe along the very top of the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[65] h-1 origin-left bg-gradient-to-r from-tomato via-marigold to-pistachio"
    />
  );
}
