import { type Dictionary, routes } from "@/i18n";

/** Home, the menu page, and the "Find us" section at the bottom of the home page. */
export function navItems(dict: Dictionary): { href: string; label: string }[] {
  return [
    { href: routes.home, label: dict.nav.home },
    { href: routes.carte, label: dict.nav.carte },
    { href: `${routes.home}#infos`, label: dict.nav.info },
  ];
}
