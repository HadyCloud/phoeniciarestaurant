import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { getDictionary, type Lang } from "@/i18n";
import {
  formatStatus,
  getServiceStatus,
  groupedRows,
  type Hours,
  upcomingExceptions,
  weekRows,
  zonedNow,
} from "@/lib/hours";
import { HOURS } from "./hours-fixture";

const at = (iso: string) => zonedNow(new Date(iso), site.timeZone);
const status = (iso: string, lang: Lang = "fr") =>
  formatStatus(getServiceStatus(at(iso), HOURS), getDictionary(lang));

describe("restaurant clock", () => {
  it("is Paris time, summer and winter, whatever the visitor's own zone", () => {
    expect(at("2026-07-01T10:00:00Z")).toEqual({ date: "2026-07-01", weekday: 3, minutes: 720 });
    expect(at("2026-12-16T11:00:00Z")).toEqual({ date: "2026-12-16", weekday: 3, minutes: 720 });
    expect(at("2026-12-16T23:30:00Z")).toEqual({ date: "2026-12-17", weekday: 4, minutes: 30 });
  });
});

describe("live status (Wednesday 16 December 2026 unless stated)", () => {
  it.each([
    ["open at noon", "2026-12-16T12:00:00+01:00", "Ouvert maintenant · jusqu'à 15h", "Ouvert · jusqu'à 15h"],
    ["last half hour", "2026-12-16T14:40:00+01:00", "Ferme bientôt · 15h", "Ouvert · jusqu'à 15h"],
    ["closed at the exact closing time", "2026-12-16T15:00:00+01:00", "Fermé · ouvre à 18h", "Fermé · 18h"],
    [
      "open in the evening",
      "2026-12-16T18:00:00+01:00",
      "Ouvert maintenant · jusqu'à 23h",
      "Ouvert · jusqu'à 23h",
    ],
    ["closed for the night", "2026-12-16T23:30:00+01:00", "Fermé · ouvre demain à 11h30", "Fermé · 11h30"],
    [
      "Thursday evening starts at 18h30",
      "2026-12-17T18:10:00+01:00",
      "Fermé · ouvre à 18h30",
      "Fermé · 18h30",
    ],
    [
      "Monday has no evening service",
      "2026-12-14T19:00:00+01:00",
      "Fermé · ouvre demain à 11h30",
      "Fermé · 11h30",
    ],
    ["24 December closes at 17h", "2026-12-24T16:45:00+01:00", "Ferme bientôt · 17h", "Ouvert · jusqu'à 17h"],
    [
      "24 December, after closing",
      "2026-12-24T18:45:00+01:00",
      "Fermé · ouvre samedi à 11h30",
      "Fermé · Sam 11h30",
    ],
    ["25 December, day off", "2026-12-25T12:30:00+01:00", "Fermé · ouvre demain à 11h30", "Fermé · 11h30"],
  ])("%s", (_, iso, long, short) => {
    expect(status(iso)).toEqual({ long, short });
  });

  it("speaks English and Arabic", () => {
    expect(status("2026-12-16T12:00:00+01:00", "en").long).toContain("15:00");
    expect(status("2026-12-16T12:00:00+01:00", "ar").long).toContain("15:00");
  });

  it("handles a service that ends after midnight, and a house with no hours at all", () => {
    const none = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
    const late: Hours = { week: { ...none, 5: [{ open: "19:00", close: "01:00" }] }, exceptions: [] };
    expect(getServiceStatus(at("2026-12-18T23:50:00+01:00"), late)).toEqual({
      kind: "open",
      until: "01:00",
      soon: false,
    });
    expect(getServiceStatus(at("2026-12-19T00:40:00+01:00"), late)).toEqual({
      kind: "open",
      until: "01:00",
      soon: true,
    });
    expect(getServiceStatus(at("2026-12-19T01:00:00+01:00"), late)).toMatchObject({
      kind: "closed",
      dayOffset: 6,
    });
    expect(getServiceStatus(at("2026-12-19T12:00:00+01:00"), { week: none, exceptions: [] })).toEqual({
      kind: "none",
    });
  });
});

describe("hours tables", () => {
  const fr = getDictionary("fr");

  it("lists the seven days from Monday", () => {
    expect(weekRows(HOURS, fr).map((r) => `${r.day} ${r.value}`)).toEqual([
      "Lundi 11h30–15h",
      "Mardi 11h30–15h · 18h–23h",
      "Mercredi 11h30–15h · 18h–23h",
      "Jeudi 11h30–15h · 18h30–23h",
      "Vendredi 11h30–15h · 18h30–23h",
      "Samedi 11h30–15h · 18h30–23h",
      "Dimanche 11h30–15h · 18h30–23h",
    ]);
  });

  it("groups the days that share the same hours", () => {
    expect(groupedRows(HOURS, fr).map((r) => r.day)).toEqual(["Lun", "Mar–Mer", "Jeu–Dim"]);
    expect(groupedRows(HOURS, fr).flatMap((r) => r.weekdays)).toHaveLength(7);
  });

  it("announces the special days two weeks ahead, then forgets them", () => {
    expect(upcomingExceptions(at("2026-12-16T12:00:00+01:00"), HOURS, fr)).toEqual([
      { date: "2026-12-24", day: "Jeudi 24 décembre", value: "11h30–17h" },
      { date: "2026-12-25", day: "Vendredi 25 décembre", value: "Fermé" },
    ]);
    expect(upcomingExceptions(at("2026-12-26T12:00:00+01:00"), HOURS, fr)).toEqual([]);
  });
});
