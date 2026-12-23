import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/format";

/** "Signature", "Végétarien"… next to the name. Only what the restaurant itself says about a dish. */
export function Tags({ item, dict, className }: { item: MenuItem; dict: Dictionary; className?: string }) {
  if (!item.tags.length) return null;
  return (
    <ul
      className={cn(
        "label flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[0.6875rem] text-accent",
        className,
      )}
    >
      {item.tags.map((tag) => (
        <li key={tag} className="flex items-center gap-2">
          <span aria-hidden="true" className="losange size-1.5 text-ornament" />
          {dict.carte.tags[tag]}
        </li>
      ))}
    </ul>
  );
}
