import {
  ALLERGEN_KEYS,
  ALLERGENS,
  ALLERGENS_NOTE,
  ALLERGENS_TITLE,
  type Allergen,
} from "@/content/allergens";
import type { Menu, MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";

function AllergenIcon({ allergen }: { allergen: Allergen }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[1.125rem] shrink-0 text-accent"
    >
      <path d={ALLERGENS[allergen].icon} />
    </svg>
  );
}

/** The allergens of a dish, as icons: touching them shows their names. */
export function DishAllergens({ item, dict }: { item: MenuItem; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  if (!item.allergens.length) return null;
  const names = item.allergens.map((key) => ALLERGENS[key][lang]).join(", ");
  return (
    <details className="group/allergens text-muted">
      <summary
        aria-label={`${ALLERGENS_TITLE[lang]}: ${names}`}
        className="-mx-2.5 flex w-fit cursor-pointer list-none flex-wrap gap-x-3 gap-y-1 px-2.5 py-2 [&::-webkit-details-marker]:hidden"
      >
        {item.allergens.map((key) => (
          <span key={key} title={ALLERGENS[key][lang]} className="flex items-center gap-1.5">
            <AllergenIcon allergen={key} />
            <span className="hidden text-sm group-open/allergens:inline">{ALLERGENS[key][lang]}</span>
          </span>
        ))}
      </summary>
    </details>
  );
}

/** Under the last dish: what the icons mean, then the note of the restaurant. Only the note without any icon. */
export function MenuNote({ menu, dict }: { menu: Menu; dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const dishes = menu.categories.flatMap((c) => c.items);
  const used = ALLERGEN_KEYS.filter((key) => dishes.some((d) => d.allergens.includes(key)));
  const losange = <span aria-hidden="true" className="losange text-ornament" />;
  const layout = "container-x mt-14 flex flex-col items-center gap-3 text-center text-muted";
  if (!used.length)
    return (
      <p className={layout}>
        {losange}
        <span>{dict.carte.note}</span>
        <span>{dict.carte.alcohol}</span>
      </p>
    );
  return (
    <section className={layout}>
      {losange}
      <h2 className="label">{ALLERGENS_TITLE[lang]}</h2>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {used.map((key) => (
          <li key={key} className="flex items-center gap-2">
            <AllergenIcon allergen={key} />
            {ALLERGENS[key][lang]}
          </li>
        ))}
      </ul>
      <p>{ALLERGENS_NOTE[lang]}</p>
      <p>{dict.carte.note}</p>
      <p>{dict.carte.alcohol}</p>
    </section>
  );
}
