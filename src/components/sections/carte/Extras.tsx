import { MenuText } from "@/components/ui/MenuText";
import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, formatPrice } from "@/lib/format";

/** What can be added to a dish, each with its price: "En supplément : Halloumi +2,00 € · Frites +1,50 €". */
export function Extras({ item, dict, className }: { item: MenuItem; dict: Dictionary; className?: string }) {
  if (!item.addons.length) return null;
  const lang = dict.lang as Lang;
  return (
    <p className={cn("mt-1 text-muted leading-snug", className)}>
      {dict.carte.extras}{" "}
      {item.addons.map(({ name, price }, i) => (
        <span key={i}>
          {i > 0 && " · "}
          <MenuText text={name} lang={lang} />{" "}
          <span dir="ltr" className="whitespace-nowrap">
            +{formatPrice(price, lang)}
          </span>
        </span>
      ))}
    </p>
  );
}
