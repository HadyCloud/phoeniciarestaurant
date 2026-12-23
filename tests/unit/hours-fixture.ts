import type { Hours } from "@/lib/hours";

/** Hours the tests rely on, so that new opening times in src/config/site.ts never break them. */
const lunch = { open: "11:30", close: "15:00" };
const from18 = { open: "18:00", close: "23:00" };
const from1830 = { open: "18:30", close: "23:00" };

export const HOURS: Hours = {
  week: {
    0: [lunch, from1830],
    1: [lunch],
    2: [lunch, from18],
    3: [lunch, from18],
    4: [lunch, from1830],
    5: [lunch, from1830],
    6: [lunch, from1830],
  },
  exceptions: [
    { date: "2026-12-24", windows: [{ open: "11:30", close: "17:00" }] },
    { date: "2026-12-25", windows: [] },
  ],
};
