import { MenuText } from "@/components/ui/MenuText";
import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { DishAllergens } from "./Allergens";
import { DISH_ANCHOR } from "./DishCard";
import { Extras } from "./Extras";
import { Price, priceLine } from "./Price";
import { Tags } from "./Tags";

/** Compact line for small things and drinks, laid out like the printed menu: name, dots, price. */
export function DishRow({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  return (
    <li id={item.id} data-testid="dish" className={DISH_ANCHOR}>
      <div className={priceLine(item)}>
        <h3 className="display wrap-anywhere text-dish">
          <MenuText text={item.name} lang={lang} />
        </h3>
        <Tags item={item} dict={dict} />
        <span
          aria-hidden="true"
          className="min-w-4 flex-1 -translate-y-1 border-ornament border-b border-dotted max-[359px]:hidden"
        />
        <Price item={item} dict={dict} size="text-dish" />
      </div>
      {item.description && (
        <p className="mt-0.5 text-muted leading-snug">
          <MenuText text={item.description} lang={lang} />
        </p>
      )}
      <DishAllergens item={item} dict={dict} />
      <Extras item={item} dict={dict} />
    </li>
  );
}
