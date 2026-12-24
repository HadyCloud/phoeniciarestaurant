import type { Text } from "@/content/menu-schema";
import type { Lang } from "@/i18n";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** FR "8,50 €" (narrow no-break space) · EN "€8.50" · AR "8.50 €", always two decimals so the column aligns. */
export function formatPrice(value: number, lang: Lang): string {
  const n = value.toFixed(2);
  if (lang === "en") return `€${n}`;
  return lang === "fr" ? `${n.replace(".", ",")}\u202f€` : `\u200e${n}\u202f€\u200e`;
}

/** A text of the menu, in French as long as it has no translation. On the page itself, use <MenuText>. */
export function menuText(text: Text, lang: Lang): string {
  return text[lang] ?? text.fr;
}

/** Fills the `{name}` slots of a dictionary string. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (slot, key: string) => String(values[key] ?? slot));
}

/** French spacing: never a line break before : ; ? ! » nor after «. */
export function espaces(text: string): string {
  return text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}

/** Applies `espaces` to every string of an object. */
export function espacesPartout<T>(value: T): T {
  if (typeof value === "string") return espaces(value) as T;
  if (Array.isArray(value)) return value.map(espacesPartout) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, espacesPartout(v)])) as T;
  }
  return value;
}
