/**
 * Single source of truth for every fact about the restaurant.
 * Each uncertain field carries `confirmed: false` and its `source`: see docs/CONTENT_TO_CONFIRM.md.
 * Never add a fact here that has not been verified or flagged.
 */

export type Checked<T> = {
  readonly value: T;
  readonly confirmed: boolean;
  readonly source: string;
  readonly note?: string;
};

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday (JS convention)

/** "HH:MM" 24h. A close time ≤ open time means "after midnight". */
export type ServiceWindow = { readonly open: string; readonly close: string };

/** One calendar day that replaces the weekly hours. No window = closed all day. */
export type HoursException = { readonly date: string; readonly windows: readonly ServiceWindow[] };

/**
 * Public address of the site (canonical, sitemap, OG image, JSON-LD). Set NEXT_PUBLIC_SITE_URL before going live:
 * `pnpm cf:deploy` refuses to run without it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

const LUNCH: ServiceWindow = { open: "11:30", close: "15:00" };
const EVENING_18: ServiceWindow = { open: "18:00", close: "23:00" };
const EVENING_1830: ServiceWindow = { open: "18:30", close: "23:00" };

export const site = {
  name: "Phoenicia",
  timeZone: "Europe/Paris",

  address: {
    street: "9 place Philippe Lebon",
    postalCode: "59000",
    city: "Lille",
    country: "FR",
    /** Checked on api-adresse.data.gouv.fr (50.628273, 3.061817) and OpenStreetMap (50.628268, 3.061817). */
    geo: { lat: 50.6283205, lng: 3.0618284 },
    /** Metro or bus stop: empty until the restaurant confirms it. */
    transport: null as Checked<string> | null,
  },

  phone: {
    value: "+33983974288",
    display: "09 83 97 42 88",
    confirmed: true,
    source: "Fiche Google et porte du restaurant (vidéo Instagram Df9fr7VO3pg)",
  },

  /** Not found anywhere public. Required by law on /mentions-legales: "[EMAIL]" while null. */
  email: null as string | null,

  google: {
    placeId: "ChIJ1cBwtR3VwkcRUQTWSQSeY50",
    mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ1cBwtR3VwkcRUQTWSQSeY50",
    writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ1cBwtR3VwkcRUQTWSQSeY50",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Phoenicia%2C+9+place+Philippe+Lebon%2C+59000+Lille&destination_place_id=ChIJ1cBwtR3VwkcRUQTWSQSeY50",
    rating: { score: 4.9, count: 341, lastChecked: "2026-12-23", source: "Fiche Google" },
  },

  /**
   * Opening hours per weekday (0 = Sunday).
   * The door says: every day 11h30–15h, Tuesday to Sunday 18h–23h. Google says: Monday 9h–15h, and 18h30 from
   * Thursday to Sunday evening. Only the hours both agree on are published, so nobody finds a closed door.
   */
  hours: {
    confirmed: false,
    source: "Porte du restaurant (vidéo Instagram) croisée avec la fiche Google, 23/12/2026",
    week: {
      0: [LUNCH, EVENING_1830],
      1: [LUNCH],
      2: [LUNCH, EVENING_18],
      3: [LUNCH, EVENING_18],
      4: [LUNCH, EVENING_1830],
      5: [LUNCH, EVENING_1830],
      6: [LUNCH, EVENING_1830],
    } satisfies Record<Weekday, readonly ServiceWindow[]>,
    /** Public holidays and special days, from the Google listing. Past dates are ignored: they can stay. */
    exceptions: [
      { date: "2026-12-24", windows: [{ open: "11:30", close: "17:00" }] },
      { date: "2026-12-25", windows: [] },
    ] as readonly HoursException[],
  },

  services: {
    dineIn: true,
    takeaway: true,
    confirmed: true,
    source: "Porte du restaurant : « sur place ou à emporter »",
  },

  terrace: {
    value: true,
    confirmed: false,
    source: "Tables et chaises devant la porte (vidéo Instagram Df9fr7VO3pg)",
  } satisfies Checked<boolean>,

  /** Uber Eats files the restaurant under "Halal"; the restaurant itself has not said so in writing. Not shown. */
  halal: null as Checked<boolean> | null,

  delivery: {
    uberEats: "https://www.ubereats.com/fr/store/phoenicia-specialites-libanaises/VN77wNZ4U1ejbsk-rL9Rug" as
      | string
      | null,
    /** Pages exist but could not be checked (security check on their side). */
    deliveroo: null as string | null,
  },

  /**
   * Booking. "phone": the #reserver section shows the number and the opening times.
   * To take bookings online: `mode: "platform"` and the slug created for Phoenicia on the booking platform.
   */
  reservations: {
    mode: "phone" as "phone" | "platform",
    url: (process.env.NEXT_PUBLIC_RESERVATIONS_URL || "https://locabey.com").replace(/\/+$/, ""),
    slug: null as string | null,
  },

  social: {
    instagram: "https://www.instagram.com/phoenicia.lille/",
    instagramHandle: "@phoenicia.lille",
  },

  sister: {
    name: "Phoenicia Pizzeria",
    street: "203 rue de Solférino",
    postalCode: "59000",
    city: "Lille",
    url: "https://phoenicialille.com",
    confirmed: false,
    source: "phoenicialille.com présente « Notre restaurant libanais » ; même gérant au registre",
  },

  /**
   * Page /mentions-legales. Public registers, still to be confirmed by the restaurant: CONTENT_TO_CONFIRM.md, part 5.
   * A field left null shows between brackets on the page.
   */
  legal: {
    company: "LINA",
    form: "SARL à associé unique",
    siret: "922 466 305 00013",
    rcs: "RCS Lille Métropole 922 466 305",
    capital: 1000,
    vat: "FR82 922466305",
    publisher: "Nicolas Greige",
    confirmed: false,
    source:
      "Annuaire des entreprises, 01/01/2027 ; capital : BODACC A 20230045, annonce 1025, 05/03/2023 ; TVA : VIES, 01/01/2027",
    /** Consumer mediator the restaurant has joined (Code de la consommation, L. 616-1). */
    mediator: null as { readonly name: string; readonly address: string; readonly url: string } | null,
    host: {
      name: "Cloudflare, Inc.",
      address: "101 Townsend St., San Francisco, CA 94107, USA",
      phone: { value: "+16503198930", display: "+1 650 319 8930" },
      url: "https://www.cloudflare.com",
    },
  },
} as const;

export type Site = typeof site;

export function telHref(): string {
  return `tel:${site.phone.value}`;
}

/** Address of the booking form, or null while bookings are taken by phone. */
export function bookingFormUrl(): string | null {
  const { mode, url, slug } = site.reservations;
  return mode === "platform" && slug ? `${url}/r/${slug}` : null;
}

/** True when the restaurant opens at least once every day of the week. */
export function openEveryDay(): boolean {
  return Object.values(site.hours.week).every((windows) => windows.length > 0);
}
