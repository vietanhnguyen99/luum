"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";

const scrollOptions = {
  anchors: true,
  autoRaf: true,
  lerp: 0.1,
  respectReducedMotion: false,
  smoothWheel: true,
  syncTouch: true,
  syncTouchLerp: 0.075,
  touchInertiaExponent: 1.7,
  touchMultiplier: 1.05,
  wheelMultiplier: 1,
};

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={scrollOptions}>
      <MotionConfig reducedMotion="never">{children}</MotionConfig>
    </ReactLenis>
  );
}
