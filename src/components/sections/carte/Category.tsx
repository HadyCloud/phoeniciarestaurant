import { MenuText } from "@/components/ui/MenuText";
import { menu } from "@/content/menu";
import type { MenuCategory } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, menuText } from "@/lib/format";
import { DishCard, FeaturedDish } from "./DishCard";
import { DishRow } from "./DishRow";
import { FormuleCard } from "./FormuleCard";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const LAYOUTS = {
  cards: { Item: DishCard, list: "grid gap-x-6 lg:grid-cols-2 lg:gap-y-5" },
  list: { Item: DishRow, list: "mx-auto grid max-w-[68rem] gap-x-16 gap-y-5 md:grid-cols-2" },
  formules: {
    Item: FormuleCard,
    list: "mx-auto grid max-w-[30rem] gap-x-8 gap-y-6 lg:max-w-[74rem] lg:grid-cols-3",
  },
} as const;

/**
 * Category title as on the printed menu: capitals between two lines, here under a roman numeral.
 * With an odd number of dishes the first one opens the category in large, so two columns never end on a hole.
 */
export function Category({ category, dict }: { category: MenuCategory; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const { Item, list } = LAYOUTS[category.layout];
  // "Accompagnements" in capitals is wider than a phone at the usual size.
  const long = menuText(category.name, lang)
    .split(" ")
    .some((word) => word.length > 12);
  return (
    <section
      id={category.id}
      aria-labelledby={`titre-${category.id}`}
      className="container-x relative scroll-mt-[calc(var(--header-h)+3.25rem)] pt-14 lg:pt-20"
    >
      <p aria-hidden="true" dir="ltr" className="display text-center text-accent text-dish">
        {ROMAN[menu.categories.indexOf(category)]}
      </p>
      <h2
        id={`titre-${category.id}`}
        className={cn(
          "mt-1 flex items-center gap-4 text-center font-semibold text-title uppercase tracking-[0.05em] before:h-px before:flex-1 before:bg-ornament after:h-px after:flex-1 after:bg-ornament lg:gap-8",
          long && "max-sm:text-[min(6.2vw,1.75rem)]",
        )}
      >
        <span className={long ? undefined : "max-w-[75%]"}>
          <MenuText text={category.name} lang={lang} />
        </span>
      </h2>
      {category.note && (
        <p className="mt-2 text-center text-muted">
          <MenuText text={category.note} lang={lang} />
        </p>
      )}
      <ul className={`mt-7 lg:mt-10 ${list}`}>
        {category.items.map((item, i) =>
          i === 0 && category.layout === "cards" && category.items.length % 2 === 1 && item.photo ? (
            <FeaturedDish key={item.id} item={item} dict={dict} />
          ) : (
            <Item key={item.id} item={item} dict={dict} />
          ),
        )}
      </ul>
    </section>
  );
}
