"use client";

import { Fragment } from "react";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/format";
import {
  formatWindows,
  groupedRows,
  type HoursRow,
  upcomingExceptions,
  weekRows,
  windowsOn,
  type ZonedNow,
} from "@/lib/hours";
import { useNow } from "@/lib/use-now";

/** "11h30–15h · 18h–23h": on the narrowest phones the line may break between two services, never inside one. */
function Services({ value }: { value: string }) {
  return value.split(" · ").map((service, i) => (
    <Fragment key={service}>
      {i > 0 && " · "}
      <span className="whitespace-nowrap">{service}</span>
    </Fragment>
  ));
}

function Today({ dict, className }: { dict: Dictionary; className?: string }) {
  return (
    <span
      className={cn(
        "label inline-block rounded-full bg-fg px-2 py-px align-[0.1em] text-[0.625rem] text-surface tracking-[0.08em]",
        className,
      )}
    >
      {dict.info.today}
    </span>
  );
}

function Rows({
  rows,
  now,
  dict,
  className,
}: {
  rows: HoursRow[];
  now: ZonedNow | null;
  dict: Dictionary;
  className: string;
}) {
  const special = now !== null && site.hours.exceptions.some((e) => e.date === now.date);
  return (
    <table className={cn("w-full border-collapse text-start", className)}>
      <caption className="sr-only">{dict.info.hours}</caption>
      <tbody>
        {rows.map((row) => {
          // On a special day, today's row tells the truth for today; a row for several days cannot, so the list below does.
          const today =
            now !== null && row.weekdays.includes(now.weekday) && !(special && row.weekdays.length > 1);
          const value = today ? formatWindows(windowsOn(now.date, site.hours), dict) : row.value;
          return (
            <tr
              key={row.day}
              data-today={today || undefined}
              className={cn(
                "border-rule border-b last:border-b-0",
                today ? "font-semibold text-fg" : "text-muted",
              )}
            >
              <th scope="row" className="py-2 pe-3 text-start align-baseline font-[inherit]">
                {row.day}
                {today && <Today dict={dict} className="ms-2" />}
              </th>
              <td className="tabular py-2 text-end align-baseline">
                <Services value={value} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Opening hours: one row per day, grouped on phones, with today's row in bold and the special days ahead below. */
export function HoursTable({ dict }: { dict: Dictionary }) {
  const now = useNow();
  const special = now ? upcomingExceptions(now, site.hours, dict) : [];
  return (
    <div>
      <Rows rows={weekRows(site.hours, dict)} now={now} dict={dict} className="max-sm:hidden" />
      <Rows rows={groupedRows(site.hours, dict)} now={now} dict={dict} className="sm:hidden" />
      {special.length > 0 && (
        <div className="mt-4 border-rule border-t pt-4" data-testid="special-hours">
          <p className="label text-accent">{dict.info.exceptional}</p>
          <ul className="mt-1.5">
            {special.map((e) => (
              <li
                key={e.date}
                data-today={e.date === now?.date || undefined}
                className={cn(
                  "flex justify-between gap-4 text-fg",
                  e.date === now?.date && "max-sm:font-semibold",
                )}
              >
                <span>
                  {e.day} {e.date === now?.date && <Today dict={dict} className="sm:hidden" />}
                </span>
                <span className="tabular text-end">
                  <Services value={e.value} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
