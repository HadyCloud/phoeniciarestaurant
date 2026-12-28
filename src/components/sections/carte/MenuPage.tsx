import { ratingText } from "@/components/sections/home/Reviews";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Emphasis, stripEmphasis } from "@/components/ui/Emphasis";
import { Arrow, Stars } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { MenuText } from "@/components/ui/MenuText";
import { Arcade } from "@/components/ui/Ornament";
import { site } from "@/config/site";
import { menu } from "@/content/menu";
import type { MenuCategory, MenuItem } from "@/content/menu-schema";
import type { Dictionary, Lang } from "@/i18n";
import { cn, menuText } from "@/lib/format";
import { dishAlt, fallbackSrc, getImage, srcSet } from "@/lib/media";
import { menuJsonLd } from "@/lib/menu-jsonld";
import { Category } from "./Category";
import { MenuTabs } from "./MenuTabs";
import { MenuViewer, type Slide } from "./MenuViewer";
import { PriceText } from "./Price";
import { Trait } from "./Trait";

/** Consecutive categories on the same paper share one band. */
function bands(categories: readonly MenuCategory[]): MenuCategory[][] {
  const out: MenuCategory[][] = [];
  for (const c of categories) {
    const last = out.at(-1);
    if (last?.[0]?.band === c.band) last.push(c);
    else out.push([c]);
  }
  return out;
}

/** The photo of a dish in the viewer: one of ours in every size, or the single file sent by the restaurateur. */
function slide(item: MenuItem, dict: Dictionary): Slide[] {
  const lang = dict.lang as Lang;
  const { id, name, photo } = item;
  const img = typeof photo === "string" ? getImage(photo) : null;
  const src = img ? fallbackSrc(img) : typeof photo === "object" && photo.large;
  if (!src) return [];
  return [
    {
      id,
      name: <MenuText text={name} lang={lang} />,
      price: <PriceText item={item} dict={dict} />,
      alt: dishAlt(item, lang),
      src,
      ...(img && {
        ours: { avif: srcSet(img, "avif"), webp: srcSet(img, "webp"), lqip: img.lqip, w: img.w, h: img.h },
      }),
    },
  ];
}

export function MenuPage({ dict }: { dict: Dictionary }) {
  const lang = dict.lang as Lang;
  const c = dict.carte;
  // Only the photos that the page shows: there are none in the rows and the set menus.
  const slides = menu.categories
    .filter((category) => category.layout === "cards")
    .flatMap((category) => category.items.flatMap((item) => slide(item, dict)));

  return (
    <>
      <header className="theme-charbon papier-noir relative overflow-clip bg-surface pt-[calc(var(--header-h)+clamp(1.75rem,5vh,3.5rem))] pb-14 text-fg lg:pb-20">
        <Trait
          name="bol"
          className="end-[-9rem] top-[4rem] w-[30rem] lg:end-[20%] lg:top-[0.5rem] lg:w-[38rem]"
        />
        <div className="container-x relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="display text-display">
              <span className="block overflow-hidden pb-[0.12em] rtl:pb-[0.4em]">
                <span className="rise">
                  <Emphasis text={c.title} />
                </span>
              </span>
            </h1>
            <p className="display mt-2 text-dish">{c.printed[0]}</p>
            <p className="display text-accent text-dish">{c.printed[1]}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="flex items-center gap-3.5">
              <Stars className="h-4 text-or" />
              <span className="label">{ratingText(dict)}</span>
            </p>
            <ButtonLink href={site.google.writeReviewUrl} variant="outline" testId="write-review">
              {dict.reviews.write} <Arrow />
            </ButtonLink>
          </div>
        </div>
      </header>

      <div className="theme-paper relative bg-surface text-fg">
        <Arcade className="absolute inset-x-0 bottom-full text-paper" />
        <MenuTabs
          tabs={menu.categories.map((m) => ({ id: m.id, title: menuText(m.name, lang) }))}
          label={dict.a11y.categories}
        />
        <MenuViewer
          slides={slides}
          labels={{ viewer: c.viewer, close: c.close, previous: c.previous, next: c.next }}
        >
          {bands(menu.categories).map((group, i, all) => {
            const dark = group[0]?.band === "noir";
            return (
              <div
                key={group[0]?.id}
                className={cn(
                  "relative bg-surface pb-16 text-fg lg:pb-24",
                  dark ? "theme-charbon papier-noir" : "theme-paper",
                )}
              >
                {i > 0 && (
                  <Arcade
                    className={cn(
                      "absolute inset-x-0 bottom-full",
                      dark ? "papier-noir text-charbon" : "text-paper",
                    )}
                  />
                )}
                {dark && (
                  <div className="absolute inset-0 overflow-clip">
                    <Trait
                      name="sandwich"
                      className="start-[-8rem] top-[1rem] w-[34rem] lg:start-[-6rem] lg:w-[52rem]"
                    />
                    <Trait
                      name="rouleaux"
                      className="end-[-7rem] bottom-[-3rem] w-[26rem] lg:end-[-4rem] lg:w-[40rem]"
                    />
                  </div>
                )}
                {group.map((category) => (
                  <Category key={category.id} category={category} dict={dict} />
                ))}
                {i === all.length - 1 && (
                  <p className="container-x mt-14 flex flex-col items-center gap-3 text-center text-muted">
                    <span aria-hidden="true" className="losange text-ornament" />
                    {c.note}
                  </p>
                )}
              </div>
            );
          })}
        </MenuViewer>
      </div>
      <JsonLd data={menuJsonLd(menu, lang, `${stripEmphasis(c.title)} · ${site.name}`)} />
    </>
  );
}
