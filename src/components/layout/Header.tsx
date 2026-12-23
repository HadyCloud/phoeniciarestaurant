"use client";

import { useEffect, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Pin } from "@/components/ui/icons";
import { LogoRow } from "@/components/ui/Logo";
import { ReserveLink } from "@/components/ui/ReserveLink";
import { site } from "@/config/site";
import { type Dictionary, routes } from "@/i18n";
import { cn } from "@/lib/format";
import { LangToggle } from "./LangToggle";
import { navItems } from "./nav";

/**
 * Fixed header under the ticker: transparent with light text over the video, then paper with dark text once the
 * page scrolls. Computer: one row. Phone: logo, directions and languages on top, the links below, always visible (no
 * burger), so that the way there and a call are one tap away anywhere on the site.
 */
export function Header({ dict }: { dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className={cn(
        "h-[var(--nav-h)] border-b text-fg transition-[background-color,border-color,color] duration-500 ease-house",
        scrolled ? "theme-paper border-rule bg-surface" : "theme-charbon border-transparent bg-transparent",
      )}
      data-testid="header"
      data-scrolled={scrolled}
    >
      <div className="container-x grid h-full grid-cols-[minmax(0,1fr)_auto] grid-rows-[3.5rem_3rem] items-center lg:flex lg:gap-10">
        <TransitionLink
          href={routes.home}
          aria-label={dict.a11y.home}
          className="flex min-h-11 w-fit items-center text-[clamp(0.6rem,8.6vw-1.1rem,1.125rem)] lg:text-[1.375rem]"
        >
          <LogoRow />
        </TransitionLink>

        <div className="-me-3 flex items-center lg:order-3 lg:me-0">
          <a
            href={site.google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.info.directions}, Google Maps, ${dict.a11y.newTab}`}
            data-testid="nav-directions"
            className="grid size-11 place-items-center lg:hidden"
          >
            <Pin />
          </a>
          <LangToggle dict={dict} />
        </div>

        <nav
          aria-label={dict.a11y.primaryNav}
          className="col-span-2 self-stretch lg:order-2 lg:ms-auto lg:self-auto"
        >
          <ul className="flex h-full items-center justify-between border-fg/20 border-t lg:gap-9 lg:border-0">
            {navItems(dict).map((item) => (
              <li key={item.href}>
                <TransitionLink
                  href={item.href}
                  className="group label relative inline-flex min-h-11 items-center max-[339px]:text-[0.6875rem] max-[339px]:tracking-[0.04em] max-[389px]:tracking-[0.07em]"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-2 h-px scale-x-0 bg-accent transition-transform duration-500 ease-house group-hover:scale-x-100 ltr:origin-left rtl:origin-right"
                  />
                </TransitionLink>
              </li>
            ))}
            <li>
              <ReserveLink
                dict={dict}
                label={dict.nav.reserve}
                testId="nav-reserve"
                className="min-h-11 px-4 max-[339px]:px-2.5 max-[339px]:text-[0.6875rem] max-[339px]:tracking-[0.04em] max-[389px]:px-3 max-[389px]:tracking-[0.07em] lg:px-6"
              />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
