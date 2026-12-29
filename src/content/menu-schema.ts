/**
 * The menu, as written in content/carte.json. The restaurateur changes that file in Locabey Editor (repo
 * HadyCloud/locabey-editor, which owns the format): each publication there is a commit here. This schema checks the
 * file when the site is built, and turns it into what the pages show.
 */
import { z } from "zod";
import { ALLERGEN_KEYS } from "./allergens.ts";
import { images } from "./generated/images.ts";

export type Localized = { fr: string; en: string; ar: string };

/** French, and the translations that are up to date. The pages show the French when one is missing. */
export type Text = { fr: string; en?: string; ar?: string };

/** A quantity stays on the line of what it counts: "1 kebbé", "25 cl". */
const tied = (words: string) => words.replace(/(^|\s)(\d+) (?=\p{L})/gu, "$1$2\u00a0");
const words = z.string().trim().min(1).transform(tied);

const text = z
  .object({
    fr: words,
    en: words.optional(),
    ar: words.optional(),
    /** Languages whose translation is the one of a former French text. */
    stale: z.array(z.string()).default([]),
  })
  .transform(
    ({ fr, en, ar, stale }): Text => ({
      fr,
      ...(en && !stale.includes("en") && { en }),
      ...(ar && !stale.includes("ar") && { ar }),
    }),
  );

const id = z.string().regex(/^[a-z0-9-]+$/);

/** From cents to euros. */
const amount = z
  .int()
  .positive()
  .transform((cents) => cents / 100);

/** Named in src/i18n. The restaurateur can only use those that carte.json lists under `tags`. */
const tagSchema = z.enum(["V", "VG", "SG", "EPICE", "HALAL", "A_PARTAGER"]);
export type MenuTag = z.infer<typeof tagSchema> | "SIGNATURE";

/** Id of one of the site's own photos (src/content/photos.ts), or the two files of a photo sent from Locabey Editor. */
export type DishPhoto = string | { small: string; large: string };

const photoSchema = z
  .object({ small: z.string().startsWith("public/"), large: z.string().startsWith("public/") })
  .transform(({ small, large }): DishPhoto => {
    const ours = /^public\/images\/(.+)-\d+\.webp$/.exec(small)?.[1];
    return ours && images[ours]
      ? ours
      : { small: small.slice("public".length), large: large.slice("public".length) };
  });

const menuItemSchema = z
  .object({
    id,
    name: text,
    description: text.optional(),
    /** None: "Prix sur place". Several, each with its label: one per size. */
    prices: z.array(z.object({ label: text.optional(), amount })),
    addons: z.array(z.object({ name: text, amount })).default([]),
    tags: z.array(tagSchema).default([]),
    allergens: z.array(z.enum(ALLERGEN_KEYS)).default([]),
    photo: photoSchema.optional(),
    /** Sold out: not shown. */
    hidden: z.boolean().default(false),
    /** One of the five signatures of the home page: the restaurateur can neither hide nor delete it. */
    featured: z.boolean().default(false),
    /** What only this site knows about a dish. `home`: its place on the table of the home page, from 1 to 5. */
    site: z.object({ home: z.int().optional() }).default({}),
  })
  .transform(({ prices, addons, tags, featured, site, ...item }) => {
    const marks: MenuTag[] = featured ? ["SIGNATURE", ...tags] : tags;
    return {
      ...item,
      /** Euros. */
      prices: prices.map(({ label, amount: price }) => ({ label, price })),
      addons: addons.map(({ name, amount: price }) => ({ name, price })),
      tags: marks,
      home: featured ? site.home : undefined,
    };
  });
export type MenuItem = z.output<typeof menuItemSchema>;

const menuCategorySchema = z
  .object({
    id,
    name: text,
    /** A sentence under the title, that holds for all its dishes. */
    note: text.optional(),
    /** false: a list without photos. The editor then asks for none. */
    photos: z.boolean().default(true),
    site: z
      .object({
        /** Set menus with a price disc. Otherwise photo cards, or compact rows as on the printed menu. */
        layout: z.literal("formules").optional(),
        /** `noir`: on the black paper of the printed menu, with the names and prices in gold. */
        band: z.enum(["papier", "noir"]).default("papier"),
      })
      .prefault({}),
    items: z.array(menuItemSchema),
  })
  .transform(({ photos, site: { layout, ...site }, ...category }) => ({
    ...category,
    ...site,
    layout: layout ?? (photos ? ("cards" as const) : ("list" as const)),
  }));
export type MenuCategory = z.output<typeof menuCategorySchema>;

export const menuSchema = z
  .object({ version: z.literal(1), categories: z.array(menuCategorySchema).min(1) })
  .superRefine(({ categories }, ctx) => {
    const issue = (message: string) => ctx.addIssue({ code: "custom", message });
    // Categories and dishes are anchors of the same page.
    const ids = categories.flatMap((c) => [c.id, ...c.items.map((i) => i.id)]);
    const twice = ids.filter((x, i) => ids.indexOf(x) !== i);
    if (twice.length) issue(`Duplicate ids: ${twice.join(", ")}`);
    const signatures = categories.flatMap((c) => c.items).filter((i) => i.tags.includes("SIGNATURE"));
    const places = signatures.map((i) => i.home).sort();
    if (places.join() !== "1,2,3,4,5")
      issue("The home page shows five dishes: `featured`, with `site.home` from 1 to 5");
    for (const { id, photo, hidden } of signatures)
      if (!photo || hidden) issue(`"${id}" is on the home page: it needs a photo and cannot be hidden`);
  })
  .transform(({ categories }) => ({
    categories: categories
      .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
      .filter((c) => c.items.length > 0),
  }));
export type Menu = z.output<typeof menuSchema>;
