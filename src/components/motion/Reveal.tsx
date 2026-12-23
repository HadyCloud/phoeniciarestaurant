"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { EASE_HOUSE, useReduced } from "@/lib/motion";

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/**
 * Headline that rises out of its own mask when the mask comes into view (the line itself, clipped, never would).
 * `data-reveal` is what the reduced-motion and no-script styles use to show it at once.
 */
export function Rise({
  children,
  as = "div",
  className,
  id,
  delay = 0,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "p" | "div";
  className?: string;
  id?: string;
  delay?: number;
}) {
  const reduce = useReduced();
  const Tag = as;
  return (
    <Tag id={id} className={className}>
      <m.span
        className="-mx-[0.08em] block overflow-hidden px-[0.08em] pt-[0.06em] pb-[0.14em] rtl:pb-[0.3em]"
        initial="hidden"
        whileInView="shown"
        viewport={VIEWPORT}
      >
        <m.span
          data-reveal=""
          className="block"
          variants={{ hidden: { y: "115%" }, shown: { y: "0%" } }}
          transition={{ duration: reduce ? 0 : 0.9, ease: EASE_HOUSE, delay }}
        >
          {children}
        </m.span>
      </m.span>
    </Tag>
  );
}

/**
 * Photo wipe, bottom to top, while the picture settles from 1.08 to 1. Here too the frame is what gets observed:
 * browsers may never report a fully clipped element (seen in Arabic, on the second card of a row).
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReduced();
  return (
    <m.div
      className={cn("overflow-hidden", className)}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
    >
      <m.div
        data-reveal=""
        className="h-full w-full"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: reduce ? 0 : 1.2, ease: EASE_HOUSE, delay }}
      >
        <m.div
          data-reveal=""
          className="h-full w-full"
          variants={{ hidden: { scale: 1.08 }, shown: { scale: 1 } }}
          transition={{ duration: reduce ? 0 : 1.6, ease: EASE_HOUSE, delay }}
        >
          {children}
        </m.div>
      </m.div>
    </m.div>
  );
}
