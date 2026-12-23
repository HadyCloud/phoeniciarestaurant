"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { useReduced } from "@/lib/motion";

/**
 * Keeps Lenis in step with the pages. A new page starts at the top, even if the last one was still gliding. Anything
 * the browser has placed itself stays put: a reload, back and forward, a link to a section, or a visitor who began to
 * scroll before the scripts arrived.
 */
function FollowPage() {
  const lenis = useLenis();
  const pathname = usePathname();
  const last = useRef(pathname);
  const popped = useRef<string | null>(null);

  useEffect(() => {
    const onPop = () => {
      popped.current = window.location.pathname;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (last.current === pathname) return;
    const placed =
      popped.current === pathname ||
      window.location.hash !== "" ||
      new URLSearchParams(window.location.search).has("cat");
    last.current = pathname;
    popped.current = null;
    lenis?.scrollTo(placed ? window.scrollY : 0, { immediate: true, force: true });
  }, [lenis, pathname]);

  return null;
}

/** Lenis smooth scroll. Never started when the visitor asked for less motion: the browser scrolls natively. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReduced();
  return (
    <>
      {reduce === false && <ReactLenis root options={{ duration: 1.1, autoRaf: true }} />}
      <FollowPage />
      {children}
    </>
  );
}
