import type { ReactNode } from "react";
import { Emphasis } from "./Emphasis";
import { Logo } from "./Logo";

/** 404 and error pages: one sentence on black paper, under the cedar. */
export function FullScreenMessage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section className="theme-charbon papier-noir flex min-h-[100svh] items-center bg-surface pt-[calc(var(--header-h)+2rem)] pb-24 text-fg">
      <div className="container-x flex w-full flex-col items-center text-center">
        <Logo variant="cedar" metal className="w-24 lg:w-32" />
        <p className="label mt-8 text-accent">{eyebrow}</p>
        <h1 className="display mt-3 text-headline">
          <Emphasis text={title} />
        </h1>
        <p className="mt-3 text-lead text-muted">{lead}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-2">{children}</div>
      </div>
    </section>
  );
}
