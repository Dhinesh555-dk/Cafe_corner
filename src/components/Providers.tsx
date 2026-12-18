"use client";

import { MotionConfig } from "motion/react";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import ScrollProgress from "./ScrollProgress";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <Preloader />
      {children}
    </MotionConfig>
  );
}
