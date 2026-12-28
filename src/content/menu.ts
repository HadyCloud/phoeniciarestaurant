/** The menu shown by the pages, read from content/carte.json. The build stops if that file is not valid. */
import carte from "../../content/carte.json" with { type: "json" };
import { type MenuItem, menuSchema } from "./menu-schema.ts";

export const menu = menuSchema.parse(carte);

export const menuItems: readonly MenuItem[] = menu.categories.flatMap((c) => c.items);

/** The five dishes of the home page, in serving order. */
export const signatures: readonly MenuItem[] = menuItems
  .filter((i) => i.home)
  .toSorted((a, b) => (a.home ?? 0) - (b.home ?? 0));
