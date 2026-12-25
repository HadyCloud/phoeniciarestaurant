import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { images } from "@/content/generated/images";
import { photos } from "@/content/photos";
import { reviews } from "@/content/reviews";
import { dictionaries, LANGS } from "@/i18n";
import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import { fill, formatPrice } from "@/lib/format";
import { restaurantJsonLd } from "@/lib/seo";

const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.values(value).flatMap(strings)
      : [];

describe("photos", () => {
  it("are all described in three languages, and produced", () => {
    for (const p of photos) {
      expect(existsSync(`photos/${p.file}`), p.file).toBe(true);
      const img = images[p.id];
      expect(img?.lqip, p.id).toMatch(/^data:image\/webp;base64,/);
      for (const w of img?.widths ?? []) expect(existsSync(`public/images/${p.id}-${w}.avif`)).toBe(true);
      for (const lang of LANGS) expect(p.alt[lang].length).toBeGreaterThan(10);
    }
  });
});

describe("reviews", () => {
  it("are 8 to 13 real ones, complete to the end of a sentence", () => {
    expect(reviews.length).toBeGreaterThanOrEqual(8);
    expect(reviews.length).toBeLessThanOrEqual(13);
    for (const r of reviews) expect(r.text).toMatch(/[.!?)]$/);
  });
});

describe("texts", () => {
  const shape = (value: unknown): unknown =>
    Array.isArray(value)
      ? value.map(shape)
      : value && typeof value === "object"
        ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
        : typeof value;

  it("exist in every language, with the same slots", () => {
    expect(shape(en)).toEqual(shape(fr));
    expect(shape(ar)).toEqual(shape(fr));
    const slots = (d: unknown) => strings(d).map((s) => (s.match(/\{\w+\}/g) ?? []).toSorted().join());
    expect(slots(en)).toEqual(slots(fr));
    expect(slots(ar)).toEqual(slots(fr));
  });

  it("follow French typography: no line break before : ; ? ! »", () => {
    for (const s of strings(dictionaries.fr)) expect(s).not.toMatch(/ [:;?!»]|« /);
  });

  it("have search descriptions of 150 to 160 characters in French", () => {
    for (const d of [fr.meta.description, fr.meta.menuDescription]) {
      expect(d.length, d).toBeGreaterThanOrEqual(150);
      expect(d.length, d).toBeLessThanOrEqual(160);
    }
  });

  it("fill their slots and write prices the local way", () => {
    expect(fill("{score}/5 sur {count}", { score: "4,9", count: 341 })).toBe("4,9/5 sur 341");
    expect(formatPrice(5.5, "fr")).toBe("5,50\u202f€");
    expect(formatPrice(5.5, "en")).toBe("€5.50");
    expect(formatPrice(5.5, "ar")).toContain("5.50\u202f€");
  });
});

describe("structured data", () => {
  it("comes from the facts file", () => {
    const data = restaurantJsonLd();
    expect(data).toMatchObject({
      "@type": "Restaurant",
      telephone: site.phone.value,
      geo: { latitude: site.address.geo.lat },
    });
    expect(data.openingHoursSpecification).toHaveLength(Object.values(site.hours.week).flat().length);
    for (const { date, windows } of site.hours.exceptions)
      expect(data.specialOpeningHoursSpecification).toContainEqual(
        expect.objectContaining({
          validFrom: date,
          opens: windows[0]?.open ?? "00:00", // closed all day: from midnight to midnight
          closes: windows[0]?.close ?? "00:00",
        }),
      );
    expect(JSON.stringify(data)).not.toMatch(/null|undefined/);
  });

  it("only uses the official Google review form, never a Maps search", () => {
    expect(site.google.writeReviewUrl).toBe(
      `https://search.google.com/local/writereview?placeid=${site.google.placeId}`,
    );
  });
});
