"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion for the prototype only, so the case study page doesn't load it.
 * LazyMotion with `m` components ships just the DOM animation features, and
 * `reducedMotion="user"` drops movement (keeping fades) for anyone whose
 * system asks for less motion.
 */
export function PrototypeMotion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
