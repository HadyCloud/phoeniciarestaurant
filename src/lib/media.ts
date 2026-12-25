import { type GeneratedImage, images } from "@/content/generated/images";
import type { MenuItem } from "@/content/menu-schema";
import { photoById } from "@/content/photos";
import type { Lang } from "@/i18n";
import { menuText } from "@/lib/format";

export type ImageSet = GeneratedImage & { id: string };

export function getImage(id: string): ImageSet | null {
  const img = images[id];
  return img ? { ...img, id } : null;
}

export function srcSet(img: ImageSet, ext: "avif" | "webp"): string {
  return img.widths.map((w) => `/images/${img.id}-${w}.${ext} ${w}w`).join(", ");
}

/** For browsers without AVIF nor WebP in <source>: the 960px WebP, or the largest there is. */
export function fallbackSrc(img: ImageSet): string {
  return `/images/${img.id}-${img.widths.find((w) => w >= 960) ?? img.widths.at(-1)}.webp`;
}

export function squareSrcSet(id: string, ext: "avif" | "webp"): string {
  return [160, 320, 480].map((w) => `/images/${id}-sq-${w}.${ext} ${w}w`).join(", ");
}

/** What the photo of a dish shows. Nobody describes the ones sent from Locabey Editor: the name of the dish does. */
export function dishAlt({ photo, name }: Pick<MenuItem, "photo" | "name">, lang: Lang): string {
  return (typeof photo === "string" && photoById(photo)?.alt[lang]) || menuText(name, lang);
}

export function objectPosition(img: Pick<GeneratedImage, "focal">): string {
  return `${Math.round(img.focal.x * 100)}% ${Math.round(img.focal.y * 100)}%`;
}
