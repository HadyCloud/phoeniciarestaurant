import { SITE_URL } from "@/config/site";
import type { DishPhoto, Menu, MenuItem } from "@/content/menu-schema";
import { type Lang, routes } from "@/i18n";
import { menuText } from "@/lib/format";

const offer = (price: number, name?: string) => ({
  "@type": "Offer",
  ...(name ? { name } : {}),
  price: price.toFixed(2),
  priceCurrency: "EUR",
});

const photoFile = (photo: DishPhoto) =>
  typeof photo === "string" ? `/images/${photo}-960.webp` : photo.large;

function itemJsonLd(item: MenuItem, lang: Lang) {
  const offers = item.prices.map(({ label, price }) => offer(price, label && menuText(label, lang)));
  const diet = item.tags.includes("VG")
    ? "VeganDiet"
    : item.tags.includes("V")
      ? "VegetarianDiet"
      : undefined;
  return {
    "@type": "MenuItem",
    name: menuText(item.name, lang),
    ...(item.description ? { description: menuText(item.description, lang) } : {}),
    ...(item.photo ? { image: `${SITE_URL}${photoFile(item.photo)}` } : {}),
    ...(diet ? { suitableForDiet: `https://schema.org/${diet}` } : {}),
    ...(offers.length ? { offers: offers.length > 1 ? offers : offers[0] } : {}),
  };
}

export function menuJsonLd(menu: Menu, lang: Lang, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}${routes.carte}#menu`,
    name,
    inLanguage: lang,
    url: `${SITE_URL}${routes.carte}`,
    hasMenuSection: menu.categories.map((c) => ({
      "@type": "MenuSection",
      name: menuText(c.name, lang),
      hasMenuItem: c.items.map((i) => itemJsonLd(i, lang)),
    })),
  };
}
