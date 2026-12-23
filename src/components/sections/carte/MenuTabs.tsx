"use client";

import { useLenis } from "lenis/react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";
import { useReduced } from "@/lib/motion";

export type Tab = { id: string; title: string };

/** Category tabs that stay under the header. The active one follows the scroll; `/carte?cat=salades` opens on one. */
export function MenuTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const row = useRef<HTMLUListElement>(null);
  const lenis = useLenis();
  const reduce = useReduced();

  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("cat");
    const target = cat && tabs.some((t) => t.id === cat) ? document.getElementById(cat) : null;
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [tabs]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (records) => {
        const hit = records.find((r) => r.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-32% 0px -67% 0px" },
    );
    for (const t of tabs) {
      const section = document.getElementById(t.id);
      if (section) io.observe(section);
    }
    return () => io.disconnect();
  }, [tabs]);

  useEffect(() => {
    const el = row.current;
    const tab = el?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!el || !tab) return;
    const delta =
      tab.getBoundingClientRect().left +
      tab.offsetWidth / 2 -
      (el.getBoundingClientRect().left + el.offsetWidth / 2);
    el.scrollBy({ left: delta, behavior: reduce === false ? "smooth" : "instant" });
  }, [active, reduce]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.replaceState(null, "", `?cat=${id}`);
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label={label}
      data-testid="menu-tabs"
      className="sticky top-[var(--header-h)] z-30 border-rule border-b bg-surface"
    >
      <ul
        ref={row}
        className="container-x flex gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] xl:justify-between [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t) => (
          <li key={t.id} data-tab={t.id} className="shrink-0">
            <a
              href={`?cat=${t.id}`}
              onClick={(e) => go(e, t.id)}
              aria-current={active === t.id ? "true" : undefined}
              className="label group inline-flex min-h-11 items-center tracking-[0.1em] focus-visible:-outline-offset-2"
            >
              <span
                className={cn(
                  "rounded-full px-3.5 py-1.5 transition-colors duration-500",
                  active === t.id
                    ? "bg-fg text-surface"
                    : "text-muted group-hover:bg-card group-hover:text-fg",
                )}
              >
                {t.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
