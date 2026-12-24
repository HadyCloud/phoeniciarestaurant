import type { CSSProperties } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Arcade } from "@/components/ui/Ornament";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { type Dictionary, routes } from "@/i18n";
import { signaturePlats } from "../signature-plats";

/** Five wide sheets with a scalloped edge that settle on one another as the page scrolls; every name stays in sight. */
export function Pile({ dict }: { dict: Dictionary }) {
  const s = dict.signatures;
  return (
    <section aria-labelledby="pile-title" className="theme-paper bg-surface pt-(--band) text-fg">
      <div className="container-x flex items-end justify-between gap-6 pb-14 lg:pb-20">
        <SectionTitle id="pile-title" title={s.title} />
        <ButtonLink href={routes.carte} variant="underline" className="max-lg:hidden">
          {s.all} <Arrow />
        </ButtonLink>
      </div>
      <ol className="pile">
        {signaturePlats(dict).map((plat, i) => (
          <li key={plat.id} className="pile-feuille" style={{ "--i": i } as CSSProperties}>
            <Arcade className="pile-bord" />
            <TransitionLink href={plat.href} className="pile-plat group container-x">
              <span className="pile-tete">
                <span className="display text-[1.5rem] leading-none lg:text-[2.5rem]">{plat.name}</span>
                <span className="display tabular text-[1.25rem] leading-none lg:text-[1.75rem]">
                  {plat.price}
                </span>
              </span>
              <span className="pile-corps">
                <span className="pile-texte">
                  <span className="max-w-[34ch] text-pretty text-[1.0625rem] leading-[1.38] lg:max-w-[24ch] lg:text-[clamp(1.25rem,1.7vw,1.625rem)] lg:leading-[1.42]">
                    {plat.description}
                  </span>
                  <Arrow className="mt-auto size-10! max-lg:hidden" />
                </span>
                <span className="pile-photo">
                  <Picture
                    id={plat.photo}
                    alt={plat.alt}
                    placeholder={plat.name}
                    sizes="(min-width: 64rem) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full"
                    imgClassName="transition-transform duration-[1400ms] ease-house group-hover:scale-[1.04]"
                  />
                </span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ol>
    </section>
  );
}
