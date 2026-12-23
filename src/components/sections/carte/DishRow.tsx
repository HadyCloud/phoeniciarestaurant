import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { formatPrice } from "@/lib/format";
import { DISH_ANCHOR } from "./DishCard";
import { priceText } from "./price";
import { Tags } from "./Tags";

/** Compact line for small things and drinks, laid out like the printed menu: name, dots, price. */
export function DishRow({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  return (
    <li id={item.id} data-testid="dish" className={DISH_ANCHOR}>
      <div className="flex items-baseline gap-3">
        <h3 className="display text-dish">{item.name[lang]}</h3>
        <Tags item={item} dict={dict} />
        <span
          aria-hidden="true"
          className="min-w-4 flex-1 -translate-y-1 border-ornament border-b border-dotted max-[359px]:hidden"
        />
        {item.variants ? (
          <p className="ms-auto flex flex-wrap items-baseline justify-end gap-x-4">
            {item.variants.map((v) => (
              <span key={v.price} className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="text-muted">{v.label[lang]}</span>
                <span className="display tabular text-accent text-dish">{formatPrice(v.price, lang)}</span>
              </span>
            ))}
          </p>
        ) : (
          <p className="display tabular ms-auto whitespace-nowrap text-accent text-dish">
            {priceText(item, dict)}
          </p>
        )}
      </div>
      {item.description && <p className="mt-0.5 text-muted leading-snug">{item.description[lang]}</p>}
    </li>
  );
}
