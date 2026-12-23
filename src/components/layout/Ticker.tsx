import type { Dictionary } from "@/i18n";
import { tickerItems } from "@/lib/seo";
import { ServiceStatus } from "./ServiceStatus";

/** Thin strip above the header: the house in a few facts, scrolling slowly. The other copies only fill the loop. */
export function Ticker({ dict }: { dict: Dictionary }) {
  const items = tickerItems(dict);
  const row = (copy: number) => (
    <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
      {items.map((t, i) => (
        <li
          key={t}
          dir={dict.lang === "ar" ? "rtl" : undefined}
          className="label flex items-center whitespace-nowrap"
        >
          <span className={i === 0 ? "px-6 text-accent" : "px-6"}>{t}</span>
          <span aria-hidden="true" className="losange text-ornament" />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      dir="ltr"
      className="ticker theme-nuit relative flex h-[var(--ticker-h)] items-center overflow-hidden bg-surface text-fg"
    >
      <div className="ticker-track">{[0, 1, 2, 3].map(row)}</div>
      <div className="absolute inset-y-0 right-0 flex items-center bg-[linear-gradient(to_right,transparent,var(--surface)_1.5rem)] pr-[max(var(--gutter),calc((100%-var(--container))/2))] pl-10">
        <div dir={dict.lang === "ar" ? "rtl" : undefined}>
          <ServiceStatus dict={dict} />
        </div>
      </div>
    </div>
  );
}
