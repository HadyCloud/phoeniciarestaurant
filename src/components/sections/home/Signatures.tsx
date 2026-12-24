import { SeenItem } from "@/components/motion/SeenItem";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Arcade } from "@/components/ui/Ornament";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { type Dictionary, routes } from "@/i18n";
import { signaturePlats } from "./signature-plats";

/**
 * The five dishes to start with, laid on one long dark table: no frame, each plate comes out of the shade
 * (.tablee in globals.css, where the light is set dish by dish).
 */
export function Signatures({ dict }: { dict: Dictionary }) {
  const s = dict.signatures;
  const all = (className: string) => (
    <ButtonLink href={routes.carte} variant="underline" className={className}>
      {s.all} <Arrow />
    </ButtonLink>
  );

  return (
    <section
      id="signatures"
      aria-labelledby="signatures-title"
      className="theme-paper bg-surface pt-(--band) text-fg"
    >
      <div className="container-x flex items-end justify-between gap-6">
        <SectionTitle id="signatures-title" title={s.title} />
        {all("max-lg:hidden")}
      </div>
      <Arcade className="mt-8 -mb-px text-charbon-deep lg:mt-12" />

      <div className="tablee theme-nuit bg-surface text-fg" data-testid="table">
        <ul className="tablee-liste">
          {signaturePlats(dict).map((plat) => (
            <SeenItem key={plat.id} className="tablee-place" data-plat={plat.id} data-testid="signature">
              <TransitionLink href={plat.href} className="tablee-plat">
                <span className="tablee-photo">
                  <span data-reveal="" className="tablee-lampe">
                    <Picture
                      id={plat.photo}
                      alt={plat.alt}
                      placeholder={plat.name}
                      sizes="(min-width: 120rem) 40rem, (min-width: 48rem) 33vw, 88vw"
                    />
                  </span>
                </span>
                <span className="tablee-nom">
                  <span className="display max-w-(--mots) text-balance text-(length:--nom) leading-[1.04]">
                    {plat.name}
                  </span>
                  <span className="display tabular mt-2.5 text-(length:--prix) text-accent leading-none">
                    {plat.price}
                  </span>
                  <span className="tablee-detail text-balance text-[clamp(0.9375rem,calc(var(--u)*1.18),1.1875rem)] text-muted leading-[1.36]">
                    <span data-testid="ingredients" className="min-h-0 overflow-hidden">
                      <span className="block pt-3">{plat.description}</span>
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
