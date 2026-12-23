import { SITE_URL } from "@/config/site";
import type { Menu, MenuItem } from "@/content/menu-schema";
import { type Lang, routes } from "@/i18n";

const offer = (price: number, name?: string) => ({
  "@type": "Offer",
  ...(name ? { name } : {}),
  price: price.toFixed(2),
  priceCurrency: "EUR",
});

function itemJsonLd(item: MenuItem, lang: Lang) {
  const offers = item.variants
    ? item.variants.map((v) => offer(v.price, v.label[lang]))
    : item.price !== null
      ? offer(item.price)
      : undefined;
  const diet = item.tags.includes("VG")
    ? "VeganDiet"
    : item.tags.includes("V")
      ? "VegetarianDiet"
      : undefined;
  return {
    "@type": "MenuItem",
    name: item.name[lang],
    ...(item.description ? { description: item.description[lang] } : {}),
    ...(item.photo ? { image: `${SITE_URL}/images/${item.photo}-960.webp` } : {}),
    ...(diet ? { suitableForDiet: `https://schema.org/${diet}` } : {}),
    ...(offers ? { offers } : {}),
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
      name: c.title[lang],
      hasMenuItem: c.items.map((i) => itemJsonLd(i, lang)),
    })),
  };
}
