"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { type ZonedNow, zonedNow } from "./hours";

/**
 * The time at the restaurant, refreshed every 30 seconds. `null` on the server and on the first render, so a page
 * kept in a cache or a tab left open never shows a stale status.
 */
export function useNow(): ZonedNow | null {
  const [now, setNow] = useState<ZonedNow | null>(null);
  useEffect(() => {
    const tick = () => setNow(zonedNow(new Date(), site.timeZone));
    tick();
    const id = window.setInterval(tick, 30_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return now;
}
