import { Fragment } from "react";
import { MenuText } from "@/components/ui/MenuText";
import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, formatPrice } from "@/lib/format";

/** Whether the price is a single amount, or "Prix sur place": nothing to read next to it. */
export const isPlain = ({ prices }: MenuItem) => prices.length < 2 && !prices[0]?.label;

/** "5,50 €", "petite 3,50 € · grande 4,50 €" or "Prix sur place". */
export function PriceText({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const [first] = item.prices;
  if (!first) return dict.carte.priceTbd;
  if (isPlain(item)) return formatPrice(first.price, lang);
  return item.prices.map(({ label, price }, i) => (
    <Fragment key={i}>
      {i > 0 && " · "}
      <bdi className="inline-block">
        {label && <MenuText text={label} lang={lang} />} {formatPrice(price, lang)}
      </bdi>
    </Fragment>
  ));
}

/** The line of a dish: name, dots, price. Several prices go under the name when they do not fit next to it. */
export const priceLine = (item: MenuItem) => cn("flex items-baseline gap-x-3", !isPlain(item) && "flex-wrap");

/** The price at the end of that line. One per size: over several lines when the screen is narrow. */
export function Price({ item, dict, size }: { item: MenuItem; dict: Dictionary; size: string }) {
  const lang = dict.lang as Lang;
  if (isPlain(item))
    return (
      <p className={cn("display tabular ms-auto whitespace-nowrap text-accent", size)}>
        <PriceText item={item} dict={dict} />
      </p>
    );
  return (
    <p className="ms-auto flex w-min max-w-max grow-99 flex-wrap items-baseline justify-end gap-x-4">
      {item.prices.map(({ label, price }, i) => (
        <span key={i} className="flex items-baseline gap-2">
          {label && (
            <span className="text-muted">
              <MenuText text={label} lang={lang} />
            </span>
          )}
          <span className={cn("display tabular whitespace-nowrap text-accent", size)}>
            {formatPrice(price, lang)}
          </span>
        </span>
      ))}
    </p>
  );
}
