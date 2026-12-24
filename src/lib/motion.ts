"use client";

import { useSyncExternalStore } from "react";

export const EASE_HOUSE = [0.22, 1, 0.36, 1] as const;

const QUERY = "(prefers-reduced-motion: reduce)";
const EVENT = "motion-choice";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

const systemReduced = () => window.matchMedia(QUERY).matches;
const isReduced = () => document.documentElement.dataset.motion === "reduce" || systemReduced();

/**
 * True when the visitor asked for less motion: in their system settings, with `?motion=reduce` in the address
 * (see motion-script.ts) or with the switch at the top of the page. `null` on the server and during hydration: treat it as "not known yet".
 */
export function useReduced(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, isReduced, () => null);
}

/** True when the system itself asks for less motion: the switch has nothing to add. */
export function useSystemReduced(): boolean {
  return useSyncExternalStore(subscribe, systemReduced, () => false);
}

/** The switch at the top of the page. Kept for the visit, like `?motion=reduce`. */
export function chooseMotion(reduce: boolean) {
  const root = document.documentElement;
  if (reduce) root.dataset.motion = "reduce";
  else delete root.dataset.motion;
  try {
    sessionStorage.setItem("motion", reduce ? "reduce" : "full");
  } catch {
    // Private browsing: the choice lasts until the next page load.
  }
  window.dispatchEvent(new Event(EVENT));
}
