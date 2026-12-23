import { ButtonLink } from "@/components/ui/ButtonLink";
import { Arrow } from "@/components/ui/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { menuItemById, SIGNATURE_IDS } from "@/content/menu";
import { photoById } from "@/content/photos";
import { type Dictionary, type Lang, routes } from "@/i18n";
import { formatPrice } from "@/lib/format";
import { SignatureCard } from "./SignatureCard";
import { SignaturesAccordion } from "./SignaturesAccordion";

/** The five dishes to start with: an accordion of tall photos on a computer, a row to swipe on a phone. */
export function Signatures({ dict }: { dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const s = dict.signatures;
  const dishes = SIGNATURE_IDS.map(menuItemById)
    .filter((i) => i !== undefined)
    .map((item) => ({
      id: item.id,
      href: `${routes.carte}#${item.id}`,
      name: item.name[lang],
      description: item.description?.[lang] ?? "",
      price: item.price === null ? dict.carte.priceTbd : formatPrice(item.price, lang),
      photo: item.photo ?? "",
      alt: (item.photo && photoById(item.photo)?.alt[lang]) || item.name[lang],
    }));

  return (
    <section
      id="signatures"
      aria-labelledby="signatures-title"
      className="theme-paper band bg-surface text-fg"
    >
      <div className="container-x flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle id="signatures-title" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <ButtonLink href={routes.carte} variant="underline" className="self-start lg:self-end">
          {s.all} <Arrow />
        </ButtonLink>
      </div>

      <div className="container-x mt-10 max-lg:hidden">
        <SignaturesAccordion
          discover={s.discover}
          dishes={dishes.map(({ photo, alt, ...dish }) => ({
            ...dish,
            picture: (
              <Picture
                id={photo}
                alt={alt}
                placeholder={dish.name}
                sizes="(min-width: 1400px) 790px, 56vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="transition-transform duration-[1400ms] ease-house group-data-[open=true]:scale-[1.03]"
              />
            ),
          }))}
        />
      </div>

      <ul className="mt-7 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-1 [scrollbar-width:none] md:gap-8 lg:hidden [&::-webkit-scrollbar]:hidden">
        {dishes.map((dish, i) => (
          <SignatureCard key={dish.id} dish={dish} index={i} />
        ))}
      </ul>
    </section>
  );
}
