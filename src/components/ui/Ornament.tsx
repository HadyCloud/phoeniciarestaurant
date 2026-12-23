import { cn } from "@/lib/format";

/** The line under the name in the logo: a hairline fading out on each side of a diamond. */
export function Filet({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("filet", className)}>
      <span className="losange" />
    </span>
  );
}

/** Row of pointed arches: the next band rises into this one. Set its colour with `text-*`. */
export function Arcade({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("arcade pointer-events-none", className)} />;
}
