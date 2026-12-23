import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { DISH_ANCHOR } from "./DishCard";
import { priceText } from "./price";

/** Set menu as printed: a white frame, the name breaking its top edge, the price in a gold disc at the corner. */
export function FormuleCard({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const [first, ...rest] = (item.description?.[lang] ?? "").split(" + ");
  return (
    <li id={item.id} data-testid="dish" className={`flex flex-col ${DISH_ANCHOR}`}>
      <div className="relative z-10 flex h-20 items-center">
        <span aria-hidden="true" className="h-[1.5px] w-6 bg-fg max-[359px]:w-3" />
        <h3 className="display whitespace-nowrap px-3 text-[clamp(1.375rem,2vw,1.75rem)] text-accent max-[359px]:px-2 max-[359px]:text-[1.25rem]">
          {item.name[lang]}
        </h3>
        <span aria-hidden="true" className="h-[1.5px] flex-1 bg-fg" />
        <p className="display tabular grid size-20 shrink-0 place-items-center rounded-full bg-or text-[1.25rem] text-charbon">
          {priceText(item, dict)}
        </p>
      </div>
      <div className="me-10 -mt-10 flex-1 border-fg border-x-[1.5px] border-b-[1.5px] px-6 pt-12 pb-6">
        <p>{first}</p>
        {rest.map((extra) => (
          <p key={extra}>+ {extra}</p>
        ))}
      </div>
    </li>
  );
}
