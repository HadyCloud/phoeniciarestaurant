import type { Metadata } from "next";
import { openEveryDay, SITE_URL, site } from "@/config/site";
import { type Dictionary, type RouteKey, routes } from "@/i18n";

const LOCALES: Record<string, string> = { fr: "fr_FR", en: "en_GB", ar: "ar_LB" };

export function pageMetadata(dict: Dictionary, route: RouteKey): Metadata {
  const { title, description } = {
    home: { title: dict.meta.title, description: dict.meta.description },
    carte: { title: dict.meta.menuTitle, description: dict.meta.menuDescription },
    legal: { title: dict.legal.metaTitle, description: dict.legal.metaDescription },
  }[route];
  const path = routes[route];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      locale: LOCALES[dict.lang] ?? "fr_FR",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: dict.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
    formatDetection: { telephone: false },
  };
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/**
 * Restaurant JSON-LD, built from the facts file. No aggregateRating: Google does not accept ratings a business
 * publishes about itself, nor ratings copied from another site, and can penalise the page for it.
 */
export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: site.name,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/og.jpg`, `${SITE_URL}/images/comptoir-1600.webp`],
    logo: `${SITE_URL}/apple-touch-icon.png`,
    telephone: site.phone.value,
    servesCuisine: "Lebanese",
    priceRange: "€",
    ...(site.reservations.mode === "platform" ? { acceptsReservations: true } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    hasMap: site.google.mapsUrl,
    openingHoursSpecification: Object.entries(site.hours.week).flatMap(([day, windows]) =>
      windows.map((w) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${DAY_NAMES[Number(day)]}`,
        opens: w.open,
        closes: w.close,
      })),
    ),
    specialOpeningHoursSpecification: site.hours.exceptions.flatMap((e) =>
      (e.windows.length ? e.windows : [{ open: "00:00", close: "00:00" }]).map((w) => ({
        "@type": "OpeningHoursSpecification",
        opens: w.open,
        closes: w.close,
        validFrom: e.date,
        validThrough: e.date,
      })),
    ),
    hasMenu: `${SITE_URL}${routes.carte}#menu`,
    sameAs: [site.social.instagram, site.google.mapsUrl],
  };
}

/** Facts of the ticker: the name, the dictionary's facts, and "open every day" only while it is true. */
export function tickerItems(dict: Dictionary): string[] {
  return [site.name, ...dict.ticker.facts, ...(openEveryDay() ? [dict.ticker.everyDay] : [])];
}
