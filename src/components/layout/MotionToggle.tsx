"use client";

import { chooseMotion, useReduced, useSystemReduced } from "@/lib/motion";

/** Stops and restarts everything that moves by itself: ticker, films, reviews. First stop of the header. */
export function MotionToggle({ pause, play, className }: { pause: string; play: string; className: string }) {
  const reduced = useReduced();
  if (useSystemReduced()) return null;
  return (
    <button
      type="button"
      onClick={() => chooseMotion(!reduced)}
      data-testid="motion-toggle"
      className={className}
    >
      {reduced ? play : pause}
    </button>
  );
}
