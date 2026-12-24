"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { type Dictionary, routes } from "@/i18n";
import { signaturePlats } from "../signature-plats";

/** Five names in large type and one large photo: the pointer chooses it on a computer, the scroll on a phone. */
export function Liste({ dict }: { dict: Dictionary }) {
  const s = dict.signatures;
  const plats = signaturePlats(dict);
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 63.99rem)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-72% 0px -27% 0px" },
    );
    for (const row of rows.current) if (row) io.observe(row);
    return () => io.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="liste-title"
      className="theme-paper liste bg-surface pt-(--band) pb-(--band) text-fg"
    >
      <div className="container-x flex items-end justify-between gap-6">
        <SectionTitle id="liste-title" title={s.title} />
        <ButtonLink href={routes.carte} variant="underline" className="max-lg:hidden">
          {s.all} <Arrow />
        </ButtonLink>
      </div>
      <div className="liste-grille">
        <div className="liste-photos">
          {plats.map((plat, i) => (
            <div
              key={plat.id}
              className="liste-cadre"
              data-state={i > active ? "next" : i < active ? "past" : "on"}
            >
              <Picture
                id={plat.photo}
                alt=""
                placeholder={plat.name}
                sizes="(min-width: 64rem) 44vw, 100vw"
                className="liste-photo"
                imgClassName={i === active ? "scale-100" : "scale-[1.06]"}
              />
            </div>
          ))}
        </div>
        <ul className="liste-noms">
          {plats.map((plat, i) => (
            <li
              key={plat.id}
              data-i={i}
              data-active={i === active || undefined}
              ref={(el) => {
                rows.current[i] = el;
              }}
            >
              <TransitionLink
                href={plat.href}
                className="liste-plat group"
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="flex items-baseline justify-between gap-6">
                  <span className="liste-nom display">{plat.name}</span>
                  <span className="display tabular text-[clamp(1.25rem,1.9vw,1.875rem)] text-accent leading-none">
                    {plat.price}
                  </span>
                </span>
                <span className="liste-detail">
                  <span className="text-muted">
                    <span className="block max-w-[40ch] pt-3 text-pretty text-[1.125rem] leading-[1.45]">
                      {plat.description}
                    </span>
                  </span>
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
