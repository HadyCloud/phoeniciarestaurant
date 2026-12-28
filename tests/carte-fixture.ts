import { type MenuItem, menuSchema } from "@/content/menu-schema";

const ours = (id: string) => ({
  small: `public/images/${id}-480.webp`,
  large: `public/images/${id}-1200.webp`,
});
const signature = (home: number, id: string, fr: string) => ({
  id,
  name: { fr },
  prices: [{ amount: 1000 }],
  photo: ours(id),
  featured: true,
  site: { home },
});

/**
 * A small menu with one of everything, in the format of content/carte.json. The restaurateur changes the real one
 * at any time: no test may depend on its dishes.
 */
export const CARTE = {
  version: 1,
  languages: ["fr", "en", "ar"],
  tags: { V: "Végétarien", VG: "Vegan" },
  categories: [
    {
      id: "mezzes",
      name: { fr: "Mezzés", en: "Mezze", ar: "المزة" },
      items: [
        {
          id: "houmous",
          name: { fr: "Houmous", en: "Hummus", ar: "حمص" },
          description: { fr: "Pois chiches, 2 pains", en: "Chickpeas, 2 breads", ar: "حمص مع خبز" },
          prices: [{ amount: 550 }],
          tags: ["VG"],
          allergens: ["gluten", "sesame"],
          photo: ours("houmous"),
        },
        signature(2, "caviar-betteraves", "Caviar de betteraves"),
        {
          // Added by the restaurateur: French only, extras, and a photo sent from Locabey Editor.
          id: "labne-ab12",
          name: { fr: "Labné" },
          description: { fr: "Yaourt égoutté", en: "Former text", stale: ["en"] },
          prices: [{ amount: 500 }],
          addons: [
            { name: { fr: "Pain", en: "Bread", ar: "خبز" }, amount: 100 },
            { name: { fr: "Olives" }, amount: 150 },
          ],
          photo: {
            small: "public/carte-photos/labne-ab12-c3d4e5f6-480.jpg",
            large: "public/carte-photos/labne-ab12-c3d4e5f6-1280.jpg",
          },
        },
        { id: "halloumi", name: { fr: "Halloumi" }, prices: [{ amount: 900 }], hidden: true },
      ],
    },
    {
      id: "plats",
      name: { fr: "Plats", en: "Mains", ar: "أطباق" },
      items: [
        signature(1, "assiette-mezzes", "Assiette de mezzés"),
        signature(3, "phoenicia-mix", "Phoenicia mix"),
        signature(4, "sandwich-chawarma-boeuf", "Chawarma bœuf"),
        signature(5, "mohalabia", "Mohalabia"),
      ],
    },
    {
      id: "formules",
      name: { fr: "Formules", en: "Set menus", ar: "وجبات" },
      photos: false,
      site: { layout: "formules", band: "noir" },
      items: [
        {
          id: "midi",
          name: { fr: "Midi" },
          description: { fr: "Sandwich + frites + boisson" },
          prices: [{ amount: 1050 }],
        },
        { id: "du-jour", name: { fr: "Du jour" }, prices: [] },
      ],
    },
    {
      id: "accompagnements",
      name: { fr: "Accompagnements", en: "Sides", ar: "مقبلات" },
      note: { fr: "Pour 2 personnes", en: "Former text", stale: ["en"] },
      photos: false,
      items: [
        {
          id: "frites",
          name: { fr: "Frites", en: "Fries", ar: "بطاطا" },
          prices: [
            { label: { fr: "petite", en: "small", ar: "صغيرة" }, amount: 350 },
            { label: { fr: "grande", en: "large", ar: "كبيرة" }, amount: 450 },
          ],
        },
      ],
    },
    {
      id: "suggestions",
      name: { fr: "Suggestions" },
      items: [{ id: "suggestion", name: { fr: "Suggestion" }, prices: [{ amount: 1000 }], hidden: true }],
    },
  ],
};

export const fixture = menuSchema.parse(CARTE);

export function dish(id: string): MenuItem {
  const found = fixture.categories.flatMap((c) => c.items).find((i) => i.id === id);
  if (!found) throw new Error(`no dish ${id}`);
  return found;
}
