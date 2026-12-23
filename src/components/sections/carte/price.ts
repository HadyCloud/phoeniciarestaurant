import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { formatPrice } from "@/lib/format";

/** "5,50 €", "petite 3,50 € · grande 4,50 €" or "Prix sur place". */
export function priceText(item: MenuItem, dict: Dictionary): string {
  const lang = dict.lang as Lang;
  if (item.variants)
    return item.variants.map((v) => `${v.label[lang]} ${formatPrice(v.price, lang)}`).join(" · ");
  return item.price === null ? dict.carte.priceTbd : formatPrice(item.price, lang);
}
