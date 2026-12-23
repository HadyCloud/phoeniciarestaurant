import type { HoursException, ServiceWindow, Weekday } from "@/config/site";
import type { Dictionary, Lang } from "@/i18n";
import { fill } from "./format";

export type Hours = {
  readonly week: Readonly<Record<Weekday, readonly ServiceWindow[]>>;
  readonly exceptions: readonly HoursException[];
};

/** Wall clock of the restaurant: calendar day, weekday and minutes since midnight. */
export type ZonedNow = { date: string; weekday: Weekday; minutes: number };

export type ServiceStatus =
  | { kind: "open"; until: string; soon: boolean }
  | { kind: "closed"; opens: string; dayOffset: number; weekday: Weekday }
  | { kind: "none" };

/** "Closing soon" during the last half hour. */
const SOON = 30;
const DAY = 1440;

export function toMinutes(hhmm: string): number {
  const [h = "0", m = "0"] = hhmm.split(":");
  return Number(h) * 60 + Number(m);
}

const crossesMidnight = (w: ServiceWindow) => toMinutes(w.close) <= toMinutes(w.open);

/** Date, weekday and time in the given IANA zone (Europe/Paris), whatever the visitor's own zone. */
export function zonedNow(date: Date, timeZone: string): ZonedNow {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const day = `${get("year")}-${get("month")}-${get("day")}`;
  return { date: day, weekday: weekdayOf(day), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function weekdayOf(date: string): Weekday {
  return new Date(`${date}T00:00:00Z`).getUTCDay() as Weekday;
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Opening windows of one calendar day: a special day replaces the weekly hours. */
export function windowsOn(date: string, hours: Hours): readonly ServiceWindow[] {
  return hours.exceptions.find((e) => e.date === date)?.windows ?? hours.week[weekdayOf(date)];
}

export function getServiceStatus(now: ZonedNow, hours: Hours): ServiceStatus {
  const open = (w: ServiceWindow, left: number): ServiceStatus => ({
    kind: "open",
    until: w.close,
    soon: left <= SOON,
  });
  for (const w of windowsOn(addDays(now.date, -1), hours)) {
    const left = toMinutes(w.close) - now.minutes;
    if (crossesMidnight(w) && left > 0) return open(w, left);
  }
  for (const w of windowsOn(now.date, hours)) {
    if (now.minutes < toMinutes(w.open)) {
      return { kind: "closed", opens: w.open, dayOffset: 0, weekday: now.weekday };
    }
    const left = toMinutes(w.close) + (crossesMidnight(w) ? DAY : 0) - now.minutes;
    if (left > 0) return open(w, left);
  }
  for (let dayOffset = 1; dayOffset <= 14; dayOffset++) {
    const date = addDays(now.date, dayOffset);
    const first = windowsOn(date, hours)[0];
    if (first) return { kind: "closed", opens: first.open, dayOffset, weekday: weekdayOf(date) };
  }
  return { kind: "none" };
}

/** FR "19h", "22h30" · EN and AR "19:00" */
export function formatTime(hhmm: string, lang: Lang): string {
  const [h = "0", m = "00"] = hhmm.split(":");
  if (lang !== "fr") return `${h.padStart(2, "0")}:${m}`;
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

/** FR "11h30–15h" · EN "11:30–15:00" */
export function formatWindow(w: ServiceWindow, lang: Lang): string {
  return `${formatTime(w.open, lang)}–${formatTime(w.close, lang)}`;
}

export function formatWindows(windows: readonly ServiceWindow[], dict: Dictionary): string {
  if (!windows.length) return dict.info.closed;
  return windows.map((w) => formatWindow(w, dict.lang as Lang)).join(" · ");
}

/** "Ouvert maintenant · jusqu'à 15h", "Fermé · ouvre demain à 11h30"… and a shorter version for phones. */
export function formatStatus(status: ServiceStatus, dict: Dictionary): { long: string; short: string } {
  const s = dict.status;
  const lang = dict.lang as Lang;
  if (status.kind === "none") return { long: dict.info.closed, short: dict.info.closed };
  if (status.kind === "open") {
    const time = formatTime(status.until, lang);
    return status.soon
      ? { long: fill(s.soon, { time }), short: fill(s.soonShort, { time }) }
      : { long: fill(s.open, { time }), short: fill(s.openShort, { time }) };
  }
  const time = formatTime(status.opens, lang);
  if (status.dayOffset === 0) return { long: fill(s.today, { time }), short: fill(s.closedShort, { time }) };
  if (status.dayOffset === 1)
    return { long: fill(s.tomorrow, { time }), short: fill(s.closedShort, { time }) };
  return {
    long: fill(s.day, { day: dict.days[status.weekday] ?? "", time }),
    short: fill(s.dayShort, { day: dict.daysShort[status.weekday] ?? "", time }),
  };
}

const MONDAY_FIRST: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0];
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export type HoursRow = { day: string; value: string; weekdays: Weekday[] };

/** One row per weekday, Monday first. */
export function weekRows(hours: Hours, dict: Dictionary): HoursRow[] {
  return MONDAY_FIRST.map((weekday) => ({
    day: capital(dict.days[weekday] ?? ""),
    value: formatWindows(hours.week[weekday], dict),
    weekdays: [weekday],
  }));
}

/** Consecutive days with the same hours share one row: "Jeu–Dim". */
export function groupedRows(hours: Hours, dict: Dictionary): HoursRow[] {
  const groups: HoursRow[] = [];
  for (const row of weekRows(hours, dict)) {
    const last = groups.at(-1);
    if (last && last.value === row.value) last.weekdays.push(...row.weekdays);
    else groups.push({ ...row, weekdays: [...row.weekdays] });
  }
  return groups.map((g) => {
    const names = [g.weekdays[0], g.weekdays.at(-1)].map((d) => (d === undefined ? "" : dict.daysShort[d]));
    return { ...g, day: g.weekdays.length === 1 ? `${names[0]}` : `${names[0]}–${names[1]}` };
  });
}

/** Special days from today to two weeks ahead: "Vendredi 25 décembre", "Fermé". */
export function upcomingExceptions(
  now: ZonedNow,
  hours: Hours,
  dict: Dictionary,
): { date: string; day: string; value: string }[] {
  const last = addDays(now.date, 14);
  const locale = { fr: "fr-FR", en: "en-GB", ar: "ar-LB-u-nu-latn" }[dict.lang as Lang];
  const format = new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return hours.exceptions
    .filter((e) => e.date >= now.date && e.date <= last)
    .toSorted((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      date: e.date,
      day: capital(format.format(new Date(`${e.date}T00:00:00Z`))),
      value: formatWindows(e.windows, dict),
    }));
}
