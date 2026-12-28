import type { ReactNode } from "react";
import type { Text } from "@/content/menu-schema";
import type { Lang } from "@/i18n";
import { menuText } from "@/lib/format";

/**
 * A text of the menu in the language of the page. A dish just added or changed by the restaurateur has no
 * translation yet: the French shows instead, marked as such for screen readers and for the right-to-left page.
 * `children`: a part of that same text.
 */
export function MenuText({ text, lang, children }: { text: Text; lang: Lang; children?: ReactNode }) {
  const words = children ?? menuText(text, lang);
  if (text[lang]) return words;
  return (
    <span lang="fr" dir="ltr">
      {words}
    </span>
  );
}
