import { SeenItem } from "@/components/motion/SeenItem";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { menuItemById, SIGNATURE_IDS } from "@/content/menu";
import { photoById } from "@/content/photos";
import { type Dictionary, type Lang, routes } from "@/i18n";
import { cn, formatPrice } from "@/lib/format";

/**
 * The five dishes to start with, laid out like the checked paper in the restaurant's baskets: the dark squares are
 * the photos, the light ones the names. A dish is two squares, one above the other on a computer, side by side on a
 * phone, and every other dish is turned around.
 */
export function Signatures({ dict }: { dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const s = dict.signatures;
  const dishes = SIGNATURE_IDS.map(menuItemById).filter((i) => i !== undefined);

  return (
    <section
      id="signatures"
      aria-labelledby="signatures-title"
      className="theme-paper bg-surface pt-(--band) text-fg"
    >
      <div className="container-x flex items-end justify-between gap-6">
        <SectionTitle id="signatures-title" title={s.title} />
        <ButtonLink href={routes.carte} variant="underline" className="max-lg:hidden">
          {s.all} <Arrow />
        </ButtonLink>
      </div>

      <ul className="mx-auto mt-8 grid max-w-[120rem] sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
        {dishes.map((item, i) => {
          const name = item.name[lang];
          return (
            <SeenItem key={item.id} data-testid="signature">
              <TransitionLink
                href={`${routes.carte}#${item.id}`}
                className="damier-plat group relative grid h-full grid-cols-2 outline-none lg:grid-cols-1"
              >
                <span
                  data-reveal=""
                  className={cn(
                    "damier-photo relative z-1 aspect-square overflow-clip",
                    i % 2 ? "order-1 [--vers:-1]" : "[--vers:1]",
                    // Tablet: two dishes per row, so it is every other row that turns around.
                    i % 4 > 1
                      ? "sm:max-lg:order-1 sm:max-lg:[--vers:-1]"
                      : "sm:max-lg:order-none sm:max-lg:[--vers:1]",
                  )}
                >
                  <Picture
                    id={item.photo}
                    alt={(item.photo && photoById(item.photo)?.alt[lang]) || name}
                    placeholder={name}
                    sizes="(min-width: 120rem) 24rem, (min-width: 64rem) 20vw, (min-width: 40rem) 25vw, 50vw"
                    className="absolute inset-0 h-full w-full"
                    imgClassName="transition-transform duration-[1400ms] ease-house group-hover:scale-[1.05]"
                  />
                </span>
                <span className="@container flex aspect-square flex-col items-center justify-center bg-surface p-[7%] text-center text-fg transition-colors duration-500 ease-house">
                  <span className="display text-balance text-[clamp(1.375rem,13cqi,3.25rem)] leading-[1.04]">
                    {name}
                  </span>
                  <span className="display tabular mt-[0.45em] text-[clamp(1.25rem,8.5cqi,2.125rem)] text-accent leading-none">
                    {item.price === null ? dict.carte.priceTbd : formatPrice(item.price, lang)}
                  </span>
                  {/* Ingredients on demand: pointing at the dish, or reaching it with the keyboard, unfolds them. */}
                  <span className="hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-house group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 @min-[13rem]:grid">
                    <span
                      data-testid="ingredients"
                      className="min-h-0 overflow-hidden text-balance text-[clamp(1rem,6.2cqi,1.25rem)] text-muted leading-[1.36]"
                    >
                      <span className="block pt-[0.8em]">{item.description?.[lang]}</span>
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  data-reveal=""
                  className="damier-pointe absolute top-1/2 left-1/2 z-2 size-4 -translate-1/2 rotate-45 bg-surface lg:size-5"
                />
              </TransitionLink>
            </SeenItem>
          );
        })}
        <li className="lg:hidden">
          <TransitionLink
            href={routes.carte}
            className="label flex h-24 items-center justify-center gap-2.5 bg-surface text-fg -outline-offset-4 sm:h-full"
          >
            {s.all} <Arrow />
          </TransitionLink>
        </li>
      </ul>
    </section>
  );
}
