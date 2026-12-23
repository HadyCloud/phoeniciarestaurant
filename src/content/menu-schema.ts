import { z } from "zod";

export const tagSchema = z.enum(["V", "VG", "SG", "EPICE", "HALAL", "A_PARTAGER", "SIGNATURE"]);
export type MenuTag = z.infer<typeof tagSchema>;

const id = z.string().regex(/^[a-z0-9-]+$/);
const localized = z.object({ fr: z.string().min(1), en: z.string().min(1), ar: z.string().min(1) });
export type Localized = z.infer<typeof localized>;

export const menuItemSchema = z
  .object({
    id,
    name: localized,
    description: localized.optional(),
    /** Euros. `null` = unknown, shown as "Prix sur place". */
    price: z.number().positive().nullable(),
    /** Two sizes, two prices ("petite 3,50 €, grande 4,50 €"): replaces `price`, which then holds the lowest one. */
    variants: z
      .array(z.object({ label: localized, price: z.number().positive() }))
      .min(2)
      .optional(),
    tags: z.array(tagSchema).default([]),
    /** Id of a photo in src/content/photos.ts. */
    photo: id.optional(),
  })
  .refine((i) => !i.tags.includes("SIGNATURE") || i.photo, "A signature dish needs a photo");
export type MenuItem = z.infer<typeof menuItemSchema>;

export const menuCategorySchema = z.object({
  id,
  title: localized,
  note: localized.optional(),
  /** `cards`: photo cards · `list`: compact rows, as on the printed menu · `formules`: set menus with a price disc. */
  layout: z.enum(["cards", "list", "formules"]),
  /** `noir`: on the black paper of the printed menu, with the names and prices in gold. */
  band: z.enum(["papier", "noir"]).default("papier"),
  items: z.array(menuItemSchema).min(1),
});
export type MenuCategory = z.infer<typeof menuCategorySchema>;

export const menuSchema = z
  .object({
    /** Date of the printed menu the prices come from. */
    updatedAt: z.iso.date(),
    pricesConfirmed: z.boolean(),
    source: z.string().min(1),
    categories: z.array(menuCategorySchema).min(1),
  })
  .superRefine((menu, ctx) => {
    const ids = menu.categories.flatMap((c) => [c.id, ...c.items.map((i) => i.id)]);
    const twice = ids.filter((x, i) => ids.indexOf(x) !== i);
    if (twice.length) ctx.addIssue({ code: "custom", message: `Duplicate ids: ${twice.join(", ")}` });
  });
export type Menu = z.infer<typeof menuSchema>;
