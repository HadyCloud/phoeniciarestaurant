"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { usePathname, useRouter } from "next/navigation";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { EASE_HOUSE, useReduced } from "@/lib/motion";

const HALF = 0.3; // 300 ms to cover the page, 300 ms to reveal the next one
const GIVE_UP = 6000; // never leave the curtain down if a page fails to arrive

type Navigate = (href: string) => void;
const CurtainContext = createContext<Navigate | null>(null);

export function useCurtainNavigate(): Navigate {
  return useContext(CurtainContext) ?? ((href) => window.location.assign(href));
}

/** Charcoal curtain with the cedar between two pages. Skipped when the visitor asked for less motion. */
export function CurtainProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReduced();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const from = useRef(pathname);

  const navigate = useCallback<Navigate>(
    (href) => {
      if (reduce) return router.push(href);
      from.current = window.location.pathname;
      setPhase("cover");
      window.setTimeout(() => router.push(href), HALF * 1000);
    },
    [reduce, router],
  );

  useEffect(() => {
    if (phase === "idle") return;
    const arrived = pathname !== from.current;
    if (phase === "cover" && arrived) setPhase("reveal");
    const t = window.setTimeout(() => setPhase("idle"), phase === "reveal" ? HALF * 1000 + 50 : GIVE_UP);
    return () => window.clearTimeout(t);
  }, [pathname, phase]);

  return (
    <CurtainContext.Provider value={navigate}>
      {children}
      <AnimatePresence>
        {phase !== "idle" && (
          <m.div
            key="curtain"
            aria-hidden="true"
            data-testid="curtain"
            className="theme-charbon papier-noir fixed inset-0 z-[90] flex items-center justify-center bg-surface"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: phase === "cover" ? "inset(0% 0 0 0)" : "inset(0 0 100% 0)" }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: HALF, ease: EASE_HOUSE }}
          >
            <Logo metal className="w-[min(58vw,20rem)]" />
          </m.div>
        )}
      </AnimatePresence>
    </CurtainContext.Provider>
  );
}
