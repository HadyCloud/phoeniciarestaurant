import { Zoom } from "@/components/ui/icons";
import { MenuText } from "@/components/ui/MenuText";
import { Picture } from "@/components/ui/Picture";
import type { MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, menuText } from "@/lib/format";
import { dishAlt } from "@/lib/media";
import { DishAllergens } from "./Allergens";
import { Extras } from "./Extras";
import { PhotoButton } from "./MenuViewer";
import { Price, priceLine } from "./Price";
import { Tags } from "./Tags";

/** Anchor of a dish: under the header and the category tabs. */
export const DISH_ANCHOR = "scroll-mt-[calc(var(--header-h)+5.5rem)]";

type Props = { item: MenuItem; dict: Dictionary };

/** Tag, name · dotted line · price, ingredients, allergens, extras. Below 390 px the dots make room for the words. */
function Text({ item, dict, large }: Props & { large?: boolean }) {
  const lang = dict.lang as Lang;
  const size = large ? "text-title" : "text-dish";
  return (
    <>
      <Tags item={item} dict={dict} className="mb-1" />
      <div className={cn(priceLine(item), "max-[359px]:gap-x-2")}>
        <h3 className={cn("display wrap-anywhere", size)}>
          <MenuText text={item.name} lang={lang} />
        </h3>
        <span
          aria-hidden="true"
          className="min-w-4 flex-1 -translate-y-1 border-ornament border-b border-dotted max-[389px]:hidden"
        />
        <Price item={item} dict={dict} size={size} />
      </div>
      {item.description && (
        <p
          className={cn(
            "mt-1 max-w-[46ch] text-muted leading-snug",
            large && "lg:mt-2 lg:text-lead lg:leading-normal",
          )}
        >
          <MenuText text={item.description} lang={lang} />
        </p>
      )}
      <DishAllergens item={item} dict={dict} />
      <Extras item={item} dict={dict} className="max-w-[46ch]" />
    </>
  );
}

function Magnifier() {
  return (
    <span
      aria-hidden="true"
      className="absolute end-2 bottom-2 grid size-8 place-items-center rounded-full bg-paper text-charbon transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:end-3 lg:bottom-3 lg:opacity-0"
    >
      <Zoom />
    </span>
  );
}

const ZOOM = "transition-transform duration-700 ease-house group-hover:scale-105";

/** A dish with its photo. Phone: photo at the end of the row. Computer: rounded card, two per line. */
export function DishCard({ item, dict }: Props) {
  const lang = dict.lang as Lang;
  return (
    <li
      id={item.id}
      data-testid="dish"
      className={cn(
        DISH_ANCHOR,
        "flex items-center gap-4 border-rule border-b py-5 max-[359px]:gap-3 lg:flex-row-reverse lg:gap-7 lg:rounded-[1.5rem] lg:border-0 lg:bg-card lg:p-4",
        !item.photo && "lg:min-h-[8.5rem] lg:px-8",
      )}
    >
      <div className={cn("min-w-0 flex-1", item.photo && "lg:pe-4")}>
        <Text item={item} dict={dict} />
      </div>
      {item.photo && (
        <PhotoButton
          id={item.id}
          label={`${dict.carte.enlarge}, ${menuText(item.name, lang)}`}
          className="group relative block size-[5.75rem] shrink-0 cursor-zoom-in overflow-hidden rounded-[1rem] max-[359px]:size-[4.25rem] lg:size-[10rem] lg:rounded-[1.1rem]"
        >
          <Picture
            photo={item.photo}
            alt=""
            square
            sizes="(min-width: 1024px) 160px, 92px"
            className="size-full"
            imgClassName={ZOOM}
          />
          <span className="max-lg:hidden">
            <Magnifier />
          </span>
        </PhotoButton>
      )}
    </li>
  );
}

/** The dish that opens a category in large: photo above the text on a phone, half of the row on a computer. */
export function FeaturedDish({ item, dict }: Props) {
  const lang = dict.lang as Lang;
  return (
    <li
      id={item.id}
      data-testid="dish"
      className={cn(
        DISH_ANCHOR,
        "flex flex-col-reverse gap-4 border-rule border-b pb-5 lg:col-span-2 lg:flex-row-reverse lg:items-center lg:gap-10 lg:rounded-[1.75rem] lg:border-0 lg:bg-card lg:p-4",
      )}
    >
      <div className="min-w-0 lg:flex-1 lg:pe-10">
        <Text item={item} dict={dict} large />
      </div>
      <PhotoButton
        id={item.id}
        label={`${dict.carte.enlarge}, ${menuText(item.name, lang)}`}
        className="group relative block aspect-[16/10] w-full shrink-0 cursor-zoom-in overflow-hidden rounded-[1.25rem] lg:aspect-[16/9] lg:w-1/2"
      >
        <Picture
          photo={item.photo}
          alt={dishAlt(item, lang)}
          sizes="(min-width: 1400px) 660px, (min-width: 1024px) 48vw, 92vw"
          className="size-full"
          imgClassName={ZOOM}
        />
        <Magnifier />
      </PhotoButton>
    </li>
  );
}
