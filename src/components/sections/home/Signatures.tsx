import { SeenItem } from "@/components/motion/SeenItem";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { GoldArcade } from "@/components/ui/Ornament";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { menuItemById, SIGNATURE_IDS } from "@/content/menu";
import { photoById } from "@/content/photos";
import { type Dictionary, type Lang, routes } from "@/i18n";
import { formatPrice } from "@/lib/format";

/**
 * The five dishes to start with, laid on one long dark table: no frame, each plate comes out of the shade
 * (.tablee in globals.css, where the light is set dish by dish).
 */
export function Signatures({ dict }: { dict: Dictionary }) {
  const s = dict.signatures;
  const lang = dict.lang as Lang;
  const dishes = SIGNATURE_IDS.map(menuItemById).filter((item) => item !== undefined);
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
          {dishes.map(({ id, name, price, description, photo }) => (
            <SeenItem key={id} className="tablee-place" data-plat={id} data-testid="signature">
              <TransitionLink href={`${routes.carte}#${id}`} className="tablee-plat">
                <span className="tablee-photo">
                  <span data-reveal="" className="tablee-lampe">
                    <Picture
                      id={photo}
                      alt={(photo && photoById(photo)?.alt[lang]) || name[lang]}
                      placeholder={name[lang]}
                      sizes="(min-width: 120rem) 40rem, (min-width: 48rem) 33vw, 88vw"
                    />
                  </span>
                </span>
                <span className="tablee-nom">
                  <span className="display max-w-(--mots) text-balance text-(length:--nom) leading-[1.04]">
                    {name[lang]}
                  </span>
                  <span className="display tabular mt-2.5 text-(length:--prix) text-accent leading-none">
                    {price === null ? dict.carte.priceTbd : formatPrice(price, lang)}
                  </span>
                  <span className="tablee-detail text-balance text-[clamp(0.9375rem,calc(var(--u)*1.18),1.1875rem)] text-muted leading-[1.36]">
                    <span data-testid="ingredients" className="min-h-0 overflow-hidden">
                      <span className="block pt-3">{description?.[lang]}</span>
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
