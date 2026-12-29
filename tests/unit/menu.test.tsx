import { render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { MenuNote } from "@/components/sections/carte/Allergens";
import { Category } from "@/components/sections/carte/Category";
import { DishCard, FeaturedDish } from "@/components/sections/carte/DishCard";
import { DishRow } from "@/components/sections/carte/DishRow";
import { FormuleCard } from "@/components/sections/carte/FormuleCard";
import { menu, signatures } from "@/content/menu";
import { menuSchema } from "@/content/menu-schema";
import { getDictionary } from "@/i18n";
import { menuJsonLd } from "@/lib/menu-jsonld";
import carte from "../../content/carte.json" with { type: "json" };
import { CARTE, dish, fixture } from "../carte-fixture";

const [fr, en, ar] = [getDictionary("fr"), getDictionary("en"), getDictionary("ar")];

describe("content/carte.json", () => {
  it("is valid, with five dishes for the home page", () => {
    expect(menu.categories.length).toBeGreaterThan(0);
    expect(signatures).toHaveLength(5);
  });

  // Take a tag off this list once the restaurant has confirmed it in writing.
  it("never claims halal or gluten-free, which nobody has confirmed, nor lets the restaurateur tick it", () => {
    const claimed = [
      ...Object.keys(carte.tags),
      ...menu.categories.flatMap((c) => c.items.flatMap((i) => i.tags)),
    ];
    expect(claimed.filter((t) => t === "HALAL" || t === "SG")).toEqual([]);
  });
});

describe("reading the menu", () => {
  it("leaves out the sold-out dishes, and the categories they leave empty", () => {
    expect(fixture.categories.map((c) => c.id)).toEqual(["mezzes", "plats", "formules", "accompagnements"]);
    expect(fixture.categories[0]?.items.map((i) => i.id)).toEqual([
      "houmous",
      "caviar-betteraves",
      "labne-ab12",
    ]);
  });

  it("knows how to lay out each category", () => {
    expect(fixture.categories.map((c) => [c.layout, c.band])).toEqual([
      ["cards", "papier"],
      ["cards", "papier"],
      ["formules", "noir"],
      ["list", "papier"],
    ]);
  });

  it("gives prices in euros, and drops the translations of a former French text", () => {
    expect(dish("houmous").prices).toEqual([{ price: 5.5 }]);
    expect(dish("frites").prices.map((p) => [p.label?.en, p.price])).toEqual([
      ["small", 3.5],
      ["large", 4.5],
    ]);
    expect(dish("labne-ab12").description).toEqual({ fr: "Yaourt égoutté" });
  });

  it("recognises our own photos, and keeps the files of the others", () => {
    expect(dish("houmous").photo).toBe("houmous");
    expect(dish("labne-ab12").photo).toEqual({
      small: "/carte-photos/labne-ab12-c3d4e5f6-480.jpg",
      large: "/carte-photos/labne-ab12-c3d4e5f6-1280.jpg",
    });
  });

  it("refuses what the pages cannot show", () => {
    const [mezzes, plats, ...others] = CARTE.categories;
    const [plate, ...rest] = plats?.items ?? [];
    const withPlate = (change: object) =>
      menuSchema.safeParse({
        ...CARTE,
        categories: [mezzes, { ...plats, items: [{ ...plate, ...change }, ...rest] }, ...others],
      });
    const why = (change: object) =>
      withPlate(change)
        .error?.issues.map((i) => i.message)
        .join() ?? "";
    expect(withPlate({}).success).toBe(true);
    expect(why({ id: "houmous" })).toMatch(/Duplicate ids: houmous/);
    expect(why({ id: "mezzes" })).toMatch(/Duplicate ids: mezzes/);
    expect(why({ photo: undefined })).toMatch(/"assiette-mezzes" is on the home page/);
    expect(why({ hidden: true })).toMatch(/"assiette-mezzes" is on the home page/);
    expect(why({ featured: false })).toMatch(/The home page shows five dishes/);
    expect(why({ site: { home: 2 } })).toMatch(/The home page shows five dishes/);
    expect(withPlate({ prices: [{ amount: 8.5 }] }).success).toBe(false);
    expect(withPlate({ prices: [{ amount: -100 }] }).success).toBe(false);
    expect(withPlate({ name: { fr: " " } }).success).toBe(false);
    expect(withPlate({ tags: ["BIO"] }).success).toBe(false);
    expect(withPlate({ allergens: ["noix"] }).success).toBe(false);
  });
});

describe("a dish on the menu page", () => {
  const show = (ui: ReactElement) => {
    render(<ul>{ui}</ul>);
    return screen.getByTestId("dish");
  };

  it("has its name, description, mark and price", () => {
    const card = show(<DishCard item={dish("houmous")} dict={fr} />);
    expect(within(card).getByRole("heading", { name: "Houmous" })).toBeInTheDocument();
    expect(card).toHaveTextContent("Pois chiches, 2 pains");
    expect(card.textContent).toContain("2\u00a0pains"); // on the same line
    expect(card).toHaveTextContent("Vegan");
    expect(card).toHaveTextContent("5,50 €");
    expect(card.querySelector("[lang]")).toBeNull();
    expect(within(card).getByRole("button")).toHaveAccessibleName("Agrandir la photo, Houmous");
    expect(card.querySelector("img")).toHaveAttribute("src", "/images/houmous-sq-320.webp");
    expect(card.querySelectorAll("source")).toHaveLength(2);
  });

  it("shows its allergens as icons, with their names in the language of the page", () => {
    const icons = within(show(<DishCard item={dish("houmous")} dict={en} />)).getByLabelText(
      "Allergens: Gluten, Sesame",
    );
    expect(icons.querySelectorAll("svg")).toHaveLength(2);
    expect(icons).toHaveTextContent("GlutenSesame");
  });

  it("shows the photo and the extras the restaurateur added", () => {
    const card = show(<DishCard item={dish("labne-ab12")} dict={fr} />);
    expect(card.querySelector("img")).toHaveAttribute("src", "/carte-photos/labne-ab12-c3d4e5f6-480.jpg");
    expect(card.querySelector("source")).toBeNull();
    expect(card).toHaveTextContent("En supplément : Pain +1,00 € · Olives +1,50 €");
  });

  it("shows the French, marked as such, as long as there is no translation", () => {
    const card = show(<DishCard item={dish("labne-ab12")} dict={ar} />);
    for (const words of ["Labné", "Yaourt égoutté", "Olives"]) {
      expect(within(card).getByText(words)).toHaveAttribute("lang", "fr");
      expect(within(card).getByText(words)).toHaveAttribute("dir", "ltr");
    }
    expect(card).toHaveTextContent("خبز");
    expect(within(card).getByRole("button")).toHaveAccessibleName(/Labné$/);
  });

  it("opens a category in large, a sent photo being named after the dish", () => {
    const card = show(<FeaturedDish item={dish("labne-ab12")} dict={fr} />);
    expect(card.querySelector("img")).toHaveAttribute("src", "/carte-photos/labne-ab12-c3d4e5f6-1280.jpg");
    expect(card.querySelector("img")).toHaveAttribute("alt", "Labné");
  });

  it("lists one price per size", () => {
    expect(show(<DishRow item={dish("frites")} dict={en} />)).toHaveTextContent("small€3.50large€4.50");
  });

  it("shows a set menu line by line, with its price in the disc", () => {
    const card = show(<FormuleCard item={dish("midi")} dict={fr} />);
    expect([...card.querySelectorAll("p")].map((p) => p.textContent)).toEqual([
      "10,50\u202f€",
      "Sandwich",
      "+ frites",
      "+ boisson",
    ]);
  });

  it("says that the price is given on the spot when it is not published", () => {
    expect(show(<FormuleCard item={dish("du-jour")} dict={fr} />)).toHaveTextContent("Prix sur place");
  });
});

it("writes the sentence of a category under its title", () => {
  const [sides] = fixture.categories.slice(-1);
  if (!sides) throw new Error("no category");
  render(<Category category={sides} dict={en} />);
  expect(screen.getByText("Pour 2 personnes")).toHaveAttribute("lang", "fr");
});

describe("the end of the menu", () => {
  it("names the icons that are used, and only them", () => {
    render(<MenuNote menu={fixture} dict={fr} />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Gluten", "Sésame"]);
    expect(screen.getByText(/^Un plat sans icône peut quand même contenir un allergène/)).toBeInTheDocument();
    expect(screen.getByText(/^Allergènes et compositions/)).toBeInTheDocument();
  });

  it("only has the note of the restaurant as long as no dish lists an allergen", () => {
    const categories = fixture.categories.map((c) => ({
      ...c,
      items: c.items.map((i) => ({ ...i, allergens: [] })),
    }));
    render(<MenuNote menu={{ categories }} dict={fr} />);
    expect(screen.getByText(/^Allergènes et compositions/)).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });
});

it("tells Google what the page shows", () => {
  const { hasMenuSection } = menuJsonLd(fixture, "en", "Menu");
  expect(hasMenuSection.map((s) => s.name)).toEqual(["Mezze", "Mains", "Set menus", "Sides"]);
  const [houmous, , labne] = hasMenuSection[0]?.hasMenuItem ?? [];
  expect(houmous).toMatchObject({
    name: "Hummus",
    suitableForDiet: "https://schema.org/VeganDiet",
    image: expect.stringMatching(/\/images\/houmous-960\.webp$/),
    offers: { price: "5.50", priceCurrency: "EUR" },
  });
  expect(labne).toMatchObject({
    name: "Labné",
    description: "Yaourt égoutté",
    image: expect.stringMatching(/\/carte-photos\/labne-ab12-c3d4e5f6-1280\.jpg$/),
  });
  const [, today] = hasMenuSection[2]?.hasMenuItem ?? [];
  expect(today).not.toHaveProperty("offers");
  const [fries] = hasMenuSection[3]?.hasMenuItem ?? [];
  expect(fries?.offers).toMatchObject([
    { name: "small", price: "3.50" },
    { name: "large", price: "4.50" },
  ]);
});
