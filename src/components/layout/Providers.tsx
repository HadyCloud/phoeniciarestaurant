"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";
import { CurtainProvider } from "@/components/motion/Curtain";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const loadFeatures = () => import("@/components/motion/motion-features").then((mod) => mod.default);

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <SmoothScroll>
        <CurtainProvider>{children}</CurtainProvider>
      </SmoothScroll>
    </LazyMotion>
  );
}
