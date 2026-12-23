import { cn } from "@/lib/format";

/** A line drawing of the restaurant's printed menu, faint on the black paper as it is in print. */
export function Trait({
  name,
  className,
}: {
  name: "bol" | "assiette" | "sandwich" | "rouleaux";
  className: string;
}) {
  const ratio = { bol: "1000 / 733", assiette: "1000 / 645", sandwich: "1000 / 452", rouleaux: "1000 / 737" }[
    name
  ];
  const mask = `url(/brand/trait-${name}.svg) center / 100% 100% no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute block bg-creme opacity-[0.09]", className)}
      style={{ aspectRatio: ratio, mask, WebkitMask: mask }}
    />
  );
}
