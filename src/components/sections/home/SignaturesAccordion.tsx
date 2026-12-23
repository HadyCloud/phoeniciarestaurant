"use client";

import { type ReactNode, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Arrow } from "@/components/ui/icons";
import { cn } from "@/lib/format";

export type Panel = {
  id: string;
  href: string;
  name: string;
  description: string;
  price: string;
  picture: ReactNode;
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

/**
 * Computer: five tall photos side by side. Pointing at one, or reaching it with the keyboard, widens it and shows
 * its name, price and ingredients; a click opens the dish on the menu. On a touch screen the first tap only widens.
 */
export function SignaturesAccordion({ dishes, discover }: { dishes: Panel[]; discover: string }) {
  const [active, setActive] = useState(0);
  const widening = useRef(false);
  return (
    <ul
      className="grid h-[clamp(26rem,60svh,36rem)] overflow-hidden rounded-[1.75rem] transition-[grid-template-columns] duration-700 ease-house"
      style={{
        gridTemplateColumns: dishes.map((_, i) => (i === active ? "56%" : "minmax(0,1fr)")).join(" "),
      }}
    >
      {dishes.map((dish, i) => {
        const open = i === active;
        return (
          <li
            key={dish.id}
            data-testid="signature-panel"
            data-open={open}
            className="group theme-charbon relative min-w-0 overflow-hidden text-paper"
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          >
            <TransitionLink
              href={dish.href}
              className="absolute inset-0 -outline-offset-4"
              onPointerDown={(e) => {
                widening.current = e.pointerType !== "mouse" && !open;
              }}
              onFocus={() => setActive(i)}
              onClick={(e) => {
                if (widening.current) e.preventDefault();
                widening.current = false;
              }}
            >
              {dish.picture}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 transition-opacity duration-700",
                  "bg-[linear-gradient(to_top,rgba(13,11,9,0.92)_0%,rgba(13,11,9,0.55)_32%,rgba(13,11,9,0.08)_62%,rgba(13,11,9,0.35)_100%)]",
                )}
              />
              <span
                aria-hidden="true"
                className="display absolute inset-x-0 top-5 text-center text-dish text-or"
                dir="ltr"
              >
                {ROMAN[i]}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "display absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-title transition-opacity duration-500 [writing-mode:vertical-rl]",
                  open ? "opacity-0" : "opacity-100 delay-200",
                )}
              >
                {dish.name}
              </span>
              <span
                className={cn(
                  "absolute start-8 bottom-8 flex w-[min(44rem,50vw)] flex-col transition-[opacity,translate] duration-500",
                  open ? "translate-y-0 opacity-100 delay-200" : "translate-y-3 opacity-0",
                )}
              >
                <span className="display flex items-baseline gap-5 whitespace-nowrap text-[clamp(2.25rem,3.5vw,3.25rem)] leading-[1.05]">
                  {dish.name}
                  <span className="tabular text-or">{dish.price}</span>
                </span>
                <span className="mt-2 max-w-[52ch] text-creme">{dish.description}</span>
                <span className="label mt-4 flex items-center gap-2.5 text-or">
                  {discover} <Arrow />
                </span>
              </span>
            </TransitionLink>
          </li>
        );
      })}
    </ul>
  );
}
