"use client";

import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/format";
import { formatStatus, getServiceStatus } from "@/lib/hours";
import { useNow } from "@/lib/use-now";

/**
 * Live "Ouvert maintenant · jusqu'à 15h", computed at Europe/Paris time in the browser.
 * `pill`: end of the top strip, shorter on phones · `line`: plain text next to the phone number.
 */
export function ServiceStatus({
  dict,
  variant = "pill",
  className,
}: {
  dict: Dictionary;
  variant?: "pill" | "line";
  className?: string;
}) {
  const now = useNow();
  const status = now ? getServiceStatus(now, site.hours) : null;
  const text = status ? formatStatus(status, dict) : null;
  const open = status?.kind === "open";
  return (
    <p
      className={cn(
        "label flex items-center gap-2.5",
        variant === "pill" &&
          "min-h-6 whitespace-nowrap rounded-full border border-rule bg-surface px-3 text-[0.6875rem] text-fg",
        className,
      )}
      data-testid={`status-${variant}`}
      data-status={status?.kind ?? "pending"}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block size-[0.4375rem] shrink-0 rounded-full bg-current",
          open ? "pulse-dot text-ouvert" : "text-or",
          variant === "line" && !open && "text-ornament",
          variant === "line" && open && "text-vert",
        )}
      />
      {variant === "pill" ? (
        <>
          <span className="sm:hidden">{text?.short ?? "\u00a0"}</span>
          <span className="max-sm:hidden">{text?.long ?? "\u00a0"}</span>
        </>
      ) : (
        <span>{text?.long ?? "\u00a0"}</span>
      )}
    </p>
  );
}
