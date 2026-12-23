"use client";

import { chooseMotion, useReduced, useSystemReduced } from "@/lib/motion";

/** Stops and restarts everything that moves by itself: ticker, films, reviews. */
export function MotionToggle({ pause, play }: { pause: string; play: string }) {
  const reduced = useReduced();
  if (useSystemReduced()) return null;
  return (
    <button
      type="button"
      onClick={() => chooseMotion(!reduced)}
      data-testid="motion-toggle"
      className="inline-flex min-h-11 cursor-pointer items-center underline decoration-ornament underline-offset-4 transition-colors duration-500 hover:text-accent"
    >
      {reduced ? play : pause}
    </button>
  );
}
