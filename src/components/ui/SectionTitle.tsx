import type { ReactNode } from "react";
import { Rise } from "@/components/motion/Reveal";
import { cn } from "@/lib/format";
import { Emphasis } from "./Emphasis";

/** Eyebrow, two-beat headline, one-line lead: the same opening for every section. The headline can stand alone. */
export function SectionTitle({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="label mb-3 flex items-center gap-3 text-accent">
          <span aria-hidden="true" className="losange text-ornament" />
          {eyebrow}
        </p>
      )}
      <Rise as="h2" id={id} className="display text-headline text-fg">
        <Emphasis text={title} />
      </Rise>
      {lead && <p className={cn("mt-3 max-w-[38ch] text-lead text-muted")}>{lead}</p>}
    </div>
  );
}
