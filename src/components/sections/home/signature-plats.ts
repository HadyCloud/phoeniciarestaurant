import { menuItemById, SIGNATURE_IDS } from "@/content/menu";
import { photoById } from "@/content/photos";
import { type Dictionary, type Lang, routes } from "@/i18n";
import { formatPrice } from "@/lib/format";

/** The five signature dishes, ready to show in the visitor's language. */
export function signaturePlats(dict: Dictionary) {
  const lang = dict.lang as Lang;
  return SIGNATURE_IDS.map(menuItemById)
    .filter((item) => item !== undefined)
    .map((item) => ({
      id: item.id,
      href: `${routes.carte}#${item.id}`,
      name: item.name[lang],
      price: item.price === null ? dict.carte.priceTbd : formatPrice(item.price, lang),
      description: item.description?.[lang],
      photo: item.photo,
      alt: (item.photo && photoById(item.photo)?.alt[lang]) || item.name[lang],
    }));
}
