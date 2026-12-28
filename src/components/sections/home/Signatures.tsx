import { SeenItem } from "@/components/motion/SeenItem";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PriceText } from "@/components/sections/carte/Price";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { MenuText } from "@/components/ui/MenuText";
import { GoldArcade } from "@/components/ui/Ornament";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { signatures } from "@/content/menu";
import { type Dictionary, type Lang, routes } from "@/i18n";
import { cn, menuText } from "@/lib/format";
import { dishAlt } from "@/lib/media";

/**
 * The five dishes to start with, laid on one long dark table: no frame, each plate comes out of the shade
 * (.tablee in globals.css, where the light is set photo by photo).
 */
export function Signatures({ dict }: { dict: Dictionary }) {
  const s = dict.signatures;
  const lang = dict.lang as Lang;
  const all = (className: string) => (
    <ButtonLink href={routes.carte} variant="underline" className={className}>
      {s.all} <Arrow />
    </ButtonLink>
  );

  return (
    <section
      id="signatures"
      aria-labelledby="signatures-title"
      className="theme-nuit relative bg-surface pt-(--band) text-fg"
      data-testid="table"
    >
      <GoldArcade className="absolute inset-x-0 bottom-full text-charbon-deep" />
      <div className="container-x flex items-end justify-between gap-6">
        <SectionTitle id="signatures-title" title={s.title} />
        {all("max-lg:hidden")}
      </div>
      <div className="tablee mt-6 bg-surface lg:mt-8">
        <ul className="tablee-liste">
          {signatures.map((dish) => (
            <SeenItem
              key={dish.id}
              className="tablee-place"
              data-plat={typeof dish.photo === "string" ? dish.photo : undefined}
              data-testid="signature"
            >
              <TransitionLink href={`${routes.carte}#${dish.id}`} className="tablee-plat">
                <span className="tablee-photo">
                  <span data-reveal="" className="tablee-lampe">
                    <Picture
                      photo={dish.photo}
                      alt={dishAlt(dish, lang)}
                      placeholder={menuText(dish.name, lang)}
                      sizes="(min-width: 120rem) 40rem, (min-width: 48rem) 33vw, 88vw"
                    />
                  </span>
                </span>
                <span className="tablee-nom">
                  <span
                    className={cn(
                      "display max-w-(--mots) text-balance leading-[1.04]",
                      // Beyond two lines or so, smaller letters: the name stays clear of the plate.
                      menuText(dish.name, lang).length > 24
                        ? "text-[length:calc(var(--nom)*0.8)]"
                        : "text-(length:--nom)",
                    )}
                  >
                    <MenuText text={dish.name} lang={lang} />
                  </span>
                  <span className="display tabular mt-2.5 max-w-(--mots) text-(length:--prix) text-accent leading-none">
                    <PriceText item={dish} dict={dict} />
                  </span>
                  <span className="tablee-detail text-balance text-[clamp(0.9375rem,calc(var(--u)*1.18),1.1875rem)] text-muted leading-[1.36]">
                    <span data-testid="ingredients" className="min-h-0 overflow-hidden">
                      <span className="line-clamp-5 pt-3">
                        {dish.description && <MenuText text={dish.description} lang={lang} />}
                      </span>
                    </span>
                  </span>
                </span>
              </TransitionLink>
            </SeenItem>
          ))}
        </ul>
        <div className="flex justify-center pt-2 pb-8 md:pt-0 lg:hidden">{all("px-2")}</div>
      </div>
    </section>
  );
}
