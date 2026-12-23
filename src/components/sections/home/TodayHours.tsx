"use client";

import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/format";
import { formatWindows, windowsOn } from "@/lib/hours";
import { useNow } from "@/lib/use-now";

/** "Aujourd'hui : 11h30–15h · 18h–23h", special days included. */
export function TodayHours({ dict, className }: { dict: Dictionary; className?: string }) {
  const now = useNow();
  return (
    <p className={cn("tabular text-muted", className)} data-testid="today-hours">
      {now ? (
        <>
          {dict.reservation.today}
          {dict.lang === "fr" ? "\u00a0: " : ": "}
          {formatWindows(windowsOn(now.date, site.hours), dict)}
        </>
      ) : (
        "\u00a0"
      )}
    </p>
  );
}
