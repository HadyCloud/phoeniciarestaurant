import { MenuText } from "@/components/ui/MenuText";
import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, menuText } from "@/lib/format";
import { DishAllergens } from "./Allergens";
import { DISH_ANCHOR } from "./DishCard";
import { Extras } from "./Extras";
import { isPlain, Price, PriceText } from "./Price";

/** The frame: its top edge, on each side of the name, and the other three. */
const TOP = "mt-[calc(2.5rem-0.75px)] h-[1.5px] self-start bg-fg";
const SIDES = "border-x-[1.5px] border-b-[1.5px]";

/** Set menu as printed: a white frame, the name breaking its top edge, the price in a gold disc at the corner. */
export function FormuleCard({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const { name, description } = item;
  const [first, ...rest] = description ? menuText(description, lang).split(" + ") : [];
  /** The disc holds one amount. Anything longer goes under the text. */
  const disc = item.prices.length > 0 && isPlain(item);
  return (
    <li id={item.id} data-testid="dish" className={`relative ${DISH_ANCHOR}`}>
      <span aria-hidden="true" className={`absolute inset-0 end-10 top-10 border-fg ${SIDES}`} />
      <div className={cn("relative flex min-h-20 items-center", !disc && "me-10")}>
        <span aria-hidden="true" className={`${TOP} w-6 max-[359px]:w-3`} />
        <h3 className="display wrap-anywhere max-w-[calc(100%-5.75rem)] shrink-0 px-3 text-[clamp(1.375rem,2vw,1.75rem)] text-accent max-[359px]:px-2 max-[359px]:text-[1.25rem]">
          <MenuText text={name} lang={lang} />
        </h3>
        <span aria-hidden="true" className={`${TOP} flex-1`} />
        {disc && (
          <p className="display tabular grid size-20 shrink-0 place-items-center self-start rounded-full bg-or text-[1.25rem] text-charbon">
            <PriceText item={item} dict={dict} />
          </p>
        )}
      </div>
      <div className={`relative me-10 border-transparent px-6 pt-2 pb-6 ${SIDES}`}>
        {description && (
          <>
            <p>
              <MenuText text={description} lang={lang}>
                {first}
              </MenuText>
            </p>
            {rest.map((extra) => (
              <p key={extra}>
                {"+ "}
                <MenuText text={description} lang={lang}>
                  {extra}
                </MenuText>
              </p>
            ))}
          </>
        )}
        <DishAllergens item={item} dict={dict} />
        <Extras item={item} dict={dict} />
        {!disc && (
          <div className="mt-2 flex">
            <Price item={item} dict={dict} size="text-dish" />
          </div>
        )}
      </div>
    </li>
  );
}
